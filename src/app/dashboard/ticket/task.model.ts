export interface Task {
  id: number;
  title: string;
  request: string;
  status: 'open' | 'in-progress' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}