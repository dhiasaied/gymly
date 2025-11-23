import { Component, OnInit } from '@angular/core';

interface ChatClient {
  id: number;
  firstName: string;
  lastName: string;
  lastMessage: string;
  unreadCount: number;
  isOnline: boolean;
  lastMessageTime: string;
}

@Component({
  selector: 'app-coach-chat',
  standalone: false,
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class CoachChatComponent implements OnInit {
  message: string = '';
  selectedClient: ChatClient | null = null;
  clients: ChatClient[] = [
    {
      id: 1,
      firstName: 'Dhia Eddine',
      lastName: 'Saied',
      lastMessage: 'Bonjour coach, j\'aimerais des conseils sur mon programme...',
      unreadCount: 2,
      isOnline: true,
      lastMessageTime: '09:05'
    },
    {
      id: 2,
      firstName: 'Sara',
      lastName: 'Benali',
      lastMessage: 'Merci pour les conseils d\'hier !',
      unreadCount: 0,
      isOnline: false,
      lastMessageTime: 'Hier'
    },
    {
      id: 3,
      firstName: 'Ahmed',
      lastName: 'Khadra',
      lastMessage: 'Quand pouvons-nous planifier la prochaine séance ?',
      unreadCount: 1,
      isOnline: true,
      lastMessageTime: '10:30'
    },
    {
      id: 4,
      firstName: 'Fatima',
      lastName: 'Alaoui',
      lastMessage: 'J\'ai terminé les exercices de la semaine',
      unreadCount: 0,
      isOnline: true,
      lastMessageTime: '11:15'
    },
    {
      id: 5,
      firstName: 'Youssef',
      lastName: 'Idrissi',
      lastMessage: 'Pouvez-vous m\'envoyer le programme ?',
      unreadCount: 3,
      isOnline: false,
      lastMessageTime: 'Hier'
    }
  ];

  ngOnInit(): void {
    if (this.clients.length > 0) {
      this.selectedClient = this.clients[0];
    }
  }

  selectClient(client: ChatClient): void {
    this.selectedClient = client;
    client.unreadCount = 0;
  }

  sendMessage(): void {
    if (this.message.trim()) {
      // In a real app, you would send the message to a service
      console.log('Sending message:', this.message);
      this.message = '';
    }
  }
}

