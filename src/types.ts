export type NoteType = 'standard' | 'featured' | 'visual' | 'snippet';

export interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  readTime?: string;
  type: NoteType;
  category?: string;
  imageUrl?: string;
  isStarred?: boolean;
  isDraft?: boolean;
}

export interface Folder {
  id: string;
  name: string;
  description: string;
  noteCount: number;
  icon: string;
  lastModified?: string;
}

export type ViewType = 'list' | 'editor' | 'folders' | 'favorites';
