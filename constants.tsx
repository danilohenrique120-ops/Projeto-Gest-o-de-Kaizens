
import { Project } from './types';

export const PROJECT_TYPES = ['Quick Kaizen', 'Standard Kaizen', 'Major Kaizen', 'Advanced Kaizen'] as const;
export const PROJECT_STATUSES = ['Em andamento', 'Finalizado', 'On hold', 'Cancelado'] as const;
export const PROJECT_AREAS = ['Biológico', 'NTS', 'Foliar', 'Almoxarifado', 'Outros'] as const;

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Otimização de Extração Celular',
    type: 'Major Kaizen',
    area: 'Biológico',
    budget: 15000,
    team: 'P&D Lab A',
    startDate: '2024-01-15',
    status: 'Em andamento',
    pasDone: true,
    matrixF: false,
    attachments: [{ id: 'att1', name: 'projeto_v1.pdf' }],
    actions: []
  },
  {
    id: '2',
    name: 'Redução de Resíduos Orgânicos',
    type: 'Quick Kaizen',
    area: 'Almoxarifado',
    budget: 2500,
    team: 'Facilities',
    startDate: '2023-11-20',
    endDate: '2023-12-05',
    status: 'Finalizado',
    pasDone: true,
    matrixF: true,
    attachments: [],
    actions: []
  },
  {
    id: '3',
    name: 'Nova Automação de Pipetagem',
    type: 'Advanced Kaizen',
    area: 'Biológico',
    budget: 45000,
    team: 'Engenharia',
    startDate: '2024-02-01',
    status: 'On hold',
    pasDone: false,
    matrixF: false,
    attachments: [],
    actions: []
  },
  {
    id: '4',
    name: 'Treinamento Normas ISO',
    type: 'Standard Kaizen',
    area: 'Outros',
    budget: 1200,
    team: 'Qualidade',
    startDate: '2024-01-10',
    status: 'Em andamento',
    pasDone: true,
    matrixF: true,
    attachments: [],
    actions: []
  }
];