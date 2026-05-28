export function WBSDiagram() {
  return (
    <div className="w-full h-full flex items-start justify-center bg-slate-50 p-12 overflow-auto pt-24">
      <div className="w-full max-w-6xl py-8">
        {/* Root */}
        <div className="flex justify-center mb-16">
          <div className="bg-blue-600 border-3 border-blue-700 rounded-lg p-7 shadow-xl">
            <div className="text-white text-center text-xl font-bold">Eventify System</div>
          </div>
        </div>

        {/* Level 1 */}
        <div className="flex justify-center gap-10 mb-16">
          {['Requirement Analysis', 'System Design', 'Development', 'Testing', 'Deployment'].map((item) => (
            <div key={item} className="relative">
              <div className="w-1 h-16 bg-slate-600 mx-auto"></div>
              <div className="bg-blue-100 border-3 border-blue-500 rounded-lg p-5 shadow-lg w-48 text-center">
                <div className="text-base font-semibold text-slate-900">{item}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Level 2 - Children */}
        <div className="grid grid-cols-5 gap-10">
          {/* Requirement Analysis children */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-1 h-12 bg-slate-600"></div>
            <div className="bg-slate-50 border-3 border-slate-500 rounded-lg p-4 w-44 text-center shadow-md">
              <div className="text-sm font-medium text-slate-900">Gather Requirements</div>
            </div>
            <div className="bg-slate-50 border-3 border-slate-500 rounded-lg p-4 w-44 text-center shadow-md">
              <div className="text-sm font-medium text-slate-900">Stakeholder Analysis</div>
            </div>
          </div>

          {/* System Design children */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-1 h-12 bg-slate-600"></div>
            <div className="bg-slate-50 border-3 border-slate-500 rounded-lg p-4 w-44 text-center shadow-md">
              <div className="text-sm font-medium text-slate-900">UI Design</div>
            </div>
            <div className="bg-slate-50 border-3 border-slate-500 rounded-lg p-4 w-44 text-center shadow-md">
              <div className="text-sm font-medium text-slate-900">Database Design</div>
            </div>
          </div>

          {/* Development children */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-1 h-12 bg-slate-600"></div>
            <div className="bg-slate-50 border-3 border-slate-500 rounded-lg p-4 w-44 text-center shadow-md">
              <div className="text-sm font-medium text-slate-900">Frontend</div>
            </div>
            <div className="bg-slate-50 border-3 border-slate-500 rounded-lg p-4 w-44 text-center shadow-md">
              <div className="text-sm font-medium text-slate-900">Backend</div>
            </div>
          </div>

          {/* Testing children */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-1 h-12 bg-slate-600"></div>
            <div className="bg-slate-50 border-3 border-slate-500 rounded-lg p-4 w-44 text-center shadow-md">
              <div className="text-sm font-medium text-slate-900">Unit Testing</div>
            </div>
            <div className="bg-slate-50 border-3 border-slate-500 rounded-lg p-4 w-44 text-center shadow-md">
              <div className="text-sm font-medium text-slate-900">Integration Testing</div>
            </div>
          </div>

          {/* Deployment children */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-1 h-12 bg-slate-600"></div>
            <div className="bg-slate-50 border-3 border-slate-500 rounded-lg p-4 w-44 text-center shadow-md">
              <div className="text-sm font-medium text-slate-900">Hosting</div>
            </div>
            <div className="bg-slate-50 border-3 border-slate-500 rounded-lg p-4 w-44 text-center shadow-md">
              <div className="text-sm font-medium text-slate-900">Maintenance</div>
            </div>
          </div>
        </div>

        {/* Connecting lines for Level 2 */}
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
          {/* Lines from Level 1 to Level 2 items */}
          {[0, 1, 2, 3, 4].map((col) => {
            const baseX = 20 + col * 20;
            return (
              <g key={col}>
                <line
                  x1={`${baseX}%`}
                  y1="40%"
                  x2={`${baseX - 2}%`}
                  y2="52%"
                  stroke="#475569"
                  strokeWidth="3"
                />
                <line
                  x1={`${baseX}%`}
                  y1="40%"
                  x2={`${baseX + 2}%`}
                  y2="52%"
                  stroke="#475569"
                  strokeWidth="3"
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}