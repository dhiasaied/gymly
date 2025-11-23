import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  // Default users
  private defaultUsers: User[] = [
    {
      id: '1',
      cin: '12345678',
      password: 'admin123!',
      firstName: 'Directeur',
      lastName: 'Admin',
      email: 'director@gymly.com',
      phone: '+212600000000',
      role: UserRole.DIRECTOR,
      createdAt: new Date()
    },
    {
      id: '2',
      cin: '87654321',
      password: 'User123!',
      firstName: 'Dhia Eddine',
      lastName: 'Saied',
      email: 'user@gymly.com',
      phone: '+212600000001',
      role: UserRole.USER,
      createdAt: new Date(),
      subscriptionId: 'sub1'
    },
    {
      id: '3',
      cin: '12131415',
      password: 'Coach123!',
      firstName: 'Ahmed',
      lastName: 'Benali',
      email: 'ahmed.benali@gymly.com',
      phone: '+212600000002',
      role: UserRole.COACH,
      createdAt: new Date()
    },
    {
      id: '4',
      cin: '13141516',
      password: 'Coach123!',
      firstName: 'Fatima',
      lastName: 'Alaoui',
      email: 'fatima.alaoui@gymly.com',
      phone: '+212600000003',
      role: UserRole.COACH,
      createdAt: new Date()
    },
    {
      id: '5',
      cin: '14151617',
      password: 'Coach123!',
      firstName: 'Youssef',
      lastName: 'Idrissi',
      email: 'youssef.idrissi@gymly.com',
      phone: '+212600000004',
      role: UserRole.COACH,
      createdAt: new Date()
    },
    {
      id: '6',
      cin: '15161718',
      password: 'Coach123!',
      firstName: 'Sara',
      lastName: 'Amrani',
      email: 'sara.amrani@gymly.com',
      phone: '+212600000005',
      role: UserRole.COACH,
      createdAt: new Date()
    },
    {
      id: '7',
      cin: '16171819',
      password: 'Coach123!',
      firstName: 'Mehdi',
      lastName: 'Bennani',
      email: 'mehdi.bennani@gymly.com',
      phone: '+212600000006',
      role: UserRole.COACH,
      createdAt: new Date()
    },
    {
      id: '8',
      cin: '17181920',
      password: 'Coach123!',
      firstName: 'Aicha',
      lastName: 'Tazi',
      email: 'aicha.tazi@gymly.com',
      phone: '+212600000007',
      role: UserRole.COACH,
      createdAt: new Date()
    }
  ];

  constructor() {
    // Load user from localStorage on init (only in browser)
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedUser = localStorage.getItem('currentUser');
      if (savedUser) {
        this.currentUserSubject.next(JSON.parse(savedUser));
      }
    }
  }

  login(cin: string, password: string): Observable<User | null> {
    return new Observable(observer => {
      setTimeout(() => {
        const user = this.defaultUsers.find(u => u.cin === cin && u.password === password);
        if (user) {
          const { password: _, ...userCopy } = user; // Don't store password
          this.currentUserSubject.next(userCopy);
          if (typeof window !== 'undefined' && window.localStorage) {
            localStorage.setItem('currentUser', JSON.stringify(userCopy));
          }
          observer.next(userCopy);
        } else {
          observer.next(null);
        }
        observer.complete();
      }, 500);
    });
  }

  register(userData: Partial<User>): Observable<User> {
    return new Observable(observer => {
      setTimeout(() => {
        const newUser: User = {
          id: Date.now().toString(),
          cin: userData.cin!,
          password: userData.password!,
          firstName: userData.firstName!,
          lastName: userData.lastName!,
          email: userData.email!,
          phone: userData.phone!,
          role: UserRole.USER,
          createdAt: new Date()
        };
        this.defaultUsers.push(newUser);
        const { password: _, ...userCopy } = newUser;
        this.currentUserSubject.next(userCopy);
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem('currentUser', JSON.stringify(userCopy));
        }
        observer.next(userCopy);
        observer.complete();
      }, 500);
    });
  }

  forgotPassword(cin: string, email: string): Observable<boolean> {
    return new Observable(observer => {
      setTimeout(() => {
        const user = this.defaultUsers.find(u => u.cin === cin && u.email === email);
        observer.next(!!user);
        observer.complete();
      }, 500);
    });
  }

  resetPassword(cin: string, newPassword: string): Observable<boolean> {
    return new Observable(observer => {
      setTimeout(() => {
        const user = this.defaultUsers.find(u => u.cin === cin);
        if (user) {
          user.password = newPassword;
          observer.next(true);
        } else {
          observer.next(false);
        }
        observer.complete();
      }, 500);
    });
  }

  logout(): void {
    this.currentUserSubject.next(null);
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('currentUser');
    }
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }

  hasRole(role: UserRole): boolean {
    const user = this.currentUserSubject.value;
    return user?.role === role;
  }

  // Coach management methods
  getCoaches(): Observable<User[]> {
    return new Observable(observer => {
      setTimeout(() => {
        const coaches = this.defaultUsers.filter(u => u.role === UserRole.COACH);
        const coachesWithoutPassword = coaches.map(({ password, ...coach }) => coach);
        observer.next(coachesWithoutPassword);
        observer.complete();
      }, 300);
    });
  }

  createCoach(coachData: Partial<User>): Observable<User> {
    return new Observable(observer => {
      setTimeout(() => {
        const newCoach: User = {
          id: Date.now().toString(),
          cin: coachData.cin!,
          password: coachData.password!,
          firstName: coachData.firstName!,
          lastName: coachData.lastName!,
          email: coachData.email!,
          phone: coachData.phone!,
          role: UserRole.COACH,
          createdAt: new Date()
        };
        this.defaultUsers.push(newCoach);
        const { password: _, ...coachCopy } = newCoach;
        observer.next(coachCopy);
        observer.complete();
      }, 500);
    });
  }

  updateCoach(id: string, updates: Partial<User>): Observable<User> {
    return new Observable(observer => {
      setTimeout(() => {
        const coach = this.defaultUsers.find(u => u.id === id && u.role === UserRole.COACH);
        if (coach) {
          Object.assign(coach, updates);
          const { password: _, ...coachCopy } = coach;
          observer.next(coachCopy);
        }
        observer.complete();
      }, 500);
    });
  }

  deleteCoach(id: string): Observable<boolean> {
    return new Observable(observer => {
      setTimeout(() => {
        const index = this.defaultUsers.findIndex(u => u.id === id && u.role === UserRole.COACH);
        if (index !== -1) {
          this.defaultUsers.splice(index, 1);
          observer.next(true);
        } else {
          observer.next(false);
        }
        observer.complete();
      }, 500);
    });
  }
}

