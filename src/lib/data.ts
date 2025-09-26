export type Goal = {
  id: string;
  text: string;
  completed: boolean;
  deadline: 'Daily' | 'Weekly';
};

export type Habit = {
  id:string;
  text: string;
  streak: number;
  completedToday: boolean;
};

export type Appointment = {
  id: string;
  time: string;
  title: string;
  description: string;
};

export const initialGoals: Goal[] = [
  { id: 'g1', text: 'Finish project proposal', completed: false, deadline: 'Weekly' },
  { id: 'g2', text: 'Go for a 30-minute run', completed: true, deadline: 'Daily' },
  { id: 'g3', text: 'Read 1 chapter of a book', completed: false, deadline: 'Daily' },
];

export const initialHabits: Habit[] = [
  { id: 'h1', text: 'Drink 8 glasses of water', streak: 14, completedToday: true },
  { id: 'h2', text: 'Meditate for 10 minutes', streak: 5, completedToday: false },
  { id: 'h3', text: '30 minutes of exercise', streak: 2, completedToday: true },
];

export const initialAppointments: Appointment[] = [
  { id: 'a1', time: 'Today, 10:00 AM', title: 'Dentist Appointment', description: 'Regular check-up.' },
  { id: 'a2', time: 'Today, 2:30 PM', title: 'Team Meeting', description: 'Project sync-up call.' },
  { id: 'a3', time: 'Tomorrow, 9:00 AM', title: 'Coffee with Sarah', description: 'Catch up at The Daily Grind.' },
];
