
export enum View {
  FORUM = 'forum',
  SHOWCASE = 'showcase',
  TUTORIALS = 'tutorials',
  EVENTS = 'events',
  PROFILE = 'profile'
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: string;
  reputation: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  dateEarned: string;
}

export interface Post {
  id: string;
  author: string;
  title: string;
  content: string;
  tags: string[];
  upvotes: number;
  comments: number;
  createdAt: string;
  hasAISuggestion?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  author: string;
  thumbnail: string;
  tags: string[];
  stars: number;
}

export interface Tutorial {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  category: string;
  thumbnail: string;
}

export interface Hackathon {
  id: string;
  title: string;
  date: string;
  prize: string;
  status: 'Upcoming' | 'Live' | 'Ended';
}

export interface AIResponse {
  message: string;
  action?: 'award_badge' | 'debug_code' | 'provide_info';
  badgeName?: string;
  debugResult?: string;
}
