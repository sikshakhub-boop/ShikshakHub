import React, { useState } from 'react';
import {
  X,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Share2,
  Users,
  MessageSquare,
  Hand,
  PhoneOff,
  Sparkles,
  Send,
  CheckCircle2
} from 'lucide-react';
import { ScheduleEvent, User } from '../types';

interface LiveRoomModalProps {
  event: ScheduleEvent | null;
  onClose: () => void;
  currentUser: User | null;
}

export const LiveRoomModal: React.FC<LiveRoomModalProps> = ({
  event,
  onClose,
  currentUser,
}) => {
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [handRaised, setHandRaised] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'participants'>('chat');
  const [chatMessages, setChatMessages] = useState<{ sender: string; text: string; time: string }[]>([
    { sender: 'Aarav Patel', text: 'Good morning Professor Sharma!', time: '10:31 AM' },
    { sender: 'Diya Krishnan', text: 'Audio and slide are clearly visible.', time: '10:32 AM' },
    { sender: 'Kabir Malhotra', text: 'Can we go over problem #4 from the worksheet today?', time: '10:33 AM' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  if (!event) return null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setChatMessages([
      ...chatMessages,
      {
        sender: currentUser?.name || 'Educator',
        text: newMessage.trim(),
        time: 'Just now',
      },
    ]);
    setNewMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-5xl h-[88vh] max-h-[800px] flex flex-col overflow-hidden shadow-2xl">
        {/* Top Header */}
        <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm sm:text-base text-slate-100 truncate max-w-md">
                  {event.title}
                </h3>
                <span className="px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-400 text-xs font-mono font-bold border border-emerald-700/60">
                  {event.roomCode}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {event.courseTitle} • {event.startTime} - {event.endTime}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-emerald-400 font-medium px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <span>{event.studentsEnrolled + 1} Present</span>
            </span>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Stage & Right Chat Panel */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Virtual Stage Area */}
          <div className="flex-1 bg-slate-950 p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden">
            {/* Stage content */}
            <div className="flex-1 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center text-center p-6 relative overflow-hidden">
              {cameraOn ? (
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 rounded-lg">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-emerald-500 shadow-xl mb-4">
                    <img
                      src={currentUser?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200'}
                      alt="Instructor"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="text-white font-bold text-lg">{currentUser?.name || 'Prof. Ananya Sharma'}</h4>
                  <p className="text-xs text-emerald-400 mt-0.5">Presenter & Host • SikshakHub Live Session</p>

                  <div className="mt-4 px-4 py-2 bg-slate-800/80 rounded-lg border border-slate-700 text-xs text-slate-300 max-w-sm">
                    Interactive Screen Sharing & Digital Whiteboard is active for {event.courseCode}.
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-20 h-20 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center mx-auto text-xl font-bold">
                    {currentUser?.name?.slice(0, 2).toUpperCase() || 'SH'}
                  </div>
                  <p className="text-sm font-semibold text-slate-300">Camera is muted</p>
                </div>
              )}

              {/* Student thumbnails row at bottom of stage */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 overflow-x-auto py-1">
                {['Aarav P.', 'Diya K.', 'Kabir M.', 'Rhea S.', 'Aditya D.'].map((student, idx) => (
                  <div
                    key={idx}
                    className="px-2.5 py-1 bg-slate-950/80 rounded-md border border-slate-800 text-[11px] text-slate-300 whitespace-nowrap flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>{student}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Control Bar */}
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                onClick={() => setMicOn(!micOn)}
                className={`p-3 rounded-full transition-all ${
                  micOn
                    ? 'bg-slate-800 hover:bg-slate-700 text-white'
                    : 'bg-rose-600 hover:bg-rose-700 text-white'
                }`}
                title={micOn ? 'Mute Microphone' : 'Unmute Microphone'}
              >
                {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setCameraOn(!cameraOn)}
                className={`p-3 rounded-full transition-all ${
                  cameraOn
                    ? 'bg-slate-800 hover:bg-slate-700 text-white'
                    : 'bg-rose-600 hover:bg-rose-700 text-white'
                }`}
                title={cameraOn ? 'Turn Off Camera' : 'Turn On Camera'}
              >
                {cameraOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setHandRaised(!handRaised)}
                className={`p-3 rounded-full transition-all ${
                  handRaised
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
                title="Raise Hand"
              >
                <Hand className="w-5 h-5" />
              </button>

              <button
                onClick={onClose}
                className="px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs inline-flex items-center gap-2 transition-colors shadow-lg"
              >
                <PhoneOff className="w-4 h-4" />
                <span>Leave Session</span>
              </button>
            </div>
          </div>

          {/* Right Panel: Chat & Questions */}
          <div className="w-full lg:w-80 bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-slate-800 text-xs font-bold text-slate-400">
              <button
                onClick={() => setActiveTab('chat')}
                className={`flex-1 py-3 text-center transition-colors flex items-center justify-center gap-1.5 ${
                  activeTab === 'chat'
                    ? 'text-emerald-400 border-b-2 border-emerald-500 bg-slate-800/30'
                    : 'hover:text-slate-200'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Live Chat</span>
              </button>
              <button
                onClick={() => setActiveTab('participants')}
                className={`flex-1 py-3 text-center transition-colors flex items-center justify-center gap-1.5 ${
                  activeTab === 'participants'
                    ? 'text-emerald-400 border-b-2 border-emerald-500 bg-slate-800/30'
                    : 'hover:text-slate-200'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Attendees ({event.studentsEnrolled})</span>
              </button>
            </div>

            {/* Content Body */}
            {activeTab === 'chat' ? (
              <div className="flex-1 flex flex-col justify-between p-4 overflow-hidden">
                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                  {chatMessages.map((msg, index) => (
                    <div key={index} className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/60">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="font-bold text-slate-200">{msg.sender}</span>
                        <span>{msg.time}</span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">{msg.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="mt-3 pt-3 border-t border-slate-800 flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type doubt or answer..."
                    className="flex-1 bg-slate-950 border border-slate-800 text-xs text-white px-3 py-2 rounded-lg focus:outline-hidden focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex-1 p-4 overflow-y-auto space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-950/40 border border-emerald-800/50 text-xs text-emerald-300">
                  <span className="font-bold">{currentUser?.name} (You, Host)</span>
                  <span className="text-[10px] bg-emerald-900 px-1.5 py-0.5 rounded">Educator</span>
                </div>
                {['Aarav Patel', 'Diya Krishnan', 'Kabir Malhotra', 'Rhea Sengupta', 'Aditya Deshmukh', 'Pooja Verma', 'Manish Chandra'].map((name, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-800/40 text-xs text-slate-300">
                    <span>{name}</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
