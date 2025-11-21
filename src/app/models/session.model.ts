export interface Session {
  id: string;
  coachId: string;
  coachName: string;
  userId?: string;
  userName?: string;
  date: Date;
  startTime: string;
  endTime: string;
  type: 'private' | 'group';
  discipline: string;
  isBooked: boolean;
  capacity?: number;
  bookedCount?: number;
}

export interface Program {
  id: string;
  coachId: string;
  userId: string;
  name: string;
  description: string;
  exercises: Exercise[];
  startDate: Date;
  endDate: Date;
  createdAt: Date;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  notes?: string;
}

export interface Progress {
  id: string;
  userId: string;
  date: Date;
  weight?: number;
  measurements?: {
    chest?: number;
    waist?: number;
    hips?: number;
    arms?: number;
  };
  notes?: string;
}

