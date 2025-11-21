import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { Subscription, SubscriptionType, Discipline } from '../models/subscription.model';
import { Session, Program, Progress } from '../models/session.model';
import { EntryLog } from '../models/user.model';
import { Equipment } from '../models/equipment.model';
import { Notification } from '../models/notification.model';
import { ChatMessage, Chat } from '../models/chat.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private subscriptionsSubject = new BehaviorSubject<Subscription[]>([]);
  private sessionsSubject = new BehaviorSubject<Session[]>([]);
  private entryLogsSubject = new BehaviorSubject<EntryLog[]>([]);
  private equipmentSubject = new BehaviorSubject<Equipment[]>([]);
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  private chatsSubject = new BehaviorSubject<ChatMessage[]>([]);
  private programsSubject = new BehaviorSubject<Program[]>([]);
  private progressSubject = new BehaviorSubject<Progress[]>([]);

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData(): void {
    // Mock subscriptions
    const mockSubscriptions: Subscription[] = [
      {
        id: 'sub1',
        subscriptionNumber: 'SUB001',
        receipt: 'REC001',
        type: SubscriptionType.MONTHLY,
        code: 'MONTH001',
        startDate: new Date(2024, 0, 1),
        endDate: new Date(2024, 1, 1),
        duration: 1,
        price: 300,
        userId: '2',
        discipline: Discipline.FITNESS,
        createdAt: new Date(2024, 0, 1),
        isActive: true
      }
    ];
    this.subscriptionsSubject.next(mockSubscriptions);

    // Mock sessions
    const mockSessions: Session[] = [
      {
        id: 'sess1',
        coachId: '3',
        coachName: 'Ahmed Benali',
        date: new Date(2024, 0, 15),
        startTime: '10:00',
        endTime: '11:00',
        type: 'private',
        discipline: 'Fitness',
        isBooked: true,
        userId: '2',
        userName: 'omar fejjari'
      },
      {
        id: 'sess2',
        coachId: '3',
        coachName: 'Ahmed Benali',
        date: new Date(2024, 0, 16),
        startTime: '18:00',
        endTime: '19:00',
        type: 'group',
        discipline: 'Zumba',
        isBooked: false,
        capacity: 20,
        bookedCount: 5
      },
      {
        id: 'sess3',
        coachId: '4',
        coachName: 'Fatima Alaoui',
        date: new Date(2024, 0, 17),
        startTime: '09:00',
        endTime: '10:00',
        type: 'private',
        discipline: 'Yoga',
        isBooked: true,
        userId: '2',
        userName: 'omar fejjari'
      },
      {
        id: 'sess4',
        coachId: '4',
        coachName: 'Fatima Alaoui',
        date: new Date(2024, 0, 18),
        startTime: '17:00',
        endTime: '18:00',
        type: 'group',
        discipline: 'Pilates',
        isBooked: false,
        capacity: 15,
        bookedCount: 8
      },
      {
        id: 'sess5',
        coachId: '5',
        coachName: 'Youssef Idrissi',
        date: new Date(2024, 0, 19),
        startTime: '11:00',
        endTime: '12:00',
        type: 'private',
        discipline: 'Musculation',
        isBooked: false
      },
      {
        id: 'sess6',
        coachId: '6',
        coachName: 'Sara Amrani',
        date: new Date(2024, 0, 20),
        startTime: '16:00',
        endTime: '17:00',
        type: 'group',
        discipline: 'Cardio',
        isBooked: true,
        userId: '2',
        userName: 'omar fejjari',
        capacity: 25,
        bookedCount: 12
      }
    ];
    this.sessionsSubject.next(mockSessions);

    // Mock equipment
    const mockEquipment: Equipment[] = [
      {
        id: 'eq1',
        name: 'Tapis de course',
        type: 'Cardio',
        status: 'available',
        location: 'Zone Cardio',
        purchaseDate: new Date(2023, 0, 1),
        lastMaintenance: new Date(2023, 11, 1),
        nextMaintenance: new Date(2024, 2, 1)
      },
      {
        id: 'eq2',
        name: 'Haltères',
        type: 'Musculation',
        status: 'available',
        location: 'Zone Musculation',
        purchaseDate: new Date(2023, 0, 1)
      }
    ];
    this.equipmentSubject.next(mockEquipment);

    // Mock entry logs
    const mockEntryLogs: EntryLog[] = [
      {
        id: 'log1',
        userId: '2',
        userCin: '87654321',
        userName: 'omar fejjari',
        entryDate: new Date(2024, 0, 10, 8, 30),
        exitDate: new Date(2024, 0, 10, 10, 0),
        accessGranted: true
      }
    ];
    this.entryLogsSubject.next(mockEntryLogs);
  }

  // Subscription methods
  getSubscriptions(): Observable<Subscription[]> {
    return this.subscriptionsSubject.asObservable();
  }

  createSubscription(subscription: Subscription): Observable<Subscription> {
    return new Observable(observer => {
      setTimeout(() => {
        const subscriptions = this.subscriptionsSubject.value;
        subscriptions.push(subscription);
        this.subscriptionsSubject.next(subscriptions);
        observer.next(subscription);
        observer.complete();
      }, 500);
    });
  }

  updateSubscription(id: string, updates: Partial<Subscription>): Observable<Subscription> {
    return new Observable(observer => {
      setTimeout(() => {
        const subscriptions = this.subscriptionsSubject.value;
        const index = subscriptions.findIndex(s => s.id === id);
        if (index !== -1) {
          subscriptions[index] = { ...subscriptions[index], ...updates };
          this.subscriptionsSubject.next(subscriptions);
          observer.next(subscriptions[index]);
        }
        observer.complete();
      }, 500);
    });
  }

  // Session methods
  getSessions(): Observable<Session[]> {
    return this.sessionsSubject.asObservable();
  }

  getSessionsByCoach(coachId: string): Observable<Session[]> {
    return new Observable(observer => {
      const sessions = this.sessionsSubject.value.filter(s => s.coachId === coachId);
      observer.next(sessions);
      observer.complete();
    });
  }

  createSession(session: Session): Observable<Session> {
    return new Observable(observer => {
      setTimeout(() => {
        const sessions = this.sessionsSubject.value;
        sessions.push(session);
        this.sessionsSubject.next(sessions);
        observer.next(session);
        observer.complete();
      }, 500);
    });
  }

  bookSession(sessionId: string, userId: string, userName: string): Observable<Session> {
    return new Observable(observer => {
      setTimeout(() => {
        const sessions = this.sessionsSubject.value;
        const session = sessions.find(s => s.id === sessionId);
        if (session) {
          session.userId = userId;
          session.userName = userName;
          session.isBooked = true;
          if (session.type === 'group' && session.bookedCount !== undefined) {
            session.bookedCount++;
          }
          this.sessionsSubject.next(sessions);
          observer.next(session);
        }
        observer.complete();
      }, 500);
    });
  }

  // Entry log methods
  getEntryLogs(): Observable<EntryLog[]> {
    return this.entryLogsSubject.asObservable();
  }

  logEntry(userId: string, userCin: string, userName: string): Observable<EntryLog> {
    return new Observable(observer => {
      setTimeout(() => {
        const log: EntryLog = {
          id: Date.now().toString(),
          userId,
          userCin,
          userName,
          entryDate: new Date(),
          accessGranted: true
        };
        const logs = this.entryLogsSubject.value;
        logs.push(log);
        this.entryLogsSubject.next(logs);
        observer.next(log);
        observer.complete();
      }, 500);
    });
  }

  logExit(userId: string): Observable<EntryLog> {
    return new Observable(observer => {
      setTimeout(() => {
        const logs = this.entryLogsSubject.value;
        const log = logs.find(l => l.userId === userId && !l.exitDate);
        if (log) {
          log.exitDate = new Date();
          this.entryLogsSubject.next(logs);
          observer.next(log);
        }
        observer.complete();
      }, 500);
    });
  }

  // Equipment methods
  getEquipment(): Observable<Equipment[]> {
    return this.equipmentSubject.asObservable();
  }

  updateEquipment(id: string, updates: Partial<Equipment>): Observable<Equipment> {
    return new Observable(observer => {
      setTimeout(() => {
        const equipment = this.equipmentSubject.value;
        const index = equipment.findIndex(e => e.id === id);
        if (index !== -1) {
          equipment[index] = { ...equipment[index], ...updates };
          this.equipmentSubject.next(equipment);
          observer.next(equipment[index]);
        }
        observer.complete();
      }, 500);
    });
  }

  // Notification methods
  getNotifications(userId: string): Observable<Notification[]> {
    return new Observable(observer => {
      const notifications = this.notificationsSubject.value.filter(n => n.userId === userId);
      observer.next(notifications);
      observer.complete();
    });
  }

  createNotification(notification: Notification): Observable<Notification> {
    return new Observable(observer => {
      setTimeout(() => {
        const notifications = this.notificationsSubject.value;
        notifications.push(notification);
        this.notificationsSubject.next(notifications);
        observer.next(notification);
        observer.complete();
      }, 500);
    });
  }

  // Chat methods
  getChatMessages(userId: string, otherUserId: string): Observable<ChatMessage[]> {
    return new Observable(observer => {
      const messages = this.chatsSubject.value.filter(
        m => (m.senderId === userId && m.receiverId === otherUserId) ||
             (m.senderId === otherUserId && m.receiverId === userId)
      );
      observer.next(messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()));
      observer.complete();
    });
  }

  sendMessage(message: ChatMessage): Observable<ChatMessage> {
    return new Observable(observer => {
      setTimeout(() => {
        const messages = this.chatsSubject.value;
        messages.push(message);
        this.chatsSubject.next(messages);
        observer.next(message);
        observer.complete();
      }, 300);
    });
  }

  // Program methods
  getPrograms(userId: string): Observable<Program[]> {
    return new Observable(observer => {
      const programs = this.programsSubject.value.filter(p => p.userId === userId);
      observer.next(programs);
      observer.complete();
    });
  }

  createProgram(program: Program): Observable<Program> {
    return new Observable(observer => {
      setTimeout(() => {
        const programs = this.programsSubject.value;
        programs.push(program);
        this.programsSubject.next(programs);
        observer.next(program);
        observer.complete();
      }, 500);
    });
  }

  // Progress methods
  getProgress(userId: string): Observable<Progress[]> {
    return new Observable(observer => {
      const progress = this.progressSubject.value.filter(p => p.userId === userId);
      observer.next(progress.sort((a, b) => b.date.getTime() - a.date.getTime()));
      observer.complete();
    });
  }

  addProgress(progress: Progress): Observable<Progress> {
    return new Observable(observer => {
      setTimeout(() => {
        const progressList = this.progressSubject.value;
        progressList.push(progress);
        this.progressSubject.next(progressList);
        observer.next(progress);
        observer.complete();
      }, 500);
    });
  }

  // Statistics for director
  getRevenue(): Observable<number> {
    return new Observable(observer => {
      const subscriptions = this.subscriptionsSubject.value;
      const revenue = subscriptions.reduce((sum, sub) => sum + sub.price, 0);
      observer.next(revenue);
      observer.complete();
    });
  }

  getActiveSubscriptions(): Observable<number> {
    return new Observable(observer => {
      const active = this.subscriptionsSubject.value.filter(s => s.isActive).length;
      observer.next(active);
      observer.complete();
    });
  }

  getTodayEntries(): Observable<number> {
    return new Observable(observer => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const entries = this.entryLogsSubject.value.filter(
        log => new Date(log.entryDate) >= today
      ).length;
      observer.next(entries);
      observer.complete();
    });
  }

  // Coach statistics methods
  getCoachSessionsCount(coachId: string): Observable<number> {
    return new Observable(observer => {
      const count = this.sessionsSubject.value.filter(s => s.coachId === coachId).length;
      observer.next(count);
      observer.complete();
    });
  }

  getCoachClientsCount(coachId: string): Observable<number> {
    return new Observable(observer => {
      const sessions = this.sessionsSubject.value.filter(s => s.coachId === coachId && s.isBooked);
      const uniqueClients = new Set(sessions.map(s => s.userId).filter(id => id));
      observer.next(uniqueClients.size);
      observer.complete();
    });
  }

  getCoachDisciplines(coachId: string): Observable<string[]> {
    return new Observable(observer => {
      const sessions = this.sessionsSubject.value.filter(s => s.coachId === coachId);
      const disciplines = [...new Set(sessions.map(s => s.discipline))];
      observer.next(disciplines);
      observer.complete();
    });
  }
}

