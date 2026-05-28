export function GanttChart() {
  const tasks = [
    {
      id: 1,
      name: '1. Requirements Analysis',
      start: 1,
      duration: 2,
      color: 'bg-blue-500',
      description: 'Gather and document system requirements'
    },
    {
      id: 2,
      name: '2. System Design & Architecture',
      start: 2,
      duration: 2,
      color: 'bg-indigo-500',
      description: 'Design database and system architecture'
    },
    {
      id: 3,
      name: '3. Database Implementation',
      start: 3,
      duration: 2,
      color: 'bg-violet-500',
      description: 'Create database schema and tables'
    },
    {
      id: 4,
      name: '4. Backend Development',
      start: 4,
      duration: 3,
      color: 'bg-purple-500',
      description: 'Develop server-side logic and APIs'
    },
    {
      id: 5,
      name: '5. Frontend Development',
      start: 5,
      duration: 3,
      color: 'bg-fuchsia-500',
      description: 'Build user interface and components'
    },
    {
      id: 6,
      name: '6. Integration & Testing',
      start: 7,
      duration: 2,
      color: 'bg-pink-500',
      description: 'Integrate components and perform testing'
    },
    {
      id: 7,
      name: '7. User Acceptance Testing',
      start: 8,
      duration: 1,
      color: 'bg-rose-500',
      description: 'End-user testing and feedback'
    },
    {
      id: 8,
      name: '8. Deployment & Launch',
      start: 9,
      duration: 1,
      color: 'bg-red-500',
      description: 'Deploy to production environment'
    },
  ];

  const weeks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <div className="w-full h-full flex items-start justify-center bg-slate-50 p-12 pt-20 overflow-auto">
      <div className="w-full max-w-[1400px] bg-white border-3 border-slate-400 rounded-xl p-10 shadow-xl">
        <div className="mb-10">
          <div className="text-center text-slate-800 text-2xl font-bold mb-2">Gantt Chart - Project Timeline</div>
          <div className="text-lg text-center text-slate-700 font-semibold mb-1">Eventify Event Management System</div>
          <div className="text-base text-center text-slate-500">Duration: 10 Weeks</div>
        </div>

        {/* Timeline header */}
        <div className="grid gap-2 mb-8" style={{ gridTemplateColumns: '280px repeat(10, 1fr)' }}>
          <div className="text-base text-slate-800 font-bold bg-slate-100 p-3 rounded border-2 border-slate-300">Task Name</div>
          {weeks.map((week) => (
            <div key={week} className="text-center text-base text-white bg-blue-600 p-3 rounded font-bold border-2 border-blue-700">
              W{week}
            </div>
          ))}
        </div>

        {/* Task rows */}
        <div className="space-y-3">
          {tasks.map((task, index) => (
            <div key={index}>
              <div className="grid gap-2 items-center" style={{ gridTemplateColumns: '280px repeat(10, 1fr)' }}>
                <div className="bg-slate-50 border-2 border-slate-300 rounded p-3">
                  <div className="text-base text-slate-900 font-bold">{task.name}</div>
                  <div className="text-xs text-slate-600 mt-1">{task.description}</div>
                </div>
                {weeks.map((week) => {
                  const isInTask = week >= task.start && week < task.start + task.duration;
                  const isStart = week === task.start;
                  const isEnd = week === task.start + task.duration - 1;

                  return (
                    <div key={week} className="h-16 flex items-center">
                      {isInTask && (
                        <div
                          className={`${task.color} h-14 w-full flex items-center justify-center text-white text-sm font-bold shadow-lg border-2 border-opacity-50 border-white ${
                            isStart ? 'rounded-l-lg' : ''
                          } ${isEnd ? 'rounded-r-lg' : ''}`}
                        >
                          {isStart && isEnd && task.duration === 1 && '●'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Legend and Milestones */}
        <div className="mt-12 pt-8 border-t-3 border-slate-300">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-lg text-slate-800 mb-4 font-bold">Key Milestones:</div>
              <div className="space-y-3 text-base text-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500 shadow-md border-2 border-green-600"></div>
                  <span className="font-medium">M1: Requirements Complete - End of Week 2</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500 shadow-md border-2 border-green-600"></div>
                  <span className="font-medium">M2: Design Approval - End of Week 3</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500 shadow-md border-2 border-green-600"></div>
                  <span className="font-medium">M3: Development Complete - End of Week 7</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500 shadow-md border-2 border-green-600"></div>
                  <span className="font-medium">M4: Testing Complete - End of Week 8</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-yellow-500 shadow-md border-2 border-yellow-600"></div>
                  <span className="font-medium">M5: System Launch - End of Week 10</span>
                </div>
              </div>
            </div>
            <div>
              <div className="text-lg text-slate-800 mb-4 font-bold">Project Information:</div>
              <div className="space-y-2 text-base text-slate-700">
                <div><span className="font-semibold">Total Duration:</span> 10 Weeks (70 Days)</div>
                <div><span className="font-semibold">Team Size:</span> 5-7 Members</div>
                <div><span className="font-semibold">Critical Path:</span> Requirements → Design → Development → Testing → Deployment</div>
                <div><span className="font-semibold">Dependencies:</span> Each phase depends on previous completion</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}