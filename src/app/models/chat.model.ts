export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface Chat {
  id: string;
  userId: string;
  userName: string;
  coachId: string;
  coachName: string;
  lastMessage?: ChatMessage;
  unreadCount: number;
  updatedAt: Date;
}

