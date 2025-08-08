import React, { useState } from 'react';
import { User, Course } from '../types';
import { useTheme } from './ThemeProvider';
import { BookOpen, LogOut, Play, Trophy, Clock, Target, Zap, Star, TrendingUp, Award, Calendar, Code, Users, ChevronRight, Sparkles, Siren as Fire, CheckCircle } from 'lucide-react';

interface DashboardProps {
  user: User;
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  onEnrollCourse: (courseId: string) => void;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  user,
  courses,
  onSelectCourse,
  onEnrollCourse,
  onLogout
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'all' | 'enrolled' | 'completed'>('all');

  const enrolledCourses = courses.filter(course => user.enrolledCourses.includes(course.id));
  const completedCourses = courses.filter(course => {
    const progress = user.progress[course.id];
    return progress && progress.totalProgress === 100;
  });

  const getFilteredCourses = () => {
    switch (activeTab) {
      case 'enrolled': return enrolledCourses;
      case 'completed': return completedCourses;
      default: return courses;
    }
  };

  const isEnrolled = (courseId: string) => user.enrolledCourses.includes(courseId);

  const getCourseProgress = (courseId: string) => {
    return user.progress[courseId]?.totalProgress || 0;
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '¡Buenos días';
    if (hour < 18) return '¡Buenas tardes';
    return '¡Buenas noches';
  };

  const getDifficultyColor = (difficulty: string) => {
    // Todos los cursos son básicos para principiantes
    return 'bg-green-100 text-green-800 border-green-200';
  };

  const getDifficultyLabel = () => {
    // Todos los cursos son nivel básico
    return 'Básico - Desde Cero';
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      isDark 
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
    }`}>
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-pink-400/10 to-red-400/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-gradient-to-r from-green-400/10 to-blue-400/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Header */}
      <header className={`relative z-10 ${
        isDark ? 'bg-gray-800/80' : 'bg-white/80'
      } backdrop-blur-xl shadow-2xl border-b ${
        isDark ? 'border-gray-700/50' : 'border-gray-200/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-2xl ${
                isDark ? 'bg-blue-500/20 border border-blue-500/30' : 'bg-blue-500/10 border border-blue-500/20'
              } backdrop-blur-sm shadow-lg`}>
                <Code className="w-8 h-8 text-blue-500" />
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    CodexForge
                  </span>
                </h1>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  Tu plataforma de aprendizaje
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-3 rounded-xl transition-all duration-300 transform hover:scale-110 ${
                  isDark 
                    ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30' 
                    : 'bg-gray-800/20 text-gray-800 hover:bg-gray-800/30'
                } backdrop-blur-sm border ${
                  isDark ? 'border-yellow-500/30' : 'border-gray-800/30'
                }`}
              >
                <Sparkles className="w-5 h-5" />
              </button>

              {/* User Info */}
              <div className={`flex items-center space-x-3 px-4 py-2 rounded-xl ${
                isDark ? 'bg-gray-700/50' : 'bg-gray-100/50'
              } backdrop-blur-sm border ${
                isDark ? 'border-gray-600/50' : 'border-gray-200/50'
              }`}>
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <p className={`font-semibold text-sm ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {user.username}
                  </p>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={onLogout}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  isDark 
                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30' 
                    : 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                } backdrop-blur-sm`}
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline text-sm font-medium">Salir</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Section */}
        <div className={`${
          isDark ? 'bg-gray-800/60' : 'bg-white/60'
        } backdrop-blur-xl rounded-3xl shadow-2xl p-8 border ${
          isDark ? 'border-gray-700/50' : 'border-gray-200/50'
        }`}>
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
            <div className="text-center lg:text-left">
              <h2 className={`text-4xl font-bold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {getGreeting()}, {user.username}! 👋
              </h2>
              <p className={`text-xl mb-6 ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                🚀 Continúa tu viaje de aprendizaje. Todos nuestros cursos están diseñados para principiantes que quieren aprender desde cero.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                  isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-600'
                }`}>
                  <Fire className="w-4 h-4" />
                  <span className="text-sm font-medium">{user.studyStreak} días de racha</span>
                </div>
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                  isDark ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-600'
                }`}>
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">{user.totalStudyTime}h estudiadas</span>
                </div>
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                  isDark ? 'bg-purple-500/20 text-purple-400' : 'bg-purple-100 text-purple-600'
                }`}>
                  <Trophy className="w-4 h-4" />
                  <span className="text-sm font-medium">{user.achievements.length} logros</span>
                </div>
              </div>
            </div>
            
            <div className="flex-shrink-0">
              <div className="relative">
                <div className={`w-32 h-32 rounded-3xl ${
                  isDark ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20' : 'bg-gradient-to-br from-blue-100 to-purple-100'
                } flex items-center justify-center backdrop-blur-sm border ${
                  isDark ? 'border-blue-500/30' : 'border-blue-200'
                } shadow-2xl`}>
                  <Sparkles className="w-16 h-16 text-blue-500 animate-pulse" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg animate-bounce">
                  🔥
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Cursos Disponibles',
              value: courses.length,
              icon: <BookOpen className="w-8 h-8" />,
              color: 'from-blue-500 to-cyan-500',
              bgColor: isDark ? 'bg-blue-500/20' : 'bg-blue-100',
              textColor: 'text-blue-500'
            },
            {
              title: 'Cursos Inscritos',
              value: enrolledCourses.length,
              icon: <Play className="w-8 h-8" />,
              color: 'from-green-500 to-emerald-500',
              bgColor: isDark ? 'bg-green-500/20' : 'bg-green-100',
              textColor: 'text-green-500'
            },
            {
              title: 'Cursos Completados',
              value: completedCourses.length,
              icon: <CheckCircle className="w-8 h-8" />,
              color: 'from-purple-500 to-pink-500',
              bgColor: isDark ? 'bg-purple-500/20' : 'bg-purple-100',
              textColor: 'text-purple-500'
            },
            {
              title: 'Progreso Total',
              value: `${Math.round(enrolledCourses.reduce((acc, course) => acc + getCourseProgress(course.id), 0) / Math.max(enrolledCourses.length, 1))}%`,
              icon: <TrendingUp className="w-8 h-8" />,
              color: 'from-orange-500 to-red-500',
              bgColor: isDark ? 'bg-orange-500/20' : 'bg-orange-100',
              textColor: 'text-orange-500'
            }
          ].map((stat, index) => (
            <div
              key={index}
              className={`${
                isDark ? 'bg-gray-800/60' : 'bg-white/60'
              } backdrop-blur-xl rounded-2xl shadow-xl p-6 border ${
                isDark ? 'border-gray-700/50' : 'border-gray-200/50'
              } transform hover:scale-105 transition-all duration-300 hover:shadow-2xl`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <div className={stat.textColor}>
                    {stat.icon}
                  </div>
                </div>
                <div className={`text-3xl font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {stat.value}
                </div>
              </div>
              <h3 className={`text-sm font-medium ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {stat.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Course Filters */}
        <div className={`${
          isDark ? 'bg-gray-800/60' : 'bg-white/60'
        } backdrop-blur-xl rounded-2xl shadow-xl p-6 border ${
          isDark ? 'border-gray-700/50' : 'border-gray-200/50'
        }`}>
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <h2 className={`text-2xl font-bold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              🎯 Cursos para Principiantes
            </h2>
            
            <div className="flex space-x-2 bg-gray-100 dark:bg-gray-700 rounded-xl p-1">
              {[
                { id: 'all', label: 'Todos', count: courses.length },
                { id: 'enrolled', label: 'Inscritos', count: enrolledCourses.length },
                { id: 'completed', label: 'Completados', count: completedCourses.length }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? isDark
                        ? 'bg-gray-600 text-white shadow-lg'
                        : 'bg-white text-gray-900 shadow-lg'
                      : isDark
                        ? 'text-gray-300 hover:text-white hover:bg-gray-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    activeTab === tab.id
                      ? 'bg-blue-500 text-white'
                      : isDark ? 'bg-gray-600 text-gray-300' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {getFilteredCourses().map((course, index) => {
            const progress = getCourseProgress(course.id);
            const enrolled = isEnrolled(course.id);
            
            return (
              <div
                key={course.id}
                className={`group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-4 hover:rotate-1 ${
                  isDark 
                    ? 'bg-gray-800/80 hover:bg-gray-800 border border-gray-700/50' 
                    : 'bg-white/80 hover:bg-white border border-gray-200/50'
                } backdrop-blur-xl hover:border-blue-500/30`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Progress Bar */}
                {enrolled && progress > 0 && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}
                
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="text-5xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                        {course.icon}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor('beginner')}`}>
                        {getDifficultyLabel()}
                      </span>
                    </div>
                    {enrolled && (
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-sm font-medium text-green-500">Inscrito</span>
                      </div>
                    )}
                  </div>
                  
                  <h3 className={`text-2xl font-bold mb-3 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {course.name}
                  </h3>
                  
                  <p className={`text-sm mb-6 line-clamp-3 ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {course.description}
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center justify-between text-sm">
                      <span className={`flex items-center space-x-2 ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        <BookOpen className="w-5 h-5 text-blue-500" />
                        <span>{course.modules.length} módulos</span>
                      </span>
                      <span className={`flex items-center space-x-2 ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        <Clock className="w-5 h-5 text-green-500" />
                        <span>{course.estimatedDuration}</span>
                      </span>
                    </div>
                    
                    {enrolled && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Progreso</span>
                          <span className="font-medium">{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                    
                    <div className="flex flex-wrap gap-2">
                      {course.tools.slice(0, 3).map((tool, toolIndex) => (
                        <span
                          key={toolIndex}
                          className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-300 hover:scale-105 ${
                            isDark ? 'bg-gray-700/50 text-gray-300 border-gray-600' : 'bg-gray-100/50 text-gray-600 border-gray-300'
                          }`}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    {enrolled ? (
                      <button
                        onClick={() => onSelectCourse(course)}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center space-x-3 group relative overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <Play className="w-5 h-5 group-hover:animate-bounce relative z-10" />
                        <span className="relative z-10">Continuar Aprendiendo</span>
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
                      </button>
                    ) : (
                      <button
                        onClick={() => onEnrollCourse(course.id)}
                        className="flex-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white font-bold py-4 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center space-x-3 group relative overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <Target className="w-5 h-5 group-hover:animate-bounce relative z-10" />
                        <span className="relative z-10">Comenzar desde Cero</span>
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {getFilteredCourses().length === 0 && (
          <div className={`text-center py-16 ${
            isDark ? 'bg-gray-800/60' : 'bg-white/60'
          } backdrop-blur-xl rounded-3xl shadow-2xl border ${
            isDark ? 'border-gray-700/50' : 'border-gray-200/50'
          }`}>
            <div className="text-6xl mb-6 opacity-50">📚</div>
            <h3 className={`text-2xl font-bold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              No hay cursos en esta categoría
            </h3>
            <p className={`text-lg mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              {activeTab === 'enrolled' && 'Inscríbete en algunos cursos para comenzar tu aprendizaje'}
              {activeTab === 'completed' && 'Completa algunos cursos para verlos aquí'}
              {activeTab === 'all' && 'Pronto habrá más cursos disponibles'}
            </p>
            {activeTab !== 'all' && (
              <button
                onClick={() => setActiveTab('all')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Ver Todos los Cursos
              </button>
            )}
          </div>
        )}

        {/* Recent Achievements */}
        {user.achievements.length > 0 && (
          <div className={`${
            isDark ? 'bg-gray-800/60' : 'bg-white/60'
          } backdrop-blur-xl rounded-3xl shadow-2xl p-8 border ${
            isDark ? 'border-gray-700/50' : 'border-gray-200/50'
          }`}>
            <h2 className={`text-2xl font-bold mb-6 flex items-center ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              <Trophy className="w-6 h-6 mr-2 text-yellow-500" />
              🏆 Logros Recientes
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {user.achievements.slice(0, 3).map((achievement, index) => (
                <div
                  key={achievement.id}
                  className={`p-4 rounded-xl border transition-all duration-300 transform hover:scale-105 ${
                    isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{achievement.icon}</span>
                    <div>
                      <h3 className={`font-semibold ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}>
                        {achievement.title}
                      </h3>
                      <p className={`text-sm ${
                        isDark ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;