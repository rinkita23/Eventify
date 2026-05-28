export function ClassDiagram() {
  const classes = [
    {
      name: 'User',
      x: 50,
      y: 40,
      attributes: ['- userID: int', '- name: String', '- email: String'],
      methods: ['+ login(): void', '+ register(): void', '+ makeBooking(): Booking']
    },
    {
      name: 'Event',
      x: 750,
      y: 40,
      attributes: ['- eventID: int', '- title: String', '- date: Date'],
      methods: ['+ getDetails(): String', '+ checkAvailability(): boolean']
    },
    {
      name: 'Booking',
      x: 400,
      y: 320,
      attributes: ['- bookingID: int', '- seats: int', '- userID: int', '- eventID: int'],
      methods: ['+ confirmBooking(): void', '+ cancelBooking(): void']
    },
    {
      name: 'Payment',
      x: 400,
      y: 620,
      attributes: ['- paymentID: int', '- status: String', '- bookingID: int'],
      methods: ['+ processPayment(): boolean', '+ getStatus(): String']
    }
  ];

  return (
    <div className="w-full h-full flex items-start justify-center bg-slate-50 p-12 overflow-auto pt-24">
      <div className="relative w-full max-w-6xl h-[1000px]">

        {/* Classes */}
        {classes.map((cls, index) => (
          <div
            key={index}
            className="absolute bg-white border-3 border-blue-600 shadow-lg"
            style={{ left: cls.x, top: cls.y, width: '280px' }}
          >
            {/* Class Name */}
            <div className="bg-blue-600 text-white text-center py-4 border-b-2 border-blue-700">
              <div className="text-base font-semibold">{cls.name}</div>
            </div>

            {/* Attributes */}
            <div className="border-b-2 border-blue-600 p-5 bg-blue-50">
              <div className="space-y-2">
                {cls.attributes.map((attr, i) => (
                  <div key={i} className="text-sm text-slate-800 font-mono">
                    {attr}
                  </div>
                ))}
              </div>
            </div>

            {/* Methods */}
            <div className="p-5">
              <div className="space-y-2">
                {cls.methods.map((method, i) => (
                  <div key={i} className="text-sm text-slate-800 font-mono">
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Relationship Lines - SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
          <defs>
            <marker id="class-arrow" markerWidth="12" markerHeight="12" refX="10" refY="3" orient="auto">
              <polygon points="0 0, 12 3, 0 6" fill="none" stroke="#1e40af" strokeWidth="1.5" />
            </marker>
            <marker id="composition" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
              <polygon points="0 6, 6 0, 12 6, 6 12" fill="#1e40af" />
            </marker>
          </defs>

          {/* User to Booking (1 to many association) */}
          <line x1="220" y1="230" x2="450" y2="350" stroke="#1e40af" strokeWidth="3" markerEnd="url(#class-arrow)" />
          <text x="240" y="250" fill="#1e40af" fontSize="16" fontWeight="bold">1</text>
          <text x="420" y="335" fill="#1e40af" fontSize="16" fontWeight="bold">*</text>
          <text x="310" y="280" fill="#1e40af" fontSize="14" fontWeight="semibold">makes</text>

          {/* Booking to Event (many to 1 association) */}
          <line x1="680" y1="370" x2="840" y2="230" stroke="#1e40af" strokeWidth="3" markerEnd="url(#class-arrow)" />
          <text x="690" y="365" fill="#1e40af" fontSize="16" fontWeight="bold">*</text>
          <text x="820" y="245" fill="#1e40af" fontSize="16" fontWeight="bold">1</text>
          <text x="730" y="310" fill="#1e40af" fontSize="14" fontWeight="semibold">for</text>

          {/* Booking to Payment (1 to 1 composition) */}
          <line x1="540" y1="540" x2="540" y2="620" stroke="#1e40af" strokeWidth="3" markerEnd="url(#composition)" />
          <text x="555" y="555" fill="#1e40af" fontSize="16" fontWeight="bold">1</text>
          <text x="555" y="610" fill="#1e40af" fontSize="16" fontWeight="bold">1</text>
          <text x="555" y="585" fill="#1e40af" fontSize="14" fontWeight="semibold">has</text>
        </svg>

        {/* Legend */}
        <div className="absolute top-[880px] left-1/2 -translate-x-1/2 bg-white border-2 border-slate-300 rounded-lg p-5 shadow-lg">
          <div className="text-sm text-slate-600 flex gap-8">
            <div className="flex items-center gap-2">
              <div className="w-14 h-10 bg-white border-2 border-blue-600"></div>
              <span className="font-medium">Class</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="36" height="12">
                <line x1="0" y1="6" x2="32" y2="6" stroke="#1e40af" strokeWidth="2" markerEnd="url(#class-arrow)" />
              </svg>
              <span className="font-medium">Association</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="36" height="12">
                <line x1="0" y1="6" x2="24" y2="6" stroke="#1e40af" strokeWidth="2" markerEnd="url(#composition)" />
              </svg>
              <span className="font-medium">Composition</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm">- private</span>
              <span className="font-mono text-sm">+ public</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">1 = one</span>
              <span className="font-medium">* = many</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}