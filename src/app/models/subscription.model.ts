export enum SubscriptionType {
  MONTHLY = '1 mois',
  QUARTERLY = '3 mois',
  SEMI_ANNUAL = '6 mois',
  ANNUAL = '1 an'
}

export enum Discipline {
  ZUMBA = 'Zumba',
  AEROBIC = 'Aérobic',
  FITNESS = 'Fitness',
  OTHER = 'Autre'
}

export interface Subscription {
  id: string;
  subscriptionNumber: string;
  receipt: string;
  type: SubscriptionType;
  code: string;
  startDate: Date;
  endDate: Date;
  duration: number; // in months
  price: number;
  userId: string;
  discipline: Discipline;
  createdAt: Date;
  isActive: boolean;
}

