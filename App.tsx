
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Layout/Sidebar';
import DashboardView from './components/Dashboard/DashboardView';
import ProjectListView from './components/ProjectManagement/ProjectListView';
import ProjectForm from './components/ProjectManagement/ProjectForm';
import { Project, ProjectStatus, ActiveView } from './types';
import { INITIAL_PROJECTS } from './constants';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>();

  // Initialize data from localStorage or fallback to constants
  useEffect(() => {
    const saved = localStorage.getItem('kaizen_projects');
    if (saved) {
      try {
        setProjects(JSON.parse(saved));
      } catch (e) {
        setProjects(INITIAL_PROJECTS);
      }
    } else {
      setProjects(INITIAL_PROJECTS);
    }
  }, []);

  // Sync projects to localStorage
  useEffect(() => {
    if (projects.length > 0) {
      localStorage.setItem('kaizen_projects', JSON.stringify(projects));
    }
  }, [projects]);

  // Derived projects based on active view
  const displayProjects = useMemo(() => {
    if (activeView === 'dashboard' || activeView === 'projects') {
      return projects;
    }
    if (activeView.startsWith('area-dashboard-')) {
      const area = activeView.replace('area-dashboard-', '');
      return projects.filter(p => p.area === area);
    }
    if (activeView.startsWith('area-')) {
      const area = activeView.replace('area-', '');
      return projects.filter(p => p.area === area);
    }
    return projects;
  }, [projects, activeView]);

  const viewTitle = useMemo(() => {
    if (activeView === 'projects') return 'Todos os Kaizens';
    if (activeView.startsWith('area-dashboard-')) return `Dashboard: ${activeView.replace('area-dashboard-', '')}`;
    if (activeView.startsWith('area-')) return `Kaizens: ${activeView.replace('area-', '')}`;
    return 'Gestão de Kaizens';
  }, [activeView]);

  const handleSaveProject = (newProject: Project) => {
    if (editingProject) {
      setProjects(prev => prev.map(p => p.id === newProject.id ? newProject : p));
    } else {
      setProjects(prev => [newProject, ...prev]);
    }
    setIsFormOpen(false);
    setEditingProject(undefined);
  };

  const handleDeleteProject = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este projeto?')) {
      setProjects(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleStatusChange = (id: string, newStatus: ProjectStatus) => {
    setProjects(prev => prev.map(p => {
      if (p.id === id) {
        const endDate = newStatus === 'Finalizado' && !p.endDate ? new Date().toISOString().split('T')[0] : p.endDate;
        return { ...p, status: newStatus, endDate };
      }
      return p;
    }));
  };

  const openNewProject = () => {
    setEditingProject(undefined);
    setIsFormOpen(true);
  };

  const openEditProject = (project: Project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const renderContent = () => {
    if (activeView === 'dashboard') {
      return (
        <DashboardView 
          projects={projects} 
          onNewProject={openNewProject} 
        />
      );
    }
    
    if (activeView.startsWith('area-dashboard-')) {
      const areaName = activeView.replace('area-dashboard-', '');
      return (
        <DashboardView 
          projects={displayProjects} 
          onNewProject={openNewProject}
          title={`Dashboard ${areaName}`}
          subtitle={`Indicadores de desempenho específicos do setor ${areaName}.`}
        />
      );
    }

    return (
      <ProjectListView 
        projects={displayProjects}
        title={viewTitle}
        onEdit={openEditProject}
        onDelete={handleDeleteProject}
        onStatusChange={handleStatusChange}
      />
    );
  };

  return (
    <div className="min-h-screen flex bg-[#020617] text-slate-100">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <main className={`
        flex-1 transition-all duration-300 min-h-screen
        ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}
      `}>
        {/* Top Header for Mobile */}
        <header className="bg-[#0f172a] border-b border-slate-800 px-6 py-4 lg:hidden flex items-center justify-between sticky top-0 z-10">
          <button onClick={() => setSidebarOpen(true)} className="p-2 text-slate-300">
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-[#1E40AF] rounded flex items-center justify-center">
               <span className="text-white font-bold text-xs">GK</span>
             </div>
             <span className="font-bold text-slate-100">Gestão de Kaizens</span>
          </div>
          <div className="w-10"></div> {/* Spacer */}
        </header>

        {/* Content Area */}
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      {/* Project Form Modal */}
      {isFormOpen && (
        <ProjectForm 
          project={editingProject}
          onSave={handleSaveProject}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
};

export default App;