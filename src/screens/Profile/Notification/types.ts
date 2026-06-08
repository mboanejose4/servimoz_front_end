// types/notifications.ts
export type NotificationType = 'system' | 'promotion' | 'security' | 'update';

export type Notification = {
  id: number;
  type: NotificationType;
  title: string;
  description: string;
  time: string;
  read: boolean;
};

export type FilterOption = 'all' | 'unread' | 'system' | 'promotion' | 'update';