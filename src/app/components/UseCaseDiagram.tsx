import { User, UserCog, ShieldCheck } from 'lucide-react';

export function UseCaseDiagram() {
  return (
    <div className="w-full h-full flex items-start justify-center bg-slate-50 p-12 overflow-auto pt-20">
      <div className="relative w-full max-w-6xl h-[850px]">

        {/* Actors - Left Side */}
        <div className="absolute left-12 top-28">
          <div className="flex flex-col items-center gap-3 w-32">
            <div className="w-20 h-20 rounded-full bg-blue-200 border-3 border-blue-600 flex items-center justify-center shadow-md">
              <User className="w-12 h-12 text-blue-700" />
            </div>
            <div className="w-1 h-24 bg-blue-700"></div>
            <div className="w-28 h-1 bg-blue-700"></div>
            <div className="text-base font-semibold text-slate-900 mt-2">User</div>
          </div>
        </div>

        <div className="absolute left-12 top-[400px]">
          <div className="flex flex-col items-center gap-3 w-40">
            <div className="w-20 h-20 rounded-full bg-purple-200 border-3 border-purple-600 flex items-center justify-center shadow-md">
              <UserCog className="w-12 h-12 text-purple-700" />
            </div>
            <div className="w-1 h-24 bg-purple-700"></div>
            <div className="w-28 h-1 bg-purple-700"></div>
            <div className="text-base font-semibold text-slate-900 mt-2 text-center">Event<br/>Organizer</div>
          </div>
        </div>

        {/* Actors - Right Side */}
        <div className="absolute right-12 top-[400px]">
          <div className="flex flex-col items-center gap-3 w-32">
            <div className="w-20 h-20 rounded-full bg-green-200 border-3 border-green-600 flex items-center justify-center shadow-md">
              <ShieldCheck className="w-12 h-12 text-green-700" />
            </div>
            <div className="w-1 h-24 bg-green-700"></div>
            <div className="w-28 h-1 bg-green-700"></div>
            <div className="text-base font-semibold text-slate-900 mt-2">Admin</div>
          </div>
        </div>

        {/* System Boundary */}
        <div className="absolute left-64 top-16 right-64 bottom-12 border-4 border-slate-700 rounded-xl bg-white/60 shadow-lg">
          <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-700 text-white px-10 py-4 rounded-lg text-base font-semibold shadow-md">
            Eventify System
          </div>

          {/* Use Cases (Ovals) */}
          <div className="absolute left-[15%] top-[15%] -translate-x-1/2 -translate-y-1/2">
            <div className="bg-blue-50 border-3 border-blue-600 rounded-full px-12 py-6 shadow-lg min-w-[200px] text-center">
              <div className="text-base font-medium text-slate-900">Login/Register</div>
            </div>
          </div>

          <div className="absolute left-[15%] top-[35%] -translate-x-1/2 -translate-y-1/2">
            <div className="bg-blue-50 border-3 border-blue-600 rounded-full px-12 py-6 shadow-lg min-w-[200px] text-center">
              <div className="text-base font-medium text-slate-900">Browse Events</div>
            </div>
          </div>

          <div className="absolute left-[15%] top-[55%] -translate-x-1/2 -translate-y-1/2">
            <div className="bg-blue-50 border-3 border-blue-600 rounded-full px-12 py-6 shadow-lg min-w-[200px] text-center">
              <div className="text-base font-medium text-slate-900">Book Tickets</div>
            </div>
          </div>

          <div className="absolute left-[15%] top-[75%] -translate-x-1/2 -translate-y-1/2">
            <div className="bg-blue-50 border-3 border-blue-600 rounded-full px-12 py-6 shadow-lg min-w-[200px] text-center">
              <div className="text-base font-medium text-slate-900">Make Payment</div>
            </div>
          </div>

          <div className="absolute left-[85%] top-[35%] -translate-x-1/2 -translate-y-1/2">
            <div className="bg-purple-50 border-3 border-purple-600 rounded-full px-12 py-6 shadow-lg min-w-[200px] text-center">
              <div className="text-base font-medium text-slate-900">Manage Events</div>
            </div>
          </div>

          <div className="absolute left-[85%] top-[65%] -translate-x-1/2 -translate-y-1/2">
            <div className="bg-green-50 border-3 border-green-600 rounded-full px-12 py-6 shadow-lg min-w-[200px] text-center">
              <div className="text-base font-medium text-slate-900">View Reports</div>
            </div>
          </div>
        </div>

        {/* Connection Lines - SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {/* User connections */}
          <line x1="160" y1="150" x2="310" y2="135" stroke="#2563eb" strokeWidth="3" />
          <line x1="160" y1="170" x2="300" y2="250" stroke="#2563eb" strokeWidth="3" />
          <line x1="160" y1="190" x2="310" y2="365" stroke="#2563eb" strokeWidth="3" />
          <line x1="160" y1="210" x2="300" y2="480" stroke="#2563eb" strokeWidth="3" />

          {/* Event Organizer connections */}
          <line x1="180" y1="500" x2="760" y2="275" stroke="#7c3aed" strokeWidth="3" />

          {/* Admin connections */}
          <line x1="940" y1="500" x2="830" y2="445" stroke="#16a34a" strokeWidth="3" />
        </svg>

        {/* Legend */}
        <div className="absolute top-[760px] left-1/2 -translate-x-1/2 bg-white border-2 border-slate-300 rounded-lg p-5 shadow-lg">
          <div className="text-sm text-slate-600 flex gap-10">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-blue-200 border-2 border-blue-600"></div>
              <span className="font-medium">Actor</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-12 h-6 rounded-full bg-blue-50 border-2 border-blue-600"></div>
              <span className="font-medium">Use Case</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-12 h-1 bg-slate-800"></div>
              <span className="font-medium">Association</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}