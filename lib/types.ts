export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  enrolledCourses: string[];
  progress: CourseProgress[];
  createdAt: string;
}

export interface CourseProgress {
  moduleId: string;
  lessonId: string;
  completed: boolean;
  completedAt?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  order: number;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: string;
  order: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
