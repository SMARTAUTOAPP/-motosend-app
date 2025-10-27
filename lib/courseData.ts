import { Module } from './types';

export const courseModules: Module[] = [
  {
    id: 'module-1',
    title: 'ECU Fundamentals',
    description: 'Introduction to Engine Control Units and their role in modern vehicles',
    order: 1,
    lessons: [
      {
        id: 'lesson-1',
        title: 'What is an ECU?',
        description: 'Understanding the basics of Engine Control Units',
        videoUrl: 'https://example.com/video1',
        duration: '15:30',
        order: 1,
      },
      {
        id: 'lesson-2',
        title: 'ECU Components',
        description: 'Internal components and architecture',
        videoUrl: 'https://example.com/video2',
        duration: '22:45',
        order: 2,
      },
      {
        id: 'lesson-3',
        title: 'ECU Communication Protocols',
        description: 'CAN, LIN, and other communication standards',
        videoUrl: 'https://example.com/video3',
        duration: '18:20',
        order: 3,
      },
    ],
  },
  {
    id: 'module-2',
    title: 'Diagnostic Tools & Equipment',
    description: 'Essential tools for ECU diagnostics and repair',
    order: 2,
    lessons: [
      {
        id: 'lesson-4',
        title: 'OBD-II Scanners',
        description: 'Using diagnostic scanners effectively',
        videoUrl: 'https://example.com/video4',
        duration: '25:10',
        order: 1,
      },
      {
        id: 'lesson-5',
        title: 'Oscilloscopes and Multimeters',
        description: 'Advanced diagnostic equipment',
        videoUrl: 'https://example.com/video5',
        duration: '30:15',
        order: 2,
      },
    ],
  },
  {
    id: 'module-3',
    title: 'ECU Programming',
    description: 'Learn to read, write, and modify ECU software',
    order: 3,
    lessons: [
      {
        id: 'lesson-6',
        title: 'Reading ECU Data',
        description: 'Extracting data from ECUs',
        videoUrl: 'https://example.com/video6',
        duration: '28:40',
        order: 1,
      },
      {
        id: 'lesson-7',
        title: 'Writing to ECU',
        description: 'Programming and flashing ECUs',
        videoUrl: 'https://example.com/video7',
        duration: '32:20',
        order: 2,
      },
    ],
  },
  {
    id: 'module-4',
    title: 'Troubleshooting & Repair',
    description: 'Common ECU problems and solutions',
    order: 4,
    lessons: [
      {
        id: 'lesson-8',
        title: 'Common ECU Failures',
        description: 'Identifying typical ECU issues',
        videoUrl: 'https://example.com/video8',
        duration: '20:30',
        order: 1,
      },
      {
        id: 'lesson-9',
        title: 'Repair Techniques',
        description: 'Hands-on ECU repair methods',
        videoUrl: 'https://example.com/video9',
        duration: '35:45',
        order: 2,
      },
    ],
  },
];

export const getTotalLessons = (): number => {
  return courseModules.reduce((total, module) => total + module.lessons.length, 0);
};

export const getTotalDuration = (): string => {
  let totalMinutes = 0;
  courseModules.forEach(module => {
    module.lessons.forEach(lesson => {
      const [minutes, seconds] = lesson.duration.split(':').map(Number);
      totalMinutes += minutes + (seconds / 60);
    });
  });
  const hours = Math.floor(totalMinutes / 60);
  const minutes = Math.round(totalMinutes % 60);
  return `${hours}h ${minutes}m`;
};
