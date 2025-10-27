"use client";

import { useAuth } from '@/lib/AuthContext';
import { courseModules, getTotalLessons } from '@/lib/courseData';
import { useState } from 'react';
import { updateLessonProgress } from '@/lib/auth';

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const [selectedModule, setSelectedModule] = useState(courseModules[0]);
  const [selectedLesson, setSelectedLesson] = useState(courseModules[0].lessons[0]);

  if (!user) return null;

  const completedLessons = user.progress.filter(p => p.completed).length;
  const totalLessons = getTotalLessons();
  const progressPercentage = Math.round((completedLessons / totalLessons) * 100);

  const isLessonCompleted = (moduleId: string, lessonId: string) => {
    return user.progress.some(p => p.moduleId === moduleId && p.lessonId === lessonId && p.completed);
  };

  const toggleLessonCompletion = (moduleId: string, lessonId: string) => {
    const isCompleted = isLessonCompleted(moduleId, lessonId);
    updateLessonProgress(user.id, moduleId, lessonId, !isCompleted);
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <span className="text-2xl font-bold text-primary-700">ECU Master</span>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user.name}</span>
              <button
                onClick={logout}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Dashboard</h1>
          <p className="text-gray-600">Track your progress and continue learning</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 font-medium">Progress</h3>
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">{progressPercentage}%</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-primary-600 h-2 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 font-medium">Completed</h3>
              <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{completedLessons}/{totalLessons}</div>
            <p className="text-sm text-gray-600">Lessons completed</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 font-medium">Certificate</h3>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{progressPercentage === 100 ? 'Ready' : 'Locked'}</div>
            <p className="text-sm text-gray-600">
              {progressPercentage === 100 ? 'Download available' : 'Complete all lessons'}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Course Modules</h2>
            <div className="space-y-2">
              {courseModules.map((module) => {
                const moduleCompleted = module.lessons.every(lesson => 
                  isLessonCompleted(module.id, lesson.id)
                );
                return (
                  <button
                    key={module.id}
                    onClick={() => {
                      setSelectedModule(module);
                      setSelectedLesson(module.lessons[0]);
                    }}
                    className={`w-full text-left p-4 rounded-lg transition-all ${
                      selectedModule.id === module.id
                        ? 'bg-primary-50 border-2 border-primary-600'
                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{module.title}</h3>
                        <p className="text-sm text-gray-600">{module.lessons.length} lessons</p>
                      </div>
                      {moduleCompleted && (
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="aspect-video bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center mb-6">
                <div className="text-center text-white">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold">{selectedLesson.title}</p>
                  <p className="text-sm text-white/80">{selectedLesson.duration}</p>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedLesson.title}</h2>
              <p className="text-gray-600 mb-4">{selectedLesson.description}</p>
              <button
                onClick={() => toggleLessonCompletion(selectedModule.id, selectedLesson.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                  isLessonCompleted(selectedModule.id, selectedLesson.id)
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {isLessonCompleted(selectedModule.id, selectedLesson.id) ? 'Completed ✓' : 'Mark as Complete'}
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{selectedModule.title} - Lessons</h3>
              <div className="space-y-2">
                {selectedModule.lessons.map((lesson) => {
                  const completed = isLessonCompleted(selectedModule.id, lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setSelectedLesson(lesson)}
                      className={`w-full text-left p-4 rounded-lg transition-all flex items-center justify-between ${
                        selectedLesson.id === lesson.id
                          ? 'bg-primary-50 border-2 border-primary-600'
                          : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          completed ? 'bg-green-500' : 'bg-gray-300'
                        }`}>
                          {completed ? (
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          )}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{lesson.title}</h4>
                          <p className="text-sm text-gray-600">{lesson.duration}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
