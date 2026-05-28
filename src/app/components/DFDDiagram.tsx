import { User, CreditCard, Database } from 'lucide-react';

export function DFDDiagram() {
  return (
    <div className="w-full h-full flex items-start justify-center bg-slate-50 p-12 overflow-auto pt-20">
      <div className="relative w-full max-w-6xl h-[1000px]">

        {/* External Entities */}
        {/* User - Left */}
        <div className="absolute left-8 top-20">
          <div className="bg-slate-200 border-3 border-slate-700 rounded p-8 w-48 text-center shadow-lg">
            <User className="w-12 h-12 mx-auto mb-3 text-slate-700" />
            <div className="text-base font-semibold text-slate-900">User</div>
          </div>
        </div>

        {/* Payment Gateway - Right */}
        <div className="absolute right-8 top-[400px]">
          <div className="bg-slate-200 border-3 border-slate-700 rounded p-8 w-56 text-center shadow-lg">
            <CreditCard className="w-12 h-12 mx-auto mb-3 text-slate-700" />
            <div className="text-base font-semibold text-slate-900">Payment Gateway</div>
          </div>
        </div>

        {/* Processes (Circles) */}
        {/* Process 1: User Input */}
        <div className="absolute left-80 top-10">
          <div className="bg-blue-100 border-3 border-blue-600 rounded-full w-40 h-40 flex flex-col items-center justify-center shadow-lg">
            <div className="text-sm font-semibold text-slate-600">1.0</div>
            <div className="text-base font-medium text-slate-900 text-center px-2">User Input</div>
          </div>
        </div>

        {/* Process 2: Event Management */}
        <div className="absolute left-[570px] top-10">
          <div className="bg-blue-100 border-3 border-blue-600 rounded-full w-40 h-40 flex flex-col items-center justify-center shadow-lg">
            <div className="text-sm font-semibold text-slate-600">2.0</div>
            <div className="text-base font-medium text-slate-900 text-center px-2">Event Management</div>
          </div>
        </div>

        {/* Process 3: Booking System */}
        <div className="absolute left-80 top-[300px]">
          <div className="bg-blue-100 border-3 border-blue-600 rounded-full w-40 h-40 flex flex-col items-center justify-center shadow-lg">
            <div className="text-sm font-semibold text-slate-600">3.0</div>
            <div className="text-base font-medium text-slate-900 text-center px-2">Booking System</div>
          </div>
        </div>

        {/* Process 4: Payment Processing */}
        <div className="absolute left-[570px] top-[380px]">
          <div className="bg-blue-100 border-3 border-blue-600 rounded-full w-40 h-40 flex flex-col items-center justify-center shadow-lg">
            <div className="text-sm font-semibold text-slate-600">4.0</div>
            <div className="text-base font-medium text-slate-900 text-center px-2">Payment Processing</div>
          </div>
        </div>

        {/* Data Stores (Open Rectangles) */}
        {/* D1: Users Database */}
        <div className="absolute left-20 top-[650px]">
          <div className="relative">
            <div className="border-t-3 border-b-3 border-l-3 border-slate-700 bg-white px-5 py-4 w-72">
              <div className="flex items-center gap-3">
                <div className="text-base font-semibold text-slate-900">D1</div>
                <Database className="w-6 h-6 text-slate-600" />
                <div className="text-base font-semibold text-slate-900">Users Database</div>
              </div>
            </div>
          </div>
        </div>

        {/* D2: Events Database */}
        <div className="absolute right-20 top-[200px]">
          <div className="relative">
            <div className="border-t-3 border-b-3 border-l-3 border-slate-700 bg-white px-5 py-4 w-72">
              <div className="flex items-center gap-3">
                <div className="text-base font-semibold text-slate-900">D2</div>
                <Database className="w-6 h-6 text-slate-600" />
                <div className="text-base font-semibold text-slate-900">Events Database</div>
              </div>
            </div>
          </div>
        </div>

        {/* D3: Booking Database */}
        <div className="absolute left-20 top-[780px]">
          <div className="relative">
            <div className="border-t-3 border-b-3 border-l-3 border-slate-700 bg-white px-5 py-4 w-72">
              <div className="flex items-center gap-3">
                <div className="text-base font-semibold text-slate-900">D3</div>
                <Database className="w-6 h-6 text-slate-600" />
                <div className="text-base font-semibold text-slate-900">Booking Database</div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Flows - SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#1e40af" />
            </marker>
          </defs>

          {/* User to Process 1 (User Input) */}
          <line x1="200" y1="100" x2="320" y2="80" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="240" y="80" fill="#1e40af" fontSize="13" fontWeight="semibold">Login/Register</text>

          {/* User to Process 3 (Booking) */}
          <line x1="150" y1="150" x2="320" y2="340" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="200" y="240" fill="#1e40af" fontSize="13" fontWeight="semibold">Booking Request</text>

          {/* Process 1 to Process 2 */}
          <line x1="460" y1="80" x2="570" y2="80" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="490" y="70" fill="#1e40af" fontSize="13" fontWeight="semibold">Event Data</text>

          {/* Process 1 to D1 (Users DB) */}
          <line x1="350" y1="150" x2="200" y2="650" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="260" y="400" fill="#1e40af" fontSize="13" fontWeight="semibold">User Info</text>

          {/* D1 to Process 1 */}
          <line x1="180" y1="650" x2="330" y2="150" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="235" y="420" fill="#1e40af" fontSize="13" fontWeight="semibold">User Data</text>

          {/* Process 2 to D2 (Events DB) */}
          <line x1="710" y1="100" x2="850" y2="200" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="760" y="140" fill="#1e40af" fontSize="13" fontWeight="semibold">Event Info</text>

          {/* D2 to Process 2 */}
          <line x1="830" y1="220" x2="690" y2="120" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="740" y="180" fill="#1e40af" fontSize="13" fontWeight="semibold">Event List</text>

          {/* Process 2 to Process 3 */}
          <line x1="610" y1="150" x2="430" y2="330" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="500" y="230" fill="#1e40af" fontSize="13" fontWeight="semibold">Available Events</text>

          {/* Process 3 to Process 4 */}
          <line x1="460" y1="370" x2="610" y2="420" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="510" y="390" fill="#1e40af" fontSize="13" fontWeight="semibold">Booking Details</text>

          {/* Process 3 to D3 (Booking DB) */}
          <line x1="350" y1="440" x2="200" y2="780" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="260" y="600" fill="#1e40af" fontSize="13" fontWeight="semibold">Save Booking</text>

          {/* D3 to Process 3 */}
          <line x1="180" y1="780" x2="330" y2="440" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="230" y="620" fill="#1e40af" fontSize="13" fontWeight="semibold">Booking Status</text>

          {/* Process 4 to Payment Gateway */}
          <line x1="710" y1="450" x2="840" y2="450" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="750" y="440" fill="#1e40af" fontSize="13" fontWeight="semibold">Payment Request</text>

          {/* Payment Gateway to Process 4 */}
          <line x1="840" y1="470" x2="710" y2="470" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="750" y="490" fill="#1e40af" fontSize="13" fontWeight="semibold">Confirmation</text>

          {/* Process 4 to Process 3 */}
          <line x1="610" y1="480" x2="460" y2="410" stroke="#1e40af" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="510" y="455" fill="#1e40af" fontSize="13" fontWeight="semibold">Payment Status</text>
        </svg>

        {/* Legend */}
        <div className="absolute top-[880px] left-1/2 -translate-x-1/2 bg-white border-2 border-slate-300 rounded-lg p-5 shadow-lg">
          <div className="text-sm text-slate-600 flex gap-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-blue-600"></div>
              <span className="font-medium">Process</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-14 h-7 border-t-2 border-b-2 border-l-2 border-slate-700 bg-white"></div>
              <span className="font-medium">Data Store</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-7 bg-slate-200 border-2 border-slate-700"></div>
              <span className="font-medium">External Entity</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="28" height="12">
                <line x1="0" y1="6" x2="24" y2="6" stroke="#1e40af" strokeWidth="2" markerEnd="url(#arrow)" />
              </svg>
              <span className="font-medium">Data Flow</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}