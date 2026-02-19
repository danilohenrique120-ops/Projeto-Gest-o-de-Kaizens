
import React, { useState } from 'react';
import { LayoutDashboard, Briefcase, Settings, LogOut, X, Lightbulb, Layers, ChevronRight, ChevronDown, PieChart, List } from 'lucide-react';
import { PROJECT_AREAS } from '../../constants';
import { ActiveView } from '../../types';

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isOpen, toggleSidebar }) => {
  const [expandedArea, setExpandedArea] = useState<string | null>(null);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard Geral', icon: LayoutDashboard },
    { id: 'projects', label: 'Todos os Kaizens', icon: Briefcase },
  ];

  const handleToggleArea = (area: string) => {
    if (!isOpen) {
      toggleSidebar();
      setExpandedArea(area);
      return;
    }
    setExpandedArea(expandedArea === area ? null : area);
  };

  const isAreaActive = (area: string) => activeView.includes(`-${area}`);

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden" 
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 h-full bg-[#1E40AF] text-white z-30 transition-all duration-300 flex flex-col
        ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0 lg:w-20'}
      `}>
        {/* Logo Section */}
        <div className="flex items-center justify-between p-6 flex-shrink-0 border-b border-blue-800/50">
          <div className="flex items-center gap-3">
            <Lightbulb className="w-8 h-8 text-[#FBBF24]" />
            {(isOpen || window.innerWidth >= 1024) && (
              <span className={`font-bold text-lg whitespace-nowrap transition-opacity ${!isOpen && 'lg:hidden'}`}>
                Gestão de Kaizens
              </span>
            )}
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Navigation */}
        <div className="flex-1 overflow-y-auto custom-scrollbar pb-6">
          {/* Main Links */}
          <nav className="mt-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setExpandedArea(null);
                  if (window.innerWidth < 1024) toggleSidebar();
                }}
                className={`
                  w-full flex items-center px-6 py-4 transition-colors relative
                  ${activeView === item.id ? 'bg-[#0EA5E9] text-white shadow-inner' : 'hover:bg-blue-700 text-blue-100'}
                `}
              >
                <item.icon className="w-6 h-6 flex-shrink-0" />
                <span className={`ml-4 font-medium whitespace-nowrap transition-all ${!isOpen && 'lg:opacity-0 lg:w-0 overflow-hidden'}`}>
                  {item.label}
                </span>
                {activeView === item.id && isOpen && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-white rounded-l-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Areas Section */}
          <div className="mt-8">
            <div className={`px-6 mb-2 flex items-center gap-2 text-blue-300 uppercase tracking-widest font-bold text-[10px] transition-all ${!isOpen && 'lg:opacity-0 lg:h-0 overflow-hidden'}`}>
              <Layers className="w-3 h-3" />
              Setores / Áreas
            </div>
            <nav>
              {PROJECT_AREAS.map((area) => {
                const isExpanded = expandedArea === area;
                const active = isAreaActive(area);
                
                return (
                  <div key={area} className="flex flex-col">
                    <button
                      onClick={() => handleToggleArea(area)}
                      className={`
                        w-full flex items-center px-6 py-3 transition-all group
                        ${active ? 'text-white' : 'hover:bg-blue-700 text-blue-200'}
                        ${isExpanded && isOpen ? 'bg-blue-800' : ''}
                      `}
                    >
                      <div className="w-6 flex justify-center flex-shrink-0">
                         {isExpanded && isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4 opacity-50" />}
                      </div>
                      <span className={`ml-4 text-sm font-medium whitespace-nowrap transition-all ${!isOpen && 'lg:opacity-0 lg:w-0 overflow-hidden'}`}>
                        {area}
                      </span>
                      {active && !isOpen && (
                        <div className="absolute left-0 w-1 h-6 bg-[#0EA5E9] rounded-r-full" />
                      )}
                    </button>
                    
                    {/* Submenu */}
                    {isExpanded && isOpen && (
                      <div className="bg-blue-900/40 border-l-2 border-blue-500 ml-9 my-1 space-y-1 animate-slideDown overflow-hidden">
                        <button
                          onClick={() => {
                            setActiveView(`area-dashboard-${area}`);
                            if (window.innerWidth < 1024) toggleSidebar();
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-2 text-xs font-semibold transition-colors ${activeView === `area-dashboard-${area}` ? 'text-[#0EA5E9]' : 'text-blue-300 hover:text-white'}`}
                        >
                          <PieChart className="w-3.5 h-3.5" />
                          Dashboard
                        </button>
                        <button
                          onClick={() => {
                            setActiveView(`area-${area}`);
                            if (window.innerWidth < 1024) toggleSidebar();
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-2 text-xs font-semibold transition-colors ${activeView === `area-${area}` ? 'text-[#0EA5E9]' : 'text-blue-300 hover:text-white'}`}
                        >
                          <List className="w-3.5 h-3.5" />
                          Projetos
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Footer Section */}
        <div className="p-4 bg-blue-900/80 flex-shrink-0 border-t border-blue-800">
          <button className="w-full flex items-center px-4 py-3 text-blue-200 hover:text-white transition-colors">
            <Settings className="w-5 h-5 flex-shrink-0" />
            <span className={`ml-4 transition-all ${!isOpen && 'lg:opacity-0 lg:w-0 overflow-hidden'}`}>Configurações</span>
          </button>
          <button className="w-full flex items-center px-4 py-3 text-red-300 hover:text-red-100 transition-colors">
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span className={`ml-4 transition-all ${!isOpen && 'lg:opacity-0 lg:w-0 overflow-hidden'}`}>Sair</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
