export interface Equipment {
  id: string;
  name: string;
  type: string;
  status: 'available' | 'maintenance' | 'out_of_order';
  location: string;
  purchaseDate: Date;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  notes?: string;
}

