
export type ProjectType = 'Quick Kaizen' | 'Standard Kaizen' | 'Major Kaizen' | 'Advanced Kaizen';
export type ProjectStatus = 'Em andamento' | 'Finalizado' | 'On hold' | 'Cancelado';
export type ProjectArea = 'Biológico' | 'NTS' | 'Foliar' | 'Almoxarifado' | 'Outros';

export type ActiveView = 'dashboard' | 'projects' | string; // string para suportar "area-NomeDaArea"

export interface Attachment {
  id: string;
  name: string;
}

export interface ProjectAction {
  id: string;
  description: string;
  deadline: string;
  completed: boolean;
}

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  area: ProjectArea;
  budget: number;
  team: string;
  startDate: string;
  endDate?: string;
  status: ProjectStatus;
  pasDone: boolean;
  matrixF: boolean;
  attachments: Attachment[];
  actions: ProjectAction[];
}

export interface KPI {
  label: string;
  count: number;
  color: string;
  icon: string;
}