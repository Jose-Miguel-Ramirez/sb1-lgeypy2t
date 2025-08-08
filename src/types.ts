export interface User {
  id: string;
  username: string;
  email: string;
  enrolledCourses: string[];
  progress: Record<string, CourseProgress>;
  completedModules: string[];
  studyStreak: number;
  totalStudyTime: number;
  achievements: Achievement[];
}

export interface CourseProgress {
  completedModules: string[];
  totalProgress: number;
  currentModule: string | null;
  moduleProgress: Record<string, ModuleProgress>;
}

export interface ModuleProgress {
  lessonsCompleted: number;
  totalLessons: number;
  exercisesCompleted: number;
  totalExercises: number;
  timeSpent: number;
  lastAccessed: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  icon: string;
  modules: Module[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration: string;
  prerequisites: string[];
  tools: string[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  content: string;
  exercises: Exercise[];
  starterCode?: string;
  order: number;
  estimatedTime: string;
  learningObjectives: string[];
  prerequisites: string[];
  isLocked: boolean;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  starterCode: string;
  solution: string;
  testCases: TestCase[];
  difficulty: 'easy' | 'medium' | 'hard';
  hints: string[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  description: string;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  type: 'theory' | 'practice' | 'quiz';
  duration: number;
  order: number;
}