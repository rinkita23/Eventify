import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { ContextDiagram } from './components/ContextDiagram';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { WBSDiagram } from './components/WBSDiagram';
import { GanttChart } from './components/GanttChart';
import { UseCaseDiagram } from './components/UseCaseDiagram';
import { DFDDiagram } from './components/DFDDiagram';
import { ERDiagram } from './components/ERDiagram';
import { SequenceDiagram } from './components/SequenceDiagram';
import { ActivityDiagram } from './components/ActivityDiagram';
import { ClassDiagram } from './components/ClassDiagram';

export default function App() {
  const [activeTab, setActiveTab] = useState('context');

  const tabs = [
    { id: 'context', label: 'Context Diagram', component: ContextDiagram },
    { id: 'architecture', label: 'System Architecture', component: ArchitectureDiagram },
    { id: 'usecase', label: 'Use Case Diagram', component: UseCaseDiagram },
    { id: 'dfd', label: 'Data Flow Diagram', component: DFDDiagram },
    { id: 'er', label: 'ER Diagram', component: ERDiagram },
    { id: 'sequence', label: 'Sequence Diagram', component: SequenceDiagram },
    { id: 'activity', label: 'Activity Diagram', component: ActivityDiagram },
    { id: 'class', label: 'Class Diagram', component: ClassDiagram },
    { id: 'wbs', label: 'Work Breakdown Structure', component: WBSDiagram },
    { id: 'gantt', label: 'Gantt Chart', component: GanttChart },
  ];

  return (
    <div className="size-full bg-white">
      <Tabs.Root value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
        {/* Header */}
        <div className="bg-slate-800 text-white p-6 shadow-lg">
          <h1 className="text-center mb-1">Eventify – Event Management System</h1>
          <p className="text-sm text-center text-slate-300">Project Documentation Diagrams</p>
        </div>

        {/* Tab Navigation */}
        <Tabs.List className="flex border-b border-slate-200 bg-slate-50 px-6">
          {tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              className="px-6 py-3 text-sm transition-colors data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 hover:text-blue-500"
            >
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {/* Tab Content */}
        <div className="flex-1 overflow-hidden">
          {tabs.map((tab) => (
            <Tabs.Content key={tab.id} value={tab.id} className="h-full">
              <tab.component />
            </Tabs.Content>
          ))}
        </div>
      </Tabs.Root>
    </div>
  );
}