export interface Attachment {
  id: number;
  name: string;
  kind: 'image' | 'file';
  url: string;
  thumbUrl: string | null;
}

export interface Announcement {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  senderName: string;
  scopeLabel: string;
  sentAt: string;
  readAt: string | null;
  attachments: Attachment[];
}
