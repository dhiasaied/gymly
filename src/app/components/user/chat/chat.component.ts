import { Component } from '@angular/core';

@Component({
  selector: 'app-user-chat',
  standalone: false,
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class UserChatComponent {
  message: string = '';

  sendMessage(): void {
    if (this.message.trim()) {
      // In a real app, you would send the message to a service
      console.log('Sending message:', this.message);
      this.message = '';
    }
  }
}

