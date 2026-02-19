
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Clock, CheckCircle, Pause, XCircle, PlusCircle, Layers } from 'lucide-react';
import { Project } from '../../types';
import { PROJECT_AREAS } from '../../constants';
import KpiCard from './KpiCard';

interface DashboardViewProps {
  projects: Project[];
  onNewProject: () => void;
  title?: string;
  subtitle?: string;
}

const DashboardView: React.FC<DashboardViewProps> = ({ 
  projects, 
  onNewProject, 
  title = "Painel de Indicadores Kaizen",
  subtitle = "Visão consolidada das melhorias por status e área de atuação."
}) => {
  const stats = useMemo(() => {
    const statusCounts: Record<string, number> = {
      'Em andamento': 0,
      'Finalizado': 0,
      'On hold': 0,
      'Cancelado': 0,
    };
    
    const areaCounts: Record<string, number> = {};
    PROJECT_AREAS.forEach(area => {
      areaCounts[area] = 0;
    });

    projects.forEach(p => {
      if (statusCounts[p.status] !== undefined) {
        statusCounts[p.status]++;
      }
      if (p.area && areaCounts[p.area] !== undefined) {
        areaCounts[p.area]++;
      }
    });

    return { statusCounts, areaCounts };
  }, [projects]);

  const statusChartData = [
    { name: 'Em andamento', value: stats.statusCounts['Em andamento'], color: '#0EA5E9' },
    { name: 'Finalizados', value: stats.statusCounts['Finalizado'], color: '#10B981' },
    { name: 'On hold', value: stats.statusCounts['On hold'], color: '#F59E0B' },
    { name: 'Cancelados', value: stats.statusCounts['Cancelado'], color: '#EF4444' },
  ].filter(d => d.value > 0);

  const areaChartData = useMemo(() => {
    return PROJECT_AREAS.map(area => ({
      name: area,
      quantidade: stats.areaCounts[area],
    })).filter(d => d.quantidade > 0);
  }, [stats.areaCounts]);

  return (
    <div className="space-y-8 animate-fadeIn text-slate-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          <p className="text-slate-400">{subtitle}</p>
        </div>
        <button 
          onClick={onNewProject}
          className="flex items-center justify-center gap-2 bg-[#1E40AF] hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg shadow-[0_0_15px_rgba(30,64,175,0.4)] transition-all active:scale-95"
        >
          <PlusCircle className="w-5 h-5" />
          <span className="font-semibold">Novo Projeto</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard 
          label="Em Andamento" 
          count={stats.statusCounts['Em andamento']} 
          icon={Clock} 
          colorClass="border-sky-500" 
          iconColorClass="bg-sky-500" 
        />
        <KpiCard 
          label="Finalizados" 
          count={stats.statusCounts['Finalizado']} 
          icon={CheckCircle} 
          colorClass="border-emerald-500" 
          iconColorClass="bg-emerald-500" 
        />
        <KpiCard 
          label="Em Espera" 
          count={stats.statusCounts['On hold']} 
          icon={Pause} 
          colorClass="border-amber-500" 
          iconColorClass="bg-amber-500" 
        />
        <KpiCard 
          label="Cancelados" 
          count={stats.statusCounts['Cancelado']} 
          icon={XCircle} 
          colorClass="border-red-500" 
          iconColorClass="bg-red-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution (Pie) */}
        <div className="bg-[#0f172a] p-6 rounded-xl shadow-lg border border-slate-800">
          <div className="flex items-center gap-2 mb-6 text-white">
            <CheckCircle className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold">Distribuição por Status</h3>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                >
                  {statusChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="bottom" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Area Distribution (Bar) or Info Panel for sub-dashboards */}
        <div className="bg-[#0f172a] p-6 rounded-xl shadow-lg border border-slate-800">
          <div className="flex items-center gap-2 mb-6 text-white">
            <Layers className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold">
              {areaChartData.length > 1 ? "Kaizens por Área" : "Resumo da Área"}
            </h3>
          </div>
          <div className="h-72 w-full">
            {areaChartData.length > 1 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={areaChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                    allowDecimals={false}
                  />
                  <Tooltip 
                    cursor={{ fill: '#1e293b' }}
                    contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)', color: '#fff' }}
                  />
                  <Bar 
                    dataKey="quantidade" 
                    fill="#3b82f6" 
                    radius={[4, 4, 0, 0]} 
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <div className="p-4 bg-blue-900/30 rounded-full text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                  <Layers className="w-12 h-12" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xl">{projects.length} Projetos Ativos</h4>
                  <p className="text-slate-400 text-sm">Foco total na melhoria contínua deste setor.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#1E40AF] to-[#0EA5E9] p-8 rounded-2xl shadow-[0_10px_30px_-10px_rgba(14,165,233,0.3)] text-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">Eficiência Operacional</h3>
            <p className="text-blue-100 max-w-md">Taxa de conclusão focada em atingir os objetivos estratégicos deste segmento.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-6xl font-black mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]">
              {projects.length > 0 ? Math.round((stats.statusCounts['Finalizado'] / projects.length) * 100) : 0}%
            </div>
            <div className="w-64 bg-black/20 rounded-full h-3 backdrop-blur-sm border border-white/10">
               <div 
                className="bg-white h-3 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(255,255,255,0.8)]" 
                style={{ width: `${projects.length > 0 ? (stats.statusCounts['Finalizado'] / projects.length) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
        <div className="absolute top-[-20%] right-[-10%] w-80 h-80 bg-white opacity-5 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default DashboardView;