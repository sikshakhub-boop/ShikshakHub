import { auth } from '../firebase';

export type DataSourceMode = 'supabase' | 'firestore';

let cachedMode: DataSourceMode | null = null;
let modePromise: Promise<DataSourceMode> | null = null;

export async function getDataSourceMode(): Promise<DataSourceMode> {
  if (cachedMode) return cachedMode;
  if (!modePromise) {
    modePromise = fetch('/api/data-source')
      .then(async (res) => {
        if (!res.ok) return 'firestore' as DataSourceMode;
        const json = (await res.json()) as { mode?: string };
        return json.mode === 'supabase' ? 'supabase' : 'firestore';
      })
      .catch(() => 'firestore' as DataSourceMode)
      .then((mode) => {
        cachedMode = mode;
        return mode;
      });
  }
  return modePromise;
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const user = auth.currentUser;
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (user) {
    const token = await user.getIdToken();
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(path, {
    ...init,
    headers,
  });

  if (!res.ok) {
    const errBody = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errBody.error || `Request failed (${res.status})`);
  }

  return (await res.json()) as T;
}

export interface LiveServerEvent {
  type: 'notification' | 'transfers_updated' | 'connections_updated' | 'ping';
  data: Record<string, unknown>;
}

/**
 * Opens an authenticated Server-Sent Events stream using the Authorization header
 * (never puts ID tokens in URL query parameters).
 */
export function subscribeLiveEvents(
  onEvent: (event: LiveServerEvent) => void
): () => void {
  const controller = new AbortController();
  let stopped = false;

  const connect = async (attempt: number) => {
    if (stopped) return;
    const user = auth.currentUser;
    if (!user) return;

    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/events', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'text/event-stream',
        },
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        if (!stopped && attempt < 3) {
          setTimeout(() => void connect(attempt + 1), Math.min(4000, 1000 * 2 ** attempt));
        }
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (!stopped) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let idx = buffer.indexOf('\n\n');
        while (idx !== -1) {
          const chunk = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 2);
          let eventType: LiveServerEvent['type'] = 'ping';
          let dataRaw = '{}';

          for (const line of chunk.split('\n')) {
            if (line.startsWith('event:')) {
              const t = line.slice(6).trim();
              if (
                t === 'notification' ||
                t === 'transfers_updated' ||
                t === 'connections_updated' ||
                t === 'ping'
              ) {
                eventType = t;
              }
            } else if (line.startsWith('data:')) {
              dataRaw = line.slice(5).trim();
            }
          }

          if (eventType !== 'ping') {
            try {
              const data = JSON.parse(dataRaw) as Record<string, unknown>;
              onEvent({ type: eventType, data });
            } catch {
              onEvent({ type: eventType, data: {} });
            }
          }
          idx = buffer.indexOf('\n\n');
        }
      }
    } catch {
      if (!stopped && attempt < 3) {
        setTimeout(() => void connect(attempt + 1), Math.min(4000, 1000 * 2 ** attempt));
      }
    }
  };

  void connect(0);

  return () => {
    stopped = true;
    controller.abort();
  };
}
