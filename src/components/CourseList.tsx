import React from 'react';
import { Course, User } from '../types';
import { useTheme } from './ThemeProvider';
import { ArrowLeft, BookOpen, Clock, Play, Eye } from 'lucide-react';

interface CourseListProps {
  courses: Course[];
  user: User | null;
  onSelectCourse: (course: Course) => void;
  onEnrollCourse: (courseId: string) => void;
  onBack: () => void;
}

const CourseList: React.FC<CourseListProps> = ({
  courses,
  user,
  onSelectCourse,
  onEnrollCourse,
  onBack
}) => {
  const { isDark } = useTheme();

  const isEnrolled = (courseId: string) => {
    return user?.enrolledCourses.includes(courseId) || false;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'advanced': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'Principiante';
      case 'intermediate': return 'Intermedio';
      case 'advanced': return 'Avanzado';
      default: return 'Todos los niveles';
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900 text-white' : 'bg-gray-50'
    }`}>
      {/* Header */}
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al Dashboard</span>
            </button>
            <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Todos los Cursos
            </h1>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map(course => (
            <div
              key={course.id}
              className={`rounded-2xl shadow-xl overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02] ${
                isDark 
                  ? 'bg-gray-800 hover:bg-gray-700 border border-gray-700' 
                  : 'bg-white hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-4xl">{course.icon}</span>
                    <div>
                      <h3 className={`text-xl font-semibold ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}>
                        {course.name}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(course.difficulty)}`}>
                        {getDifficultyLabel(course.difficulty)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className={`text-sm mb-4 ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {course.description}
                </p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className={`flex items-center space-x-1 ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      <BookOpen className="w-4 h-4" />
                      <span>Módulos:</span>
                    </span>
                    <span className="font-medium">{course.modules.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className={`flex items-center space-x-1 ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      <Clock className="w-4 h-4" />
                      <span>Duración:</span>
                    </span>
                    <span className="font-medium">{course.estimatedDuration}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  {isEnrolled(course.id) ? (
                    <button
                      onClick={() => onSelectCourse(course)}
                      className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 font-semibold flex items-center justify-center space-x-2"
                    >
                      <Play className="w-4 h-4" />
                      <span>Continuar Aprendiendo</span>
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => onEnrollCourse(course.id)}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 font-semibold flex items-center justify-center space-x-2"
                      >
                        <Play className="w-4 h-4" />
                        <span>Inscribirse</span>
                      </button>
                      <button
                        onClick={() => onSelectCourse(course)}
                        className={`px-4 py-3 border rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center ${
                          isDark 
                            ? 'border-gray-600 hover:bg-gray-700 text-gray-300' 
                            : 'border-gray-300 hover:bg-gray-50 text-gray-600'
                        }`}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseList;