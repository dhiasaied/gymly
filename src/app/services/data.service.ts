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
        price: 300, // Price in TND
        userId: '2',
        discipline: Discipline.FITNESS,
        createdAt: new Date(2024, 0, 1),
        isActive: true
      },
      {
        id: 'sub2',
        subscriptionNumber: 'SUB002',
        receipt: 'REC002',
        type: SubscriptionType.QUARTERLY,
        code: 'QUART001',
        startDate: new Date(2024, 0, 15),
        endDate: new Date(2024, 3, 15),
        duration: 3,
        price: 800,
        userId: '7',
        discipline: Discipline.ZUMBA,
        createdAt: new Date(2024, 0, 15),
        isActive: true
      },
      {
        id: 'sub3',
        subscriptionNumber: 'SUB003',
        receipt: 'REC003',
        type: SubscriptionType.SEMI_ANNUAL,
        code: 'SEMI001',
        startDate: new Date(2024, 1, 1),
        endDate: new Date(2024, 7, 1),
        duration: 6,
        price: 1500,
        userId: '8',
        discipline: Discipline.AEROBIC,
        createdAt: new Date(2024, 1, 1),
        isActive: true
      },
      {
        id: 'sub4',
        subscriptionNumber: 'SUB004',
        receipt: 'REC004',
        type: SubscriptionType.ANNUAL,
        code: 'ANNUAL001',
        startDate: new Date(2023, 11, 1),
        endDate: new Date(2024, 11, 1),
        duration: 12,
        price: 2800,
        userId: '9',
        discipline: Discipline.FITNESS,
        createdAt: new Date(2023, 11, 1),
        isActive: true
      },
      {
        id: 'sub5',
        subscriptionNumber: 'SUB005',
        receipt: 'REC005',
        type: SubscriptionType.MONTHLY,
        code: 'MONTH002',
        startDate: new Date(2024, 2, 1),
        endDate: new Date(2024, 3, 1),
        duration: 1,
        price: 300,
        userId: '10',
        discipline: Discipline.ZUMBA,
        createdAt: new Date(2024, 2, 1),
        isActive: true
      },
      {
        id: 'sub6',
        subscriptionNumber: 'SUB006',
        receipt: 'REC006',
        type: SubscriptionType.QUARTERLY,
        code: 'QUART002',
        startDate: new Date(2024, 1, 10),
        endDate: new Date(2024, 4, 10),
        duration: 3,
        price: 800,
        userId: '11',
        discipline: Discipline.FITNESS,
        createdAt: new Date(2024, 1, 10),
        isActive: true
      },
      {
        id: 'sub7',
        subscriptionNumber: 'SUB007',
        receipt: 'REC007',
        type: SubscriptionType.MONTHLY,
        code: 'MONTH003',
        startDate: new Date(2024, 0, 20),
        endDate: new Date(2024, 1, 20),
        duration: 1,
        price: 300,
        userId: '12',
        discipline: Discipline.AEROBIC,
        createdAt: new Date(2024, 0, 20),
        isActive: false
      },
      {
        id: 'sub8',
        subscriptionNumber: 'SUB008',
        receipt: 'REC008',
        type: SubscriptionType.ANNUAL,
        code: 'ANNUAL002',
        startDate: new Date(2024, 0, 5),
        endDate: new Date(2025, 0, 5),
        duration: 12,
        price: 2800,
        userId: '13',
        discipline: Discipline.FITNESS,
        createdAt: new Date(2024, 0, 5),
        isActive: true
      },
      {
        id: 'sub9',
        subscriptionNumber: 'SUB009',
        receipt: 'REC009',
        type: SubscriptionType.SEMI_ANNUAL,
        code: 'SEMI002',
        startDate: new Date(2024, 2, 15),
        endDate: new Date(2024, 8, 15),
        duration: 6,
        price: 1500,
        userId: '14',
        discipline: Discipline.ZUMBA,
        createdAt: new Date(2024, 2, 15),
        isActive: true
      },
      {
        id: 'sub10',
        subscriptionNumber: 'SUB010',
        receipt: 'REC010',
        type: SubscriptionType.MONTHLY,
        code: 'MONTH004',
        startDate: new Date(2024, 3, 1),
        endDate: new Date(2024, 4, 1),
        duration: 1,
        price: 300,
        userId: '15',
        discipline: Discipline.OTHER,
        createdAt: new Date(2024, 3, 1),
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
        userName: 'dhia eddine saied'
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
        userName: 'dhia eddine saied'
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
        userName: 'dhia eddine saied',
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
      },
      {
        id: 'eq3',
        name: 'Vélo elliptique',
        type: 'Cardio',
        status: 'maintenance',
        location: 'Zone Cardio',
        purchaseDate: new Date(2022, 5, 15),
        lastMaintenance: new Date(2024, 0, 5),
        nextMaintenance: new Date(2024, 6, 5)
      },
      {
        id: 'eq4',
        name: 'Presse à cuisses',
        type: 'Musculation',
        status: 'available',
        location: 'Zone Musculation',
        purchaseDate: new Date(2023, 2, 10)
      },
      {
        id: 'eq5',
        name: 'Tapis de Yoga',
        type: 'Accessoires',
        status: 'available',
        location: 'Salle de cours',
        purchaseDate: new Date(2023, 8, 20)
      },
      {
        id: 'eq6',
        name: 'Rameur',
        type: 'Cardio',
        status: 'available',
        location: 'Zone Cardio',
        purchaseDate: new Date(2023, 3, 12),
        lastMaintenance: new Date(2024, 1, 10),
        nextMaintenance: new Date(2024, 7, 10)
      },
      {
        id: 'eq7',
        name: 'Barre de traction',
        type: 'Musculation',
        status: 'available',
        location: 'Zone Musculation',
        purchaseDate: new Date(2023, 1, 5)
      },
      {
        id: 'eq8',
        name: 'Vélo stationnaire',
        type: 'Cardio',
        status: 'available',
        location: 'Zone Cardio',
        purchaseDate: new Date(2023, 4, 20),
        lastMaintenance: new Date(2024, 0, 15),
        nextMaintenance: new Date(2024, 6, 15)
      },
      {
        id: 'eq9',
        name: 'Banc de musculation',
        type: 'Musculation',
        status: 'available',
        location: 'Zone Musculation',
        purchaseDate: new Date(2023, 6, 8)
      },
      {
        id: 'eq10',
        name: 'Stepper',
        type: 'Cardio',
        status: 'maintenance',
        location: 'Zone Cardio',
        purchaseDate: new Date(2022, 8, 10),
        lastMaintenance: new Date(2024, 1, 20),
        nextMaintenance: new Date(2024, 7, 20)
      },
      {
        id: 'eq11',
        name: 'Kettlebell (5kg)',
        type: 'Musculation',
        status: 'available',
        location: 'Zone Musculation',
        purchaseDate: new Date(2023, 9, 15)
      },
      {
        id: 'eq12',
        name: 'Kettlebell (10kg)',
        type: 'Musculation',
        status: 'available',
        location: 'Zone Musculation',
        purchaseDate: new Date(2023, 9, 15)
      },
      {
        id: 'eq13',
        name: 'Machine à câbles',
        type: 'Musculation',
        status: 'available',
        location: 'Zone Musculation',
        purchaseDate: new Date(2023, 5, 25),
        lastMaintenance: new Date(2024, 0, 10),
        nextMaintenance: new Date(2024, 6, 10)
      },
      {
        id: 'eq14',
        name: 'Vélo spinning',
        type: 'Cardio',
        status: 'available',
        location: 'Salle de cours',
        purchaseDate: new Date(2023, 7, 30),
        lastMaintenance: new Date(2024, 1, 5),
        nextMaintenance: new Date(2024, 7, 5)
      },
      {
        id: 'eq15',
        name: 'Ballon de stabilité',
        type: 'Accessoires',
        status: 'available',
        location: 'Salle de cours',
        purchaseDate: new Date(2023, 10, 12)
      },
      {
        id: 'eq16',
        name: 'Barres parallèles',
        type: 'Musculation',
        status: 'out_of_order',
        location: 'Zone Musculation',
        purchaseDate: new Date(2022, 11, 5),
        notes: 'Nécessite réparation urgente'
      },
      {
        id: 'eq17',
        name: 'Machine à abdos',
        type: 'Musculation',
        status: 'available',
        location: 'Zone Musculation',
        purchaseDate: new Date(2023, 2, 18)
      },
      {
        id: 'eq18',
        name: 'Tapis roulant inclinable',
        type: 'Cardio',
        status: 'available',
        location: 'Zone Cardio',
        purchaseDate: new Date(2023, 11, 1),
        lastMaintenance: new Date(2024, 2, 1),
        nextMaintenance: new Date(2024, 8, 1)
      }
    ];
    this.equipmentSubject.next(mockEquipment);

    // Mock entry logs
    const mockEntryLogs: EntryLog[] = [
      {
        id: 'log1',
        userId: '2',
        userCin: '87654321',
        userName: 'dhia eddine saied',
        entryDate: new Date(2024, 0, 10, 8, 30),
        exitDate: new Date(2024, 0, 10, 10, 0),
        accessGranted: true
      },
      {
        id: 'log2',
        userId: '7',
        userCin: '12345678',
        userName: 'Sara Benali',
        entryDate: new Date(2024, 0, 15, 9, 15),
        exitDate: new Date(2024, 0, 15, 11, 30),
        accessGranted: true
      },
      {
        id: 'log3',
        userId: '8',
        userCin: '23456789',
        userName: 'Ahmed Khadra',
        entryDate: new Date(2024, 0, 16, 7, 45),
        exitDate: new Date(2024, 0, 16, 9, 20),
        accessGranted: true
      },
      {
        id: 'log4',
        userId: '9',
        userCin: '34567890',
        userName: 'Fatima Alaoui',
        entryDate: new Date(2024, 0, 17, 14, 0),
        exitDate: new Date(2024, 0, 17, 16, 15),
        accessGranted: true
      },
      {
        id: 'log5',
        userId: '10',
        userCin: '45678901',
        userName: 'Youssef Idrissi',
        entryDate: new Date(2024, 0, 18, 18, 30),
        exitDate: new Date(2024, 0, 18, 20, 0),
        accessGranted: true
      },
      {
        id: 'log6',
        userId: '11',
        userCin: '56789012',
        userName: 'Aicha Bensaid',
        entryDate: new Date(2024, 0, 19, 10, 0),
        exitDate: new Date(2024, 0, 19, 12, 30),
        accessGranted: true
      },
      {
        id: 'log7',
        userId: '12',
        userCin: '67890123',
        userName: 'Mehdi Amrani',
        entryDate: new Date(2024, 0, 20, 16, 0),
        exitDate: new Date(2024, 0, 20, 17, 45),
        accessGranted: true
      },
      {
        id: 'log8',
        userId: '13',
        userCin: '78901234',
        userName: 'Nadia Tazi',
        entryDate: new Date(2024, 0, 21, 8, 0),
        exitDate: new Date(2024, 0, 21, 10, 30),
        accessGranted: true
      },
      {
        id: 'log9',
        userId: '14',
        userCin: '89012345',
        userName: 'Karim El Fassi',
        entryDate: new Date(2024, 0, 22, 19, 0),
        exitDate: new Date(2024, 0, 22, 21, 0),
        accessGranted: true
      },
      {
        id: 'log10',
        userId: '15',
        userCin: '90123456',
        userName: 'Laila Cherkaoui',
        entryDate: new Date(2024, 0, 23, 11, 30),
        exitDate: new Date(2024, 0, 23, 13, 45),
        accessGranted: true
      },
      {
        id: 'log11',
        userId: '16',
        userCin: '01234567',
        userName: 'Hassan Bennis',
        entryDate: new Date(2024, 0, 24, 15, 0),
        exitDate: new Date(2024, 0, 24, 17, 0),
        accessGranted: true
      },
      {
        id: 'log12',
        userId: '17',
        userCin: '11223344',
        userName: 'Zineb El Amrani',
        entryDate: new Date(2024, 0, 25, 9, 0),
        exitDate: new Date(2024, 0, 25, 11, 15),
        accessGranted: true
      },
      {
        id: 'log13',
        userId: '18',
        userCin: '22334455',
        userName: 'Omar Benjelloun',
        entryDate: new Date(2024, 0, 26, 17, 30),
        exitDate: new Date(2024, 0, 26, 19, 30),
        accessGranted: true
      },
      {
        id: 'log14',
        userId: '19',
        userCin: '33445566',
        userName: 'Salma Alami',
        entryDate: new Date(2024, 0, 27, 8, 30),
        exitDate: new Date(2024, 0, 27, 10, 45),
        accessGranted: true
      },
      {
        id: 'log15',
        userId: '20',
        userCin: '44556677',
        userName: 'Rachid Benslimane',
        entryDate: new Date(2024, 0, 28, 14, 0),
        exitDate: new Date(2024, 0, 28, 16, 30),
        accessGranted: true
      },
      {
        id: 'log16',
        userId: '21',
        userCin: '55667788',
        userName: 'Amal Tazi',
        entryDate: new Date(2024, 0, 29, 10, 0),
        exitDate: undefined,
        accessGranted: true
      },
      {
        id: 'log17',
        userId: '22',
        userCin: '66778899',
        userName: 'Bilal El Fassi',
        entryDate: new Date(2024, 0, 30, 18, 0),
        exitDate: undefined,
        accessGranted: true
      },
      {
        id: 'log18',
        userId: '23',
        userCin: '77889900',
        userName: 'Imane Benali',
        entryDate: new Date(2024, 0, 31, 7, 0),
        exitDate: new Date(2024, 0, 31, 9, 0),
        accessGranted: false
      },
      {
        id: 'log19',
        userId: '24',
        userCin: '88990011',
        userName: 'Tarik Alaoui',
        entryDate: new Date(2024, 1, 1, 16, 0),
        exitDate: new Date(2024, 1, 1, 18, 15),
        accessGranted: true
      },
      {
        id: 'log20',
        userId: '25',
        userCin: '99001122',
        userName: 'Nour El Idrissi',
        entryDate: new Date(2024, 1, 2, 11, 0),
        exitDate: new Date(2024, 1, 2, 13, 0),
        accessGranted: true
      }
    ];
    this.entryLogsSubject.next(mockEntryLogs);

    // Mock programs
    const mockPrograms: Program[] = [
      {
        id: 'prog1',
        coachId: '3',
        userId: '2',
        name: 'Programme Musculation Débutant',
        description: 'Programme complet de 12 semaines pour débuter en musculation. Focus sur les exercices de base et la progression progressive.',
        startDate: new Date(2024, 0, 1),
        endDate: new Date(2024, 2, 25),
        createdAt: new Date(2023, 11, 20),
        exercises: [
          {
            id: 'ex1',
            name: 'Développé couché',
            sets: 4,
            reps: 8,
            weight: 60,
            notes: 'Échauffement progressif'
          },
          {
            id: 'ex2',
            name: 'Squats',
            sets: 4,
            reps: 10,
            weight: 80,
            notes: 'Forme correcte importante'
          },
          {
            id: 'ex3',
            name: 'Tractions',
            sets: 3,
            reps: 8,
            notes: 'Aide si nécessaire'
          },
          {
            id: 'ex4',
            name: 'Développé militaire',
            sets: 3,
            reps: 10,
            weight: 40
          },
          {
            id: 'ex5',
            name: 'Rowing barre',
            sets: 4,
            reps: 10,
            weight: 50
          }
        ]
      },
      {
        id: 'prog2',
        coachId: '4',
        userId: '2',
        name: 'Programme Cardio Intensif',
        description: 'Programme de 8 semaines pour améliorer votre condition cardiovasculaire et perdre du poids efficacement.',
        startDate: new Date(2024, 1, 1),
        endDate: new Date(2024, 2, 28),
        createdAt: new Date(2024, 0, 25),
        exercises: [
          {
            id: 'ex6',
            name: 'Course à pied',
            sets: 1,
            reps: 1,
            duration: 30,
            notes: 'Intensité modérée'
          },
          {
            id: 'ex7',
            name: 'Vélo elliptique',
            sets: 1,
            reps: 1,
            duration: 20,
            notes: 'Résistance moyenne'
          },
          {
            id: 'ex8',
            name: 'Rameur',
            sets: 3,
            reps: 1,
            duration: 5,
            notes: 'Récupération 1 min entre séries'
          },
          {
            id: 'ex9',
            name: 'Saut à la corde',
            sets: 4,
            reps: 1,
            duration: 2,
            notes: 'Récupération 30 sec'
          }
        ]
      },
      {
        id: 'prog3',
        coachId: '3',
        userId: '2',
        name: 'Programme Force et Puissance',
        description: 'Programme avancé de 16 semaines pour développer la force maximale et la puissance explosive.',
        startDate: new Date(2024, 2, 1),
        endDate: new Date(2024, 5, 25),
        createdAt: new Date(2024, 1, 15),
        exercises: [
          {
            id: 'ex10',
            name: 'Squats lourds',
            sets: 5,
            reps: 5,
            weight: 120,
            notes: 'Échauffement complet requis'
          },
          {
            id: 'ex11',
            name: 'Développé couché',
            sets: 5,
            reps: 5,
            weight: 100,
            notes: 'Technique parfaite'
          },
          {
            id: 'ex12',
            name: 'Soulevé de terre',
            sets: 5,
            reps: 5,
            weight: 140,
            notes: 'Attention à la posture'
          },
          {
            id: 'ex13',
            name: 'Overhead Press',
            sets: 4,
            reps: 6,
            weight: 60
          },
          {
            id: 'ex14',
            name: 'Pompes lestées',
            sets: 4,
            reps: 8,
            weight: 20
          }
        ]
      }
    ];
    this.programsSubject.next(mockPrograms);

    // Mock progress data
    const mockProgress: Progress[] = [
      {
        id: 'prog1',
        userId: '2',
        date: new Date(2024, 0, 1),
        weight: 80,
        measurements: {
          chest: 100,
          waist: 90,
          hips: 95,
          arms: 32
        },
        notes: 'Première mesure de départ'
      },
      {
        id: 'prog2',
        userId: '2',
        date: new Date(2024, 0, 8),
        weight: 78.5,
        measurements: {
          chest: 99,
          waist: 88,
          hips: 94,
          arms: 31.5
        },
        notes: 'Bonne progression après une semaine'
      },
      {
        id: 'prog3',
        userId: '2',
        date: new Date(2024, 0, 15),
        weight: 77,
        measurements: {
          chest: 98,
          waist: 86,
          hips: 93,
          arms: 31
        },
        notes: 'Perte de poids régulière'
      },
      {
        id: 'prog4',
        userId: '2',
        date: new Date(2024, 0, 22),
        weight: 76,
        measurements: {
          chest: 97,
          waist: 85,
          hips: 92,
          arms: 30.5
        },
        notes: 'Continuation du programme'
      },
      {
        id: 'prog5',
        userId: '2',
        date: new Date(2024, 0, 29),
        weight: 75.5,
        measurements: {
          chest: 96,
          waist: 84,
          hips: 91,
          arms: 30
        },
        notes: 'Excellent mois de progression'
      },
      {
        id: 'prog6',
        userId: '2',
        date: new Date(2024, 1, 5),
        weight: 75,
        measurements: {
          chest: 95,
          waist: 83,
          hips: 90,
          arms: 29.5
        },
        notes: 'Objectif atteint pour ce mois'
      }
    ];
    this.progressSubject.next(mockProgress);

    // Add more future sessions for dashboard
    const futureSessions: Session[] = [
      {
        id: 'sess7',
        coachId: '3',
        coachName: 'Ahmed Benali',
        date: new Date(2024, 11, 25, 10, 0),
        startTime: '10:00',
        endTime: '11:00',
        type: 'private',
        discipline: 'Musculation',
        isBooked: true,
        userId: '2',
        userName: 'dhia eddine saied'
      },
      {
        id: 'sess8',
        coachId: '4',
        coachName: 'Fatima Alaoui',
        date: new Date(2024, 11, 26, 14, 0),
        startTime: '14:00',
        endTime: '15:00',
        type: 'group',
        discipline: 'Yoga',
        isBooked: true,
        userId: '2',
        userName: 'dhia eddine saied',
        capacity: 15,
        bookedCount: 8
      },
      {
        id: 'sess9',
        coachId: '5',
        coachName: 'Youssef Idrissi',
        date: new Date(2024, 11, 27, 18, 0),
        startTime: '18:00',
        endTime: '19:00',
        type: 'private',
        discipline: 'Cardio',
        isBooked: true,
        userId: '2',
        userName: 'dhia eddine saied'
      },
      {
        id: 'sess10',
        coachId: '3',
        coachName: 'Ahmed Benali',
        date: new Date(2024, 11, 28, 9, 0),
        startTime: '09:00',
        endTime: '10:00',
        type: 'group',
        discipline: 'Fitness',
        isBooked: true,
        userId: '2',
        userName: 'dhia eddine saied',
        capacity: 20,
        bookedCount: 12
      }
    ];
    // Add future sessions to existing sessions
    const allSessions = [...mockSessions, ...futureSessions];
    this.sessionsSubject.next(allSessions);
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
      const logs = this.entryLogsSubject.value;
      const todayCount = logs.filter(log => {
        const entryDate = new Date(log.entryDate);
        entryDate.setHours(0, 0, 0, 0);
        return entryDate.getTime() === today.getTime() && log.accessGranted;
      }).length;
      observer.next(todayCount || 35);
      observer.complete();
    });
  }

  getRevenueEvolution(): Observable<{ month: string, revenue: number }[]> {
    return new Observable(observer => {
      const mockData = [
        { month: 'Janvier', revenue: 15000 },
        { month: 'Février', revenue: 18000 },
        { month: 'Mars', revenue: 22000 },
        { month: 'Avril', revenue: 20000 },
        { month: 'Mai', revenue: 25000 },
        { month: 'Juin', revenue: 28000 },
      ];
      observer.next(mockData);
      observer.complete();
    });
  }

  getRevenueByType(): Observable<{ type: string; revenue: number }[]> {
    return new Observable(observer => {
      const mockData = [
        { type: 'Mensuel', revenue: 12500 },
        { type: 'Trimestriel', revenue: 8500 },
        { type: 'Annuel', revenue: 15000 },
      ];
      observer.next(mockData);
      observer.complete();
    });
  }

  getDailyActivity(): Observable<{ day: string, entries: number }[]> {
    return new Observable(observer => {
      const mockData = [
        { day: 'Lundi', entries: 120 },
        { day: 'Mardi', entries: 150 },
        { day: 'Mercredi', entries: 180 },
        { day: 'Jeudi', entries: 160 },
        { day: 'Vendredi', entries: 200 },
        { day: 'Samedi', entries: 250 },
        { day: 'Dimanche', entries: 100 },
      ];
      observer.next(mockData);
      observer.complete();
    });
  }

  getActivityByDiscipline(): Observable<{ discipline: string, hours: number }[]> {
    return new Observable(observer => {
      const mockData = [
        { discipline: 'Fitness', hours: 300 },
        { discipline: 'Musculation', hours: 500 },
        { discipline: 'Yoga', hours: 150 },
        { discipline: 'Zumba', hours: 200 },
        { discipline: 'Pilates', hours: 100 },
      ];
      observer.next(mockData);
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

