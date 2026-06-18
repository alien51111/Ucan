export interface Course {
  id: string;
  title: string | { en: string; ar: string };
  category: string | { en: string; ar: string };
  instructor: {
    name: string | { en: string; ar: string };
    title: string | { en: string; ar: string };
    avatarUrl?: string;
  };
  description: string | { en: string; ar: string };
  thumbnailUrl: string;
  price: number; // 0 = free
  rating: number;
  enrolledCount: number;
  durationMinutes: number;
  skillTags: string[];
  curriculum: Module[];
}

export interface Module {
  id: string;
  title: string | { en: string; ar: string };
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string | { en: string; ar: string };
  type: 'video' | 'reading' | 'quiz';
  durationMinutes: number;
}

export interface EnrollmentProgress {
  courseId: string;
  enrolledDate: string;
  completedLessonIds: string[];
  completedDate?: string; // set when 100% of lessons are complete
}
