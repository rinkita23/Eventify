import { Key } from 'lucide-react';

export function ERDiagram() {
  return (
    <div className="w-full h-full flex items-start justify-center bg-slate-50 p-12 pt-24 overflow-auto">

      <div className="relative w-[1400px] h-[1100px] min-h-[1100px]">

        {/* ENTITIES */}

        {/* User */}
        <div className="absolute left-20 top-40 w-72">
          <Entity title="User">
            <Primary>UserID</Primary>
            <div>Name</div>
            <div>Email</div>
            <div>Password</div>
            <div>PhoneNumber</div>
          </Entity>
        </div>

        {/* Booking */}
        <div className="absolute left-1/2 -translate-x-1/2 top-40 w-72">
          <Entity title="Booking">
            <Primary>BookingID</Primary>
            <div>BookingDate</div>
            <div>NumberOfSeats</div>
            <div>TotalAmount</div>
            <FK>UserID (FK)</FK>
            <FK>EventID (FK)</FK>
          </Entity>
        </div>

        {/* Event */}
        <div className="absolute right-20 top-40 w-72">
          <Entity title="Event">
            <Primary>EventID</Primary>
            <div>EventName</div>
            <div>EventDate</div>
            <div>Location</div>
            <div>TotalSeats</div>
          </Entity>
        </div>

        {/* Payment */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[680px] w-72">
          <Entity title="Payment">
            <Primary>PaymentID</Primary>
            <div>PaymentDate</div>
            <div>Amount</div>
            <div>PaymentStatus</div>
            <div>PaymentMethod</div>
            <FK>BookingID (FK)</FK>
          </Entity>
        </div>

        {/* RELATIONSHIPS */}

        <Diamond style="left-[330px] top-[300px]" text="Makes" />
        <Diamond style="right-[330px] top-[300px]" text="For" />
        <Diamond style="left-1/2 -translate-x-1/2 top-[510px]" text="Has" />

        {/* SVG CONNECTIONS */}
        <svg className="absolute inset-0 w-full h-full">

          {/* User → Makes */}
          <line x1="300" y1="260" x2="350" y2="320" stroke="#1e40af" strokeWidth="4" />
          <text x="310" y="280" fontSize="20" fontWeight="bold" fill="#1e40af">1</text>

          {/* Makes → Booking */}
          <line x1="460" y1="360" x2="600" y2="260" stroke="#1e40af" strokeWidth="4" />
          <text x="510" y="300" fontSize="20" fontWeight="bold" fill="#1e40af">M</text>

          {/* Booking → For */}
          <line x1="770" y1="260" x2="820" y2="320" stroke="#1e40af" strokeWidth="4" />
          <text x="785" y="280" fontSize="20" fontWeight="bold" fill="#1e40af">M</text>

          {/* For → Event */}
          <line x1="930" y1="360" x2="1070" y2="260" stroke="#1e40af" strokeWidth="4" />
          <text x="1020" y="300" fontSize="20" fontWeight="bold" fill="#1e40af">1</text>

          {/* Booking → Has */}
          <line x1="700" y1="340" x2="700" y2="490" stroke="#1e40af" strokeWidth="4" />
          <text x="720" y="410" fontSize="20" fontWeight="bold" fill="#1e40af">1</text>

          {/* Has → Payment */}
          <line x1="700" y1="590" x2="700" y2="680" stroke="#1e40af" strokeWidth="4" />
          <text x="720" y="640" fontSize="20" fontWeight="bold" fill="#1e40af">1</text>

        </svg>

        {/* Legend */}
        <div className="absolute top-[920px] left-1/2 -translate-x-1/2 bg-white border-3 border-slate-300 rounded-lg p-6 shadow-lg">
          <div className="text-base font-bold text-slate-800 mb-3">Legend:</div>
          <div className="flex gap-8 text-base text-slate-700">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-50 border-2 border-blue-600 rounded"></div>
              <span className="font-medium">Entity</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-green-100 border-2 border-green-600 rotate-45"></div>
              <span className="font-medium">Relationship</span>
            </div>
            <div className="flex items-center gap-2">
              <Key className="w-6 h-6 text-blue-600" />
              <span className="font-medium">Primary Key</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm italic text-gray-500">FK</span>
              <span className="font-medium">Foreign Key</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-blue-600">1</span>
              <span className="font-medium">One</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-blue-600">M</span>
              <span className="font-medium">Many</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* COMPONENTS */

function Entity({ title, children }) {
  return (
    <div className="bg-blue-50 border-4 border-blue-600 rounded-lg p-7 shadow-xl">
      <div className="text-center mb-5 pb-4 border-b-3 border-blue-400 font-bold text-xl text-blue-900">
        {title}
      </div>
      <div className="space-y-3 text-lg">{children}</div>
    </div>
  );
}

function Primary({ children }) {
  return (
    <div className="flex items-center gap-3">
      <Key className="w-6 h-6 text-blue-600" />
      <span className="underline font-semibold text-blue-900">{children}</span>
    </div>
  );
}

function FK({ children }) {
  return (
    <div className="text-base italic text-gray-600 font-medium">{children}</div>
  );
}

function Diamond({ text, style }) {
  return (
    <div className={`absolute w-32 h-32 bg-green-100 border-4 border-green-600 rotate-45 flex items-center justify-center shadow-lg ${style}`}>
      <span className="-rotate-45 text-lg font-bold text-green-900">{text}</span>
    </div>
  );
}