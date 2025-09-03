export interface BillReminder {
  id: string;
  title: string;
  amount: number;
  dueDate: Date;
  frequency: 'once' | 'monthly' | 'weekly' | 'yearly';
  category: string;
  isActive: boolean;
  isPaid: boolean;
  reminderDays: number[]; // Days before due date to send reminders
  createdAt: Date;
  lastReminderSent?: Date;
}

export interface ReminderNotification {
  id: string;
  reminderId: string;
  title: string;
  message: string;
  type: 'bill' | 'budget' | 'goal';
  isRead: boolean;
  scheduledFor: Date;
  sentAt?: Date;
  createdAt: Date;
}

export interface ReminderStats {
  totalReminders: number;
  activeReminders: number;
  overdueReminders: number;
  upcomingReminders: number;
  totalAmount: number;
  overdueAmount: number;
}
