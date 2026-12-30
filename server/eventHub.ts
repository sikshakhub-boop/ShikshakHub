import type { Response } from 'express';

export interface LiveEventPayload {
  type: 'notification' | 'transfers_updated' | 'connections_updated' | 'ping';
  data?: Record<string, unknown>;
}

const listenersByUid = new Map<string, Set<Response>>();

function writeSse(res: Response, payload: LiveEventPayload): void {
  try {
    res.write(`event: ${payload.type}\n`);
    res.write(`data: ${JSON.stringify(payload.data || {})}\n\n`);
  } catch {
    // Closed connection will be cleaned up by 'close' handler
  }
}

export function registerLiveClient(uid: string, res: Response): () => void {
  let set = listenersByUid.get(uid);
  if (!set) {
    set = new Set();
    listenersByUid.set(uid, set);
  }
  set.add(res);

  const heartbeat = setInterval(() => {
    writeSse(res, { type: 'ping', data: { ts: Date.now() } });
  }, 25000);

  return () => {
    clearInterval(heartbeat);
    const current = listenersByUid.get(uid);
    if (!current) return;
    current.delete(res);
    if (current.size === 0) {
      listenersByUid.delete(uid);
    }
  };
}

export function emitToUser(uid: string, payload: LiveEventPayload): void {
  const set = listenersByUid.get(uid);
  if (!set || set.size === 0) return;
  set.forEach((res) => writeSse(res, payload));
}

export function broadcastEvent(payload: LiveEventPayload): void {
  listenersByUid.forEach((set) => {
    set.forEach((res) => writeSse(res, payload));
  });
}
