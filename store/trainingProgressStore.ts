import { create } from 'zustand';
import { EnrollmentProgress, Course } from '../types/training';
import { mockCourses } from '../lib/mock-data/courses';

interface TrainingProgressState {
  enrollments: Record<string, EnrollmentProgress>;
  enrollInCourse: (courseId: string) => void;
  markLessonComplete: (courseId: string, lessonId: string) => void;
  getCourseProgress: (courseId: string) => { percent: number; completedCount: number; totalCount: number; completed: boolean };
}

export const useTrainingStore = create<TrainingProgressState>((set, get) => ({
  enrollments: {},
  
  enrollInCourse: (courseId: string) => {
    set((state) => {
      if (state.enrollments[courseId]) return state; // Already enrolled
      
      return {
        enrollments: {
          ...state.enrollments,
          [courseId]: {
            courseId,
            enrolledDate: new Date().toISOString(),
            completedLessonIds: [],
          }
        }
      };
    });
  },
  
  markLessonComplete: (courseId: string, lessonId: string) => {
    set((state) => {
      const enrollment = state.enrollments[courseId];
      if (!enrollment) return state; // Not enrolled
      
      if (enrollment.completedLessonIds.includes(lessonId)) return state; // Already completed
      
      const newCompletedLessonIds = [...enrollment.completedLessonIds, lessonId];
      
      // Check if course is now fully completed
      const course = mockCourses.find(c => c.id === courseId);
      let isFullyCompleted = false;
      if (course) {
        const totalLessons = course.curriculum.reduce((acc, mod) => acc + mod.lessons.length, 0);
        if (newCompletedLessonIds.length === totalLessons) {
          isFullyCompleted = true;
        }
      }
      
      return {
        enrollments: {
          ...state.enrollments,
          [courseId]: {
            ...enrollment,
            completedLessonIds: newCompletedLessonIds,
            completedDate: isFullyCompleted ? new Date().toISOString() : undefined
          }
        }
      };
    });
  },

  getCourseProgress: (courseId: string) => {
    const course = mockCourses.find(c => c.id === courseId);
    if (!course) return { percent: 0, completedCount: 0, totalCount: 0, completed: false };

    const totalCount = course.curriculum.reduce((acc, mod) => acc + mod.lessons.length, 0);
    if (totalCount === 0) return { percent: 0, completedCount: 0, totalCount: 0, completed: false };

    const enrollment = get().enrollments[courseId];
    if (!enrollment) return { percent: 0, completedCount: 0, totalCount, completed: false };

    const completedCount = enrollment.completedLessonIds.length;
    const percent = Math.round((completedCount / totalCount) * 100);

    return {
      percent,
      completedCount,
      totalCount,
      completed: !!enrollment.completedDate || percent === 100
    };
  }
}));
