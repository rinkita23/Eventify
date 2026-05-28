import { Monitor, Smartphone, Server, Database, CreditCard, Bell } from 'lucide-react';

export function ArchitectureDiagram() {
  return (
    <div className="w-full h-full flex items-center justify-start bg-slate-50 p-12 overflow-auto pt-16">
      <div className="w-full max-w-6xl space-y-6">
        {/* Layer 1: Presentation Layer */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-3 border-blue-500 rounded-lg p-8 shadow-lg">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="bg-blue-600 text-white px-6 py-2 rounded-full text-base font-bold">LAYER 1</div>
            <div className="text-xl font-bold text-slate-800">Presentation Layer</div>
          </div>
          <div className="flex gap-8 justify-center">
            <div className="bg-white border-2 border-blue-400 rounded-lg p-6 flex flex-col items-center w-56 shadow-md">
              <Monitor className="w-14 h-14 text-blue-600 mb-3" />
              <div className="text-lg font-semibold text-slate-800">Web Application</div>
              <div className="text-sm text-slate-600 mt-2">React / HTML5</div>
            </div>
            <div className="bg-white border-2 border-blue-400 rounded-lg p-6 flex flex-col items-center w-56 shadow-md">
              <Smartphone className="w-14 h-14 text-blue-600 mb-3" />
              <div className="text-lg font-semibold text-slate-800">Mobile Application</div>
              <div className="text-sm text-slate-600 mt-2">iOS / Android</div>
            </div>
          </div>
          <div className="text-center mt-6 text-base font-bold text-blue-700">↓ REST API / HTTP</div>
        </div>

        {/* Layer 2: Application Layer */}
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 border-3 border-purple-500 rounded-lg p-8 shadow-lg">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="bg-purple-600 text-white px-6 py-2 rounded-full text-base font-bold">LAYER 2</div>
            <div className="text-xl font-bold text-slate-800">Application Layer (Business Logic)</div>
          </div>
          <div className="flex items-center justify-center mb-5">
            <Server className="w-14 h-14 text-purple-600" />
          </div>
          <div className="grid grid-cols-5 gap-4">
            <div className="bg-white border-2 border-purple-400 rounded-lg p-5 text-center shadow-md">
              <div className="text-base font-semibold text-slate-800">User Management</div>
              <div className="text-xs text-slate-600 mt-2">Auth & Profile</div>
            </div>
            <div className="bg-white border-2 border-purple-400 rounded-lg p-5 text-center shadow-md">
              <div className="text-base font-semibold text-slate-800">Event Management</div>
              <div className="text-xs text-slate-600 mt-2">CRUD Operations</div>
            </div>
            <div className="bg-white border-2 border-purple-400 rounded-lg p-5 text-center shadow-md">
              <div className="text-base font-semibold text-slate-800">Booking System</div>
              <div className="text-xs text-slate-600 mt-2">Reservations</div>
            </div>
            <div className="bg-white border-2 border-purple-400 rounded-lg p-5 text-center shadow-md">
              <div className="text-base font-semibold text-slate-800">Payment Module</div>
              <div className="text-xs text-slate-600 mt-2">Transactions</div>
            </div>
            <div className="bg-white border-2 border-purple-400 rounded-lg p-5 text-center shadow-md">
              <div className="text-base font-semibold text-slate-800">Notification Module</div>
              <div className="text-xs text-slate-600 mt-2">Alerts</div>
            </div>
          </div>
          <div className="text-center mt-6 text-base font-bold text-purple-700">↓ SQL Queries / ORM</div>
        </div>

        {/* Layer 3: Data Layer */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 border-3 border-slate-600 rounded-lg p-8 shadow-lg">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="bg-slate-700 text-white px-6 py-2 rounded-full text-base font-bold">LAYER 3</div>
            <div className="text-xl font-bold text-slate-800">Data Layer (Database)</div>
          </div>
          <div className="flex items-center justify-center mb-5">
            <Database className="w-14 h-14 text-slate-700" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white border-2 border-slate-500 rounded-lg p-5 text-center shadow-md">
              <div className="text-base font-semibold text-slate-800">Users Table</div>
              <div className="text-xs text-slate-600 mt-2">User Data</div>
            </div>
            <div className="bg-white border-2 border-slate-500 rounded-lg p-5 text-center shadow-md">
              <div className="text-base font-semibold text-slate-800">Events Table</div>
              <div className="text-xs text-slate-600 mt-2">Event Details</div>
            </div>
            <div className="bg-white border-2 border-slate-500 rounded-lg p-5 text-center shadow-md">
              <div className="text-base font-semibold text-slate-800">Bookings Table</div>
              <div className="text-xs text-slate-600 mt-2">Booking Records</div>
            </div>
            <div className="bg-white border-2 border-slate-500 rounded-lg p-5 text-center shadow-md">
              <div className="text-base font-semibold text-slate-800">Payments Table</div>
              <div className="text-xs text-slate-600 mt-2">Payment Info</div>
            </div>
          </div>
          <div className="text-center mt-6 text-base font-bold text-slate-700">↑ API Integration</div>
        </div>

        {/* Layer 4: External Integration Layer */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 border-3 border-green-500 rounded-lg p-8 shadow-lg">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="bg-green-600 text-white px-6 py-2 rounded-full text-base font-bold">LAYER 4</div>
            <div className="text-xl font-bold text-slate-800">External Integration Layer</div>
          </div>
          <div className="flex gap-10 justify-center">
            <div className="bg-white border-2 border-green-400 rounded-lg p-6 flex flex-col items-center w-64 shadow-md">
              <CreditCard className="w-14 h-14 text-green-600 mb-3" />
              <div className="text-lg font-semibold text-slate-800">Payment Gateway</div>
              <div className="text-sm text-slate-600 mt-2">Stripe / PayPal</div>
              <div className="text-xs text-slate-500 mt-1">Process Transactions</div>
            </div>
            <div className="bg-white border-2 border-green-400 rounded-lg p-6 flex flex-col items-center w-64 shadow-md">
              <Bell className="w-14 h-14 text-green-600 mb-3" />
              <div className="text-lg font-semibold text-slate-800">Notification Service</div>
              <div className="text-sm text-slate-600 mt-2">Twilio / SendGrid</div>
              <div className="text-xs text-slate-500 mt-1">SMS & Email Alerts</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}