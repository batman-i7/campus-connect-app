export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  avatarUrl: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
}

export interface Faculty {
  id: string;
  name: string;
  department: string;
  available: boolean;
  avatarUrl: string;
}

export interface Classroom {
  id: string;
  name: string;
  status: 'Free' | 'Occupied';
}
