import { User, LoginCredentials, RegisterData } from './types';

const USERS_KEY = 'ecu_course_users';
const CURRENT_USER_KEY = 'ecu_course_current_user';

// Mock admin account
const ADMIN_EMAIL = 'admin@ecumaster.com';
const ADMIN_PASSWORD = 'admin123';

// Initialize with mock users
export const initializeMockData = () => {
  if (typeof window === 'undefined') return;
  
  const existingUsers = localStorage.getItem(USERS_KEY);
  if (!existingUsers) {
    const mockUsers: User[] = [
      {
        id: 'admin-1',
        email: ADMIN_EMAIL,
        name: 'Admin User',
        role: 'admin',
        enrolledCourses: [],
        progress: [],
        createdAt: new Date().toISOString(),
      },
      {
        id: 'user-1',
        email: 'demo@example.com',
        name: 'Demo User',
        role: 'user',
        enrolledCourses: ['ecu-master-course'],
        progress: [
          { moduleId: 'module-1', lessonId: 'lesson-1', completed: true, completedAt: new Date().toISOString() },
          { moduleId: 'module-1', lessonId: 'lesson-2', completed: true, completedAt: new Date().toISOString() },
        ],
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(mockUsers));
  }
};

// Get all users
export const getAllUsers = (): User[] => {
  if (typeof window === 'undefined') return [];
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

// Save users
const saveUsers = (users: User[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// Login
export const login = (credentials: LoginCredentials): { success: boolean; user?: User; error?: string } => {
  const users = getAllUsers();
  const user = users.find(u => u.email === credentials.email);

  if (!user) {
    return { success: false, error: 'Invalid email or password' };
  }

  // Simple password check (in production, use proper hashing)
  const isValidPassword = 
    (user.role === 'admin' && credentials.password === ADMIN_PASSWORD) ||
    (user.role === 'user' && credentials.password === 'password123');

  if (!isValidPassword) {
    return { success: false, error: 'Invalid email or password' };
  }

  if (typeof window !== 'undefined') {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  }

  return { success: true, user };
};

// Register
export const register = (data: RegisterData): { success: boolean; user?: User; error?: string } => {
  const users = getAllUsers();

  // Check if user already exists
  if (users.find(u => u.email === data.email)) {
    return { success: false, error: 'Email already registered' };
  }

  // Validate password match
  if (data.password !== data.confirmPassword) {
    return { success: false, error: 'Passwords do not match' };
  }

  // Create new user
  const newUser: User = {
    id: `user-${Date.now()}`,
    email: data.email,
    name: data.name,
    role: 'user',
    enrolledCourses: [],
    progress: [],
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);

  if (typeof window !== 'undefined') {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
  }

  return { success: true, user: newUser };
};

// Logout
export const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

// Get current user
export const getCurrentUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

// Update user
export const updateUser = (updatedUser: User): boolean => {
  const users = getAllUsers();
  const index = users.findIndex(u => u.id === updatedUser.id);
  
  if (index === -1) return false;
  
  users[index] = updatedUser;
  saveUsers(users);
  
  // Update current user if it's the same
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === updatedUser.id) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
    }
  }
  
  return true;
};

// Delete user
export const deleteUser = (userId: string): boolean => {
  const users = getAllUsers();
  const filteredUsers = users.filter(u => u.id !== userId);
  
  if (filteredUsers.length === users.length) return false;
  
  saveUsers(filteredUsers);
  return true;
};

// Enroll in course
export const enrollInCourse = (userId: string, courseId: string): boolean => {
  const users = getAllUsers();
  const user = users.find(u => u.id === userId);
  
  if (!user || user.enrolledCourses.includes(courseId)) return false;
  
  user.enrolledCourses.push(courseId);
  return updateUser(user);
};

// Update lesson progress
export const updateLessonProgress = (userId: string, moduleId: string, lessonId: string, completed: boolean): boolean => {
  const users = getAllUsers();
  const user = users.find(u => u.id === userId);
  
  if (!user) return false;
  
  const existingProgress = user.progress.find(p => p.moduleId === moduleId && p.lessonId === lessonId);
  
  if (existingProgress) {
    existingProgress.completed = completed;
    if (completed) {
      existingProgress.completedAt = new Date().toISOString();
    }
  } else {
    user.progress.push({
      moduleId,
      lessonId,
      completed,
      completedAt: completed ? new Date().toISOString() : undefined,
    });
  }
  
  return updateUser(user);
};
