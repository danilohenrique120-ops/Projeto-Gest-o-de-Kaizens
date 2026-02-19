
import React, { useState, useEffect } from 'react';
import { X, Save, FileText, Trash2, CheckCircle2, Circle, Plus, Calendar, ClipboardList, DollarSign, Layers } from 'lucide-react';
import { Project, ProjectType, ProjectStatus, ProjectArea, Attachment, ProjectAction } from '../../types';
import { PROJECT_TYPES, PROJECT_STATUSES, PROJECT_AREAS } from '../../constants';

interface ProjectFormProps {
  project?: Project;
  onSave: (project: Project) => void;
  onClose: () => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ project, onSave, onClose }) => {
  const [formData, setFormData] = useState<Omit<Project, 'id'>>({
    name: '',
    type: 'Quick Kaizen',
    area: 'Biológico',
    budget: 0,
    team: '',
    startDate: new Date().toISOString().split('T')[0],
    status: 'Em andamento',
    pasDone: false,
    matrixF: false,
    attachments: [],
    actions: [],
    endDate: ''
  });

  const [newAction, setNewAction] = useState({ description: '', deadline: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name,
        type: project.type,
        area: project.area || 'Biológico',
        budget: project.budget || 0,
        team: project.team,
        startDate: project.startDate,
        status: project.status,
        pasDone: project.pasDone,
        matrixF: project.matrixF,
        attachments: [...project.attachments],
        actions: project.actions ? [...project.actions] : [],
        endDate: project.endDate || ''
      });
    }
  }, [project]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório';
    if (!formData.team.trim()) newErrors.team = 'Time é obrigatório';
    if (formData.status === 'Finalizado' && !formData.endDate) {
      newErrors.endDate = 'Data de término é obrigatória para status Finalizado';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSave({
        ...formData,
        id: project?.id || Math.random().toString(36).substr(2, 9)
      });
    }
  };

  const handleAddAction = () => {
    if (!newAction.description.trim()) return;
    
    const action: ProjectAction = {
      id: Math.random().toString(36).substr(2, 9),
      description: newAction.description,
      deadline: newAction.deadline || new Date().toISOString().split('T')[0],
      completed: false
    };

    setFormData(prev => ({
      ...prev,
      actions: [...prev.actions, action]
    }));
    setNewAction({ description: '', deadline: '' });
  };

  const removeAction = (id: string) => {
    setFormData(prev => ({
      ...prev,
      actions: prev.actions.filter(a => a.id !== id)
    }));
  };

  const toggleActionStatus = (id: string) => {
    setFormData(prev => ({
      ...prev,
      actions: prev.actions.map(a => a.id === id ? { ...a, completed: !a.completed } : a)
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newAttachments: Attachment[] = Array.from(files).map((file: any) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: (file as File).name
      }));
      setFormData(prev => ({
        ...prev,
        attachments: [...prev.attachments, ...newAttachments]
      }));
    }
  };

  const removeAttachment = (id: string) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter(a => a.id !== id)
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#0f172a] w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-slate-800">
        <div className="bg-[#1E40AF] px-6 py-4 flex items-center justify-between text-white flex-shrink-0">
          <h2 className="text-xl font-bold">{project ? 'Editar Kaizen' : 'Novo Kaizen Biológico'}</h2>
          <button onClick={onClose} className="p-1 hover:bg-blue-700 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-8 text-slate-200">
          {/* Main Info */}
          <section className="space-y-4">
            <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wide flex items-center gap-2">
              <ClipboardList className="w-4 h-4" />
              Informações Gerais
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-400 mb-1">Nome do Projeto *</label>
                <input 
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg bg-[#1e293b] border focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder-slate-500 ${errors.name ? 'border-red-500' : 'border-slate-700'}`}
                  placeholder="Ex: Melhoria no fluxo de amostras"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-1 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" /> Área do Projeto
                </label>
                <select 
                  value={formData.area}
                  onChange={e => setFormData({ ...formData, area: e.target.value as ProjectArea })}
                  className="w-full px-4 py-2 rounded-lg bg-[#1e293b] border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-white"
                >
                  {PROJECT_AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-1 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-500" /> Orçamento (R$)
                </label>
                <input 
                  type="number"
                  value={formData.budget}
                  onChange={e => setFormData({ ...formData, budget: Number(e.target.value) })}
                  className="w-full px-4 py-2 rounded-lg bg-[#1e293b] border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-white"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-1">Tipo de Kaizen</label>
                <select 
                  value={formData.type}
                  onChange={e => setFormData({ ...formData, type: e.target.value as ProjectType })}
                  className="w-full px-4 py-2 rounded-lg bg-[#1e293b] border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-white"
                >
                  {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-1">Time Responsável *</label>
                <input 
                  type="text"
                  value={formData.team}
                  onChange={e => setFormData({ ...formData, team: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg bg-[#1e293b] border focus:ring-2 focus:ring-blue-500 outline-none text-white ${errors.team ? 'border-red-500' : 'border-slate-700'}`}
                  placeholder="Ex: Lab-Beta"
                />
                {errors.team && <p className="text-red-500 text-xs mt-1">{errors.team}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-1">Status</label>
                <select 
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value as ProjectStatus })}
                  className="w-full px-4 py-2 rounded-lg bg-[#1e293b] border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-white"
                >
                  {PROJECT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-1">Data de Início</label>
                <input 
                  type="date"
                  value={formData.startDate}
                  onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-[#1e293b] border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-white"
                />
              </div>

              {formData.status === 'Finalizado' && (
                <div className="animate-slideIn">
                  <label className="block text-sm font-semibold text-slate-400 mb-1">Data de Término *</label>
                  <input 
                    type="date"
                    value={formData.endDate}
                    onChange={e => setFormData({ ...formData, endDate: e.target.value })}
                    className={`w-full px-4 py-2 rounded-lg bg-[#1e293b] border focus:ring-2 focus:ring-blue-500 outline-none text-white ${errors.endDate ? 'border-red-500' : 'border-slate-700'}`}
                  />
                  {errors.endDate && <p className="text-red-500 text-xs mt-1">{errors.endDate}</p>}
                </div>
              )}
            </div>
          </section>

          {/* Plano de Ação */}
          <section className="space-y-4 pt-4 border-t border-slate-800">
            <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wide flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Plano de Ação & Prazos
            </h4>
            
            <div className="bg-[#1e293b]/50 p-4 rounded-xl space-y-3 border border-slate-800">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-7">
                  <input 
                    type="text" 
                    placeholder="Descrição da ação..."
                    value={newAction.description}
                    onChange={e => setNewAction({...newAction, description: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg bg-[#0f172a] border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-sm text-white"
                  />
                </div>
                <div className="md:col-span-3">
                  <input 
                    type="date" 
                    value={newAction.deadline}
                    onChange={e => setNewAction({...newAction, deadline: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg bg-[#0f172a] border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-sm text-white"
                  />
                </div>
                <div className="md:col-span-2">
                  <button
                    type="button"
                    onClick={handleAddAction}
                    className="w-full h-full flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-bold text-sm py-2 shadow-lg"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>

              {/* Action List */}
              <div className="space-y-2 mt-4">
                {formData.actions.map(action => (
                  <div key={action.id} className="flex items-center justify-between p-3 bg-[#0f172a] border border-slate-800 rounded-lg group animate-fadeIn hover:border-slate-600 transition-colors">
                    <div className="flex items-center gap-3 overflow-hidden flex-1">
                      <button 
                        type="button"
                        onClick={() => toggleActionStatus(action.id)}
                        className={`flex-shrink-0 transition-colors ${action.completed ? 'text-emerald-500' : 'text-slate-600'}`}
                      >
                        {action.completed ? <CheckCircle2 className="w-5 h-5 drop-shadow-[0_0_5px_rgba(16,185,129,0.4)]" /> : <Circle className="w-5 h-5" />}
                      </button>
                      <div className="flex flex-col overflow-hidden">
                        <span className={`text-sm font-medium truncate ${action.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                          {action.description}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Prazo: {action.deadline}</span>
                      </div>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => removeAction(action.id)}
                      className="ml-2 p-1 text-slate-600 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Compliance */}
          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wide">Compliance</h4>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, pasDone: !formData.pasDone })}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all text-xs font-bold uppercase tracking-wider ${formData.pasDone ? 'bg-sky-500/20 border-sky-500 text-sky-400' : 'bg-[#1e293b] border-slate-700 text-slate-500'}`}
              >
                {formData.pasDone ? <CheckCircle2 className="w-4 h-4 shadow-sky-500" /> : <Circle className="w-4 h-4" />}
                PAS OK
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, matrixF: !formData.matrixF })}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all text-xs font-bold uppercase tracking-wider ${formData.matrixF ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400' : 'bg-[#1e293b] border-slate-700 text-slate-500'}`}
              >
                {formData.matrixF ? <CheckCircle2 className="w-4 h-4 shadow-indigo-500" /> : <Circle className="w-4 h-4" />}
                Matriz F OK
              </button>
            </div>
          </section>

          {/* Attachments */}
          <section className="space-y-3 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wide">Anexos (PDF)</h4>
              <label className="cursor-pointer text-sm font-semibold text-blue-400 hover:text-blue-300 underline underline-offset-4">
                Carregar Arquivos
                <input type="file" multiple accept=".pdf" className="hidden" onChange={handleFileUpload} />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {formData.attachments.map(att => (
                <div key={att.id} className="flex items-center justify-between p-3 bg-[#1e293b]/30 border border-slate-800 rounded-lg group hover:border-slate-700 transition-colors">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <FileText className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-sm text-slate-300 truncate">{att.name}</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => removeAttachment(att.id)}
                    className="p-1 text-slate-500 hover:text-red-400 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </form>

        <div className="p-6 bg-[#020617] flex justify-end gap-3 border-t border-slate-800 flex-shrink-0">
          <button 
            type="button" 
            onClick={onClose}
            className="px-6 py-2 font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            onClick={handleSubmit}
            className="flex items-center gap-2 bg-[#1E40AF] hover:bg-blue-600 text-white px-8 py-2 rounded-lg shadow-[0_0_15px_rgba(30,64,175,0.4)] font-bold transition-all active:scale-95"
          >
            <Save className="w-5 h-5" />
            Salvar Projeto
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectForm;