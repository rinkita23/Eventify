import { User, Server, CreditCard } from 'lucide-react';

export function SequenceDiagram() {
  const participants = [
    { id: 'user', label: 'User', icon: User, color: 'bg-blue-100 border-blue-600' },
    { id: 'system', label: 'Eventify System', icon: Server, color: 'bg-purple-100 border-purple-600' },
    { id: 'payment', label: 'Payment Gateway', icon: CreditCard, color: 'bg-green-100 border-green-600' },
  ];

  const messages = [
    { from: 0, to: 1, label: '1. Select Event', y: 160, type: 'request' },
    { from: 1, to: 0, label: '2. Show Event Details', y: 220, type: 'response' },
    { from: 0, to: 1, label: '3. Confirm Booking', y: 280, type: 'request' },
    { from: 1, to: 2, label: '4. Payment Request', y: 340, type: 'request' },
    { from: 2, to: 1, label: '5. Payment Processed', y: 400, type: 'response' },
    { from: 1, to: 0, label: '6. Booking Confirmation', y: 460, type: 'response' },
  ];

  return (
    <div className="w-full h-full flex items-start justify-center bg-slate-50 p-12 overflow-auto pt-16">
      <div className="relative w-full max-w-5xl h-[750px] bg-white rounded-lg border-2 border-slate-300 shadow-lg p-10">

        <div className="text-center mb-10 text-lg font-semibold text-slate-700">Ticket Booking Sequence</div>

        {/* Participants */}
        <div className="flex justify-around mb-6">
          {participants.map((participant, index) => (
            <div key={participant.id} className="flex flex-col items-center">
              <div className={`${participant.color} border-3 rounded-lg p-5 w-52 text-center shadow-md`}>
                <participant.icon className="w-10 h-10 mx-auto mb-3 text-slate-700" />
                <div className="text-base font-medium text-slate-900">{participant.label}</div>
              </div>

              {/* Lifeline */}
              <div className="w-1 h-[560px] border-l-2 border-dashed border-slate-400 mt-3"></div>
            </div>
          ))}
        </div>

        {/* Messages - SVG */}
        <svg className="absolute left-0 top-0 w-full h-full pointer-events-none">
          <defs>
            <marker id="seq-arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#1e40af" />
            </marker>
            <marker id="seq-arrow-response" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#059669" />
            </marker>
          </defs>

          {messages.map((msg, index) => {
            const fromX = 20 + msg.from * 33.33;
            const toX = 20 + msg.to * 33.33;
            const isResponse = msg.type === 'response';
            const strokeColor = isResponse ? '#059669' : '#1e40af';
            const marker = isResponse ? 'url(#seq-arrow-response)' : 'url(#seq-arrow)';
            const strokeDash = isResponse ? '5,5' : '0';

            return (
              <g key={index}>
                <line
                  x1={`${fromX}%`}
                  y1={msg.y}
                  x2={`${toX}%`}
                  y2={msg.y}
                  stroke={strokeColor}
                  strokeWidth="3"
                  strokeDasharray={strokeDash}
                  markerEnd={marker}
                />
                <text
                  x={`${(fromX + toX) / 2}%`}
                  y={msg.y - 8}
                  fill={strokeColor}
                  fontSize="14"
                  textAnchor="middle"
                  className="font-semibold"
                >
                  {msg.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-50 border-2 border-slate-300 rounded-lg p-4 shadow-md">
          <div className="text-sm text-slate-600 flex gap-8">
            <div className="flex items-center gap-2">
              <svg width="36" height="12">
                <line x1="0" y1="6" x2="32" y2="6" stroke="#1e40af" strokeWidth="2" markerEnd="url(#seq-arrow)" />
              </svg>
              <span className="font-medium">Request</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="36" height="12">
                <line x1="0" y1="6" x2="32" y2="6" stroke="#059669" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#seq-arrow-response)" />
              </svg>
              <span className="font-medium">Response</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-6 border-l-2 border-dashed border-slate-400"></div>
              <span className="font-medium">Lifeline</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}