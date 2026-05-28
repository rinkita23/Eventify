import { Circle } from 'lucide-react';

export function ActivityDiagram() {
  return (
    <div className="w-full h-full flex items-start justify-center bg-slate-50 p-12 overflow-auto pt-20">
      <div className="relative w-full max-w-3xl">
        <div className="flex flex-col items-center gap-5 py-8">

          {/* Start Node */}
          <div className="w-14 h-14 rounded-full bg-slate-800 border-4 border-slate-900 shadow-lg"></div>
          <div className="text-base font-semibold text-slate-600">Start</div>

          {/* Arrow */}
          <div className="w-1 h-10 bg-slate-600"></div>

          {/* Activity: Browse Events */}
          <div className="bg-blue-100 border-3 border-blue-600 rounded-2xl px-10 py-5 shadow-md w-72 text-center">
            <div className="text-base font-medium text-slate-900">Browse Events</div>
          </div>

          {/* Arrow */}
          <div className="w-1 h-10 bg-slate-600"></div>

          {/* Activity: Select Event */}
          <div className="bg-blue-100 border-3 border-blue-600 rounded-2xl px-10 py-5 shadow-md w-72 text-center">
            <div className="text-base font-medium text-slate-900">Select Event</div>
          </div>

          {/* Arrow */}
          <div className="w-1 h-10 bg-slate-600"></div>

          {/* Activity: Choose Tickets */}
          <div className="bg-blue-100 border-3 border-blue-600 rounded-2xl px-10 py-5 shadow-md w-72 text-center">
            <div className="text-base font-medium text-slate-900">Choose Tickets</div>
          </div>

          {/* Arrow */}
          <div className="w-1 h-10 bg-slate-600"></div>

          {/* Activity: Make Payment */}
          <div className="bg-blue-100 border-3 border-blue-600 rounded-2xl px-10 py-5 shadow-md w-72 text-center">
            <div className="text-base font-medium text-slate-900">Make Payment</div>
          </div>

          {/* Arrow */}
          <div className="w-1 h-10 bg-slate-600"></div>

          {/* Decision Diamond: Payment Success? */}
          <div className="relative w-52 h-52 flex items-center justify-center">
            <div className="absolute w-44 h-44 bg-yellow-100 border-3 border-yellow-600 rotate-45 shadow-lg"></div>
            <div className="relative text-base font-semibold text-slate-900 text-center z-10 px-4">
              Payment<br/>Success?
            </div>
          </div>

          <div className="flex items-start gap-40">
            {/* Left Path: Failure */}
            <div className="flex flex-col items-center gap-5">
              <div className="text-base font-bold text-red-600 -mt-24">No</div>
              <div className="w-1 h-10 bg-red-600"></div>
              <div className="bg-red-100 border-3 border-red-600 rounded-2xl px-10 py-5 shadow-md w-72 text-center">
                <div className="text-base font-medium text-slate-900">Payment Failed</div>
              </div>
              <div className="w-1 h-10 bg-slate-600"></div>
              <div className="text-base font-semibold text-slate-600">Retry</div>
            </div>

            {/* Right Path: Success */}
            <div className="flex flex-col items-center gap-5">
              <div className="text-base font-bold text-green-600 -mt-24">Yes</div>
              <div className="w-1 h-10 bg-green-600"></div>
              <div className="bg-green-100 border-3 border-green-600 rounded-2xl px-10 py-5 shadow-md w-72 text-center">
                <div className="text-base font-medium text-slate-900">Booking Confirmation</div>
              </div>
              <div className="w-1 h-10 bg-slate-600"></div>

              {/* End Node */}
              <div className="relative w-14 h-14">
                <div className="absolute w-14 h-14 rounded-full bg-slate-800 border-4 border-slate-900"></div>
                <div className="absolute inset-2 rounded-full bg-slate-800 border-4 border-white"></div>
              </div>
              <div className="text-base font-semibold text-slate-600">End</div>
            </div>
          </div>
        </div>

        {/* Retry Loop Arrow - SVG */}
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <defs>
            <marker id="activity-arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#475569" />
            </marker>
          </defs>

          {/* Retry loop from Payment Failed back to Make Payment */}
          <path
            d="M 180 820 Q 50 820 50 560"
            stroke="#ef4444"
            strokeWidth="3"
            fill="none"
            markerEnd="url(#activity-arrow)"
            strokeDasharray="5,5"
          />
        </svg>

        {/* Legend */}
        <div className="mt-16 bg-white border-2 border-slate-300 rounded-lg p-5 shadow-lg">
          <div className="text-sm text-slate-600 flex gap-8 justify-center flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-slate-800"></div>
              <span className="font-medium">Start/End</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-20 h-8 bg-blue-100 border-2 border-blue-600 rounded-full"></div>
              <span className="font-medium">Activity</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-yellow-100 border-2 border-yellow-600 rotate-45"></div>
              <span className="font-medium">Decision</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="28" height="12">
                <line x1="0" y1="6" x2="24" y2="6" stroke="#475569" strokeWidth="2" />
              </svg>
              <span className="font-medium">Flow</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}