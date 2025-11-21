export enum UserRole {
  DIRECTOR = 'director',
  USER = 'user',
  COACH = 'coach'
}

export interface User {
  id: string;
  cin: string;
  password?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: UserRole;
  createdAt: Date;
  subscriptionId?: string;
}

export interface EntryLog {
  id: string;
  userId: string;
  userCin: string;
  userName: string;
  entryDate: Date;
  exitDate?: Date;
  accessGranted: boolean;
}

