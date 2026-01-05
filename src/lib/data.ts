import type { CampusEvent, Faculty, Classroom, User } from './types';

export const users: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'student@example.com',
    role: 'student',
    avatarUrl: 'https://i.pravatar.cc/150?u=student',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'admin@example.com',
    role: 'admin',
    avatarUrl: 'https://i.pravatar.cc/150?u=admin',
  },
];

export const events: CampusEvent[] = [
  {
    id: '1',
    title: 'Annual Tech Fest 2024',
    date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString(),
    location: 'Main Auditorium',
    description: 'A showcase of the latest technology and innovations from students and faculty.',
  },
  {
    id: '2',
    title: 'Guest Lecture on AI',
    date: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString(),
    location: 'Science Block, Hall A',
    description: 'A special guest lecture by Dr. Evelyn Reed on the future of Artificial Intelligence.',
  },
  {
    id: '3',
    title: 'Career Fair',
    date: new Date(new Date().setDate(new Date().getDate() + 21)).toISOString(),
    location: 'Campus Gymnasium',
    description: 'Meet recruiters from top companies in the tech industry. Bring your resumes!',
  },
  {
    id: '4',
    title: 'Music Night',
    date: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString(),
    location: 'Open Air Theatre',
    description: 'An evening of live music performances by student bands.',
  },
];

export const faculty: Faculty[] = [
  {
    id: '1',
    name: 'Prof. Alan Turing',
    department: 'Computer Science',
    available: true,
    avatarUrl: 'https://i.pravatar.cc/150?u=faculty1',
  },
  {
    id: '2',
    name: 'Dr. Marie Curie',
    department: 'Physics',
    available: false,
    avatarUrl: 'https://i.pravatar.cc/150?u=faculty2',
  },
  {
    id: '3',
    name: 'Prof. Ada Lovelace',
    department: 'Mathematics',
    available: true,
    avatarUrl: 'https://i.pravatar.cc/150?u=faculty3',
  },
  {
    id: '4',
    name: 'Dr. Isaac Newton',
    department: 'Engineering',
    available: true,
    avatarUrl: 'https://i.pravatar.cc/150?u=faculty4',
  },
    {
    id: '5',
    name: 'Prof. Rosalind Franklin',
    department: 'Biology',
    available: false,
    avatarUrl: 'https://i.pravatar.cc/150?u=faculty5',
  },
  {
    id: '6',
    name: 'Dr. Nikola Tesla',
    department: 'Electrical Engineering',
    available: true,
    avatarUrl: 'https://i.pravatar.cc/150?u=faculty6',
  },
];

export const classrooms: Classroom[] = [
  { id: '1', name: 'Classroom A101', status: 'Free' },
  { id: '2', name: 'Classroom B203', status: 'Occupied' },
  { id: '3', name: 'Lab C05', status: 'Free' },
  { id: '4', name: 'Seminar Hall D', status: 'Occupied' },
  { id: '5', name: 'Classroom A102', status: 'Free' },
  { id: '6', name: 'Classroom B204', status: 'Free' },
  { id: '7', name: 'Lab C06', status: 'Occupied' },
  { id: '8', name: 'Classroom E101', status: 'Free' },
];
