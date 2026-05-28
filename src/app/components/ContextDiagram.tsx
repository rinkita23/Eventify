import { ArrowRight, Users, CalendarCog, Shield, Headphones, CreditCard, ArrowDown, ArrowUp, ArrowLeft } from 'lucide-react';

export function ContextDiagram() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-start bg-slate-50 p-12 overflow-auto pt-20">
      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-3 gap-8">
          {/* Top Row */}
          <div></div>
          <div className="flex flex-col items-center gap-4">
            {/* Users */}
            <div className="bg-blue-100 border-2 border-blue-500 rounded-lg p-8 shadow-lg w-64 text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <div className="text-lg font-semibold text-slate-900 mb-3">Users</div>
              <div className="text-sm text-slate-600 space-y-1">
                <div>• Search Events</div>
                <div>• Book Tickets</div>
              </div>
            </div>
            {/* Arrow Down */}
            <div className="flex flex-col items-center -my-2">
              <div className="bg-blue-500 text-white text-sm px-4 py-2 rounded mb-1 font-medium">Browse, Book</div>
              <ArrowDown className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div></div>

          {/* Middle Row */}
          <div className="flex items-center justify-end gap-4">
            {/* Event Organizer */}
            <div className="bg-blue-100 border-2 border-blue-500 rounded-lg p-8 shadow-lg w-64 text-center">
              <CalendarCog className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <div className="text-lg font-semibold text-slate-900 mb-3">Event Organizer</div>
              <div className="text-sm text-slate-600">
                <div>• Manage Events</div>
              </div>
            </div>
            {/* Arrow Right */}
            <div className="flex flex-col items-center">
              <ArrowRight className="w-8 h-8 text-blue-600" />
              <div className="bg-blue-500 text-white text-sm px-3 py-2 rounded mt-1 font-medium">Manage</div>
            </div>
          </div>

          {/* Central System */}
          <div className="flex items-center justify-center">
            <div className="bg-blue-600 border-4 border-blue-800 rounded-xl p-10 shadow-2xl w-80 text-center">
              <div className="text-4xl font-bold text-white mb-3">Eventify</div>
              <div className="text-base text-blue-100">Event Management System</div>
            </div>
          </div>

          <div className="flex items-center justify-start gap-4">
            {/* Arrow Left */}
            <div className="flex flex-col items-center">
              <div className="bg-blue-500 text-white text-sm px-3 py-2 rounded mb-1 font-medium">Process</div>
              <ArrowRight className="w-8 h-8 text-blue-600" />
            </div>
            {/* Payment Gateway */}
            <div className="bg-green-100 border-2 border-green-500 rounded-lg p-8 shadow-lg w-64 text-center">
              <CreditCard className="w-12 h-12 mx-auto mb-4 text-green-600" />
              <div className="text-lg font-semibold text-slate-900 mb-3">Payment Gateway</div>
              <div className="text-sm text-slate-600">
                <div>• Process Payments</div>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="flex flex-col items-center gap-4">
            {/* Arrow Up */}
            <div className="flex flex-col items-center -my-2">
              <ArrowUp className="w-8 h-8 text-blue-600" />
              <div className="bg-blue-500 text-white text-sm px-4 py-2 rounded mt-1 font-medium">Control</div>
            </div>
            {/* Admin */}
            <div className="bg-blue-100 border-2 border-blue-500 rounded-lg p-8 shadow-lg w-64 text-center">
              <Shield className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <div className="text-lg font-semibold text-slate-900 mb-3">Admin</div>
              <div className="text-sm text-slate-600">
                <div>• System Control</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            {/* Arrow Up */}
            <div className="flex flex-col items-center -my-2">
              <ArrowUp className="w-8 h-8 text-green-600" />
              <div className="bg-green-500 text-white text-sm px-4 py-2 rounded mt-1 font-medium">Confirmation</div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            {/* Arrow Up */}
            <div className="flex flex-col items-center -my-2">
              <ArrowUp className="w-8 h-8 text-blue-600" />
              <div className="bg-blue-500 text-white text-sm px-4 py-2 rounded mt-1 font-medium">Support</div>
            </div>
            {/* Support Team */}
            <div className="bg-blue-100 border-2 border-blue-500 rounded-lg p-8 shadow-lg w-64 text-center">
              <Headphones className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <div className="text-lg font-semibold text-slate-900 mb-3">Support Team</div>
              <div className="text-sm text-slate-600">
                <div>• Help Users</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}