
export enum UserRole {
  ADMIN = 'admin',
  CLIENT = 'client',
  GUEST = 'guest'
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  AI_CHAT = 'ai_chat',
  TASKS = 'tasks',
  SETTINGS = 'settings'
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
  fullName: string;
}

export interface Document {
  id: string;
  name: string;
  uploadDate: string;
  url: string;
}

export interface Message {
  id?: string;
  from?: string;
  to?: string;
  text: string;
  timestamp: Date;
  isRead?: boolean;
  role?: 'user' | 'model';
  contactInfo?: string; 
  replyText?: string;
  replyTimestamp?: Date;
  senderName?: string;
}

export interface AppNotification {
  id: string;
  type: 'guest_inquiry' | 'client_message' | 'appointment_request' | 'broadcast' | 'new_document' | 'trial_update' | 'appointment_confirmed' | 'lawyer_reply' | 'private_notice' | 'office_info' | 'appointment_rejected' | 'appointment_rescheduled';
  title: string;
  description: string;
  timestamp: Date;
  isRead: boolean;
  senderName?: string;
  targetClientId?: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}

export interface Appointment {
  id: string;
  clientId?: string;
  clientName: string;
  date: number;
  monthOffset: number;
  time: string;
  status: 'trial' | 'confirmed' | 'pending';
  type: 'trial' | 'meeting';
  judge?: string;
  courtroom?: string;
  remarks?: string;
}
