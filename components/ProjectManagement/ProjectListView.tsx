
import React, { useState } from 'react';
import { LayoutList, Trello, Search, Filter, MoreVertical, Trash2, Edit3, ArrowRight, CheckCircle2, XCircle, DollarSign } from 'lucide-react';
import { Project, ProjectStatus } from '../../types';
import { PROJECT_STATUSES } from '../../constants';

interface ProjectListViewProps {
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, newStatus: ProjectStatus) => void;
  title?: string;
}

const ProjectListView: React.FC<ProjectListViewProps> = ({ projects, onEdit, onDelete, onStatusChange, title = "Gestão de Kaizens" }) => {
  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                         p.team.toLowerCase().includes(search.toLowerCase()) ||
                         (p.area && p.area.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case 'Em andamento': return 'bg-sky-500/10 text-sky-400 border-sky-500/30';
      case 'Finalizado': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'On hold': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Cancelado': return 'bg-red-500/10 text-red-400 border-red-500/30';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value || 0);
  };

  return (
    <div className="space-y-6 animate-fadeIn text-slate-100">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          <p className="text-slate-400">Visualize e gerencie os projetos desta categoria.</p>
        </div>

        <div className="flex items-center bg-[#0f172a] rounded-lg p-1 shadow-inner border border-slate-800">
          <button 
            onClick={() => setView('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${view === 'list' ? 'bg-[#1E40AF] text-white shadow-[0_0_10px_rgba(30,64,175,0.4)]' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <LayoutList className="w-5 h-5" />
            <span className="font-medium">Lista</span>
          </button>
          <button 
            onClick={() => setView('kanban')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${view === 'kanban' ? 'bg-[#1E40AF] text-white shadow-[0_0_10px_rgba(30,64,175,0.4)]' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <Trello className="w-5 h-5" />
            <span className="font-medium">Kanban</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-[#0f172a] p-4 rounded-xl shadow-lg border border-slate-800 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input 
            type="text" 
            placeholder="Buscar por nome, time ou detalhes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#1e293b] border border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-slate-100 transition-all placeholder-slate-500"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-5 h-5 text-slate-500" />
          <select 
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="flex-1 md:w-48 px-3 py-2 bg-[#1e293b] border border-slate-700 rounded-lg outline-none text-slate-100 focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">Todos os Status</option>
            {PROJECT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Table View */}
      {view === 'list' && (
        <div className="bg-[#0f172a] rounded-xl shadow-xl border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/50 border-b border-slate-800">
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Projeto / Área</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Orçamento</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">PAS / Matriz F</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filteredProjects.map(p => (
                  <tr key={p.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-100">{p.name}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded font-bold uppercase border border-blue-500/20">{p.type}</span>
                        <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-bold uppercase border border-slate-700">{p.area || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-400">{p.team}</td>
                    <td className="px-6 py-4 text-sm font-medium text-emerald-400">{formatCurrency(p.budget)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-4">
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-slate-500 uppercase font-bold">PAS</span>
                          {p.pasDone ? <CheckCircle2 className="w-5 h-5 text-emerald-500 drop-shadow-[0_0_5px_rgba(16,185,129,0.3)]" /> : <XCircle className="w-5 h-5 text-slate-700" />}
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-slate-500 uppercase font-bold">Matriz F</span>
                          {p.matrixF ? <CheckCircle2 className="w-5 h-5 text-emerald-500 drop-shadow-[0_0_5px_rgba(16,185,129,0.3)]" /> : <XCircle className="w-5 h-5 text-slate-700" />}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(p.status)}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => onEdit(p)} className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors" title="Editar">
                          <Edit3 className="w-5 h-5" />
                        </button>
                        <button onClick={() => onDelete(p.id)} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors" title="Excluir">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredProjects.length === 0 && (
              <div className="py-20 text-center text-slate-600 italic">
                Nenhum projeto encontrado nesta categoria.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Kanban View */}
      {view === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {PROJECT_STATUSES.map(status => (
            <div key={status} className="flex flex-col h-[70vh]">
              <div className="flex items-center justify-between mb-4 px-2">
                <h3 className="font-bold text-slate-300 flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full shadow-[0_0_10px_currentColor] ${getStatusColor(status).split(' ')[3].replace('text-', 'bg-').replace('/10', '')}`}></span>
                  {status}
                  <span className="bg-slate-800 text-slate-400 text-[10px] px-2 py-0.5 rounded-full border border-slate-700">
                    {filteredProjects.filter(p => p.status === status).length}
                  </span>
                </h3>
              </div>
              <div className="flex-1 bg-[#0f172a]/50 rounded-xl p-3 space-y-4 overflow-y-auto custom-scrollbar border border-dashed border-slate-800">
                {filteredProjects.filter(p => p.status === status).map(project => (
                  <div key={project.id} className="bg-[#1e293b] p-4 rounded-xl shadow-lg border border-slate-700 hover:border-blue-500/50 transition-all group">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 bg-black/20 px-1.5 rounded border border-slate-700">{project.type}</span>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-blue-400 bg-blue-400/10 px-1.5 rounded border border-blue-400/20">{project.area}</span>
                      </div>
                      <div className="flex gap-1.5">
                        {project.pasDone && <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" title="PAS Concluído"></div>}
                        {project.matrixF && <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" title="Matriz F Concluída"></div>}
                      </div>
                    </div>
                    <h4 className="font-bold text-white leading-tight mb-1 group-hover:text-blue-400 transition-colors">{project.name}</h4>
                    <p className="text-[11px] text-slate-400 mb-2">{project.team}</p>
                    <div className="flex items-center gap-1 text-xs font-bold text-emerald-400 mb-4 bg-black/20 p-2 rounded-lg border border-slate-800">
                      <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                      {formatCurrency(project.budget)}
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-slate-700 mt-2">
                      <div className="flex gap-1">
                         <button onClick={() => onEdit(project)} className="p-1.5 text-slate-500 hover:text-blue-400 rounded-md hover:bg-blue-400/10 transition-colors">
                          <Edit3 className="w-4 h-4" />
                        </button>
                         <button onClick={() => onDelete(project.id)} className="p-1.5 text-slate-500 hover:text-red-400 rounded-md hover:bg-red-400/10 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      {status !== 'Finalizado' && (
                        <button 
                          onClick={() => {
                            const nextIndex = (PROJECT_STATUSES.indexOf(status) + 1) % PROJECT_STATUSES.length;
                            onStatusChange(project.id, PROJECT_STATUSES[nextIndex]);
                          }}
                          className="flex items-center gap-1 text-[10px] font-bold text-blue-500 hover:text-blue-400 uppercase tracking-widest transition-colors"
                        >
                          Avançar <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectListView;