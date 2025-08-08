import React from 'react';
import { Course, User, Module } from '../types';
import { useTheme } from './ThemeProvider';
import { ArrowLeft, BookOpen, Clock, Target, CheckCircle, Lock, Play } from 'lucide-react';

interface CourseDashboardProps {
  course: Course;
  user: User | null;
  onSelectModule: (module: Module) => void;
  onBack: () => void;
}

const CourseDashboard: React.FC<CourseDashboardProps> = ({
  course,
  user,
  onSelectModule,
  onBack
}) => {
  const { isDark } = useTheme();

  const isModuleCompleted = (moduleId: string) => {
    if (!user) return false;
    const progress = user.progress[course.id];
    return progress?.completedModules.includes(moduleId) || false;
  };

  const isModuleUnlocked = (module: Module, index: number) => {
    if (index === 0) return true;
    if (!user) return false;
    
    const prevModule = course.modules[index - 1];
    return prevModule ? isModuleCompleted(prevModule.id) : false;
  };

  const getModuleStatus = (module: Module, index: number) => {
    if (isModuleCompleted(module.id)) return 'completed';
    if (isModuleUnlocked(module, index)) return 'available';
    return 'locked';
  };

  const completedModules = course.modules.filter((module, index) => isModuleCompleted(module.id)).length;
  const progressPercentage = Math.round((completedModules / course.modules.length) * 100);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900 text-white' : 'bg-gray-50'
    }`}>
      {/* Header */}
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg sticky top-0 z-40`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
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
            <div className="flex items-center">
              <span className="text-4xl mr-4">{course.icon}</span>
              <div>
                <h1 className={`text-2xl sm:text-3xl font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {course.name}
                </h1>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} mt-1`}>
                  {course.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Course Overview */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6 sm:p-8`}>
          <h2 className={`text-xl sm:text-2xl font-semibold mb-6 flex items-center ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            <Target className="w-6 h-6 mr-2 text-blue-500" />
            Progreso del Curso
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-500 mb-2">
                {completedModules}/{course.modules.length}
              </div>
              <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Módulos Completados
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-2">
                {progressPercentage}%
              </div>
              <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Progreso Total
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-500 mb-2">
                {course.estimatedDuration}
              </div>
              <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Duración Estimada
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">
                {course.modules.length - completedModules}
              </div>
              <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Módulos Restantes
              </div>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Progreso General</span>
              <span>{progressPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Course Roadmap */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6 sm:p-8`}>
          <h2 className={`text-xl sm:text-2xl font-semibold mb-6 flex items-center ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            <BookOpen className="w-6 h-6 mr-2 text-purple-500" />
            Roadmap del Curso
          </h2>
          
          <div className="space-y-6">
            {course.modules.map((module, index) => {
              const status = getModuleStatus(module, index);
              const isLocked = status === 'locked';
              const isCompleted = status === 'completed';
              
              return (
                <div
                  key={module.id}
                  className={`p-6 rounded-xl transition-all duration-300 cursor-pointer transform hover:scale-[1.02] ${
                    isLocked 
                      ? isDark ? 'bg-gray-700/50 opacity-60' : 'bg-gray-100 opacity-60'
                      : isDark 
                        ? 'bg-gray-700 hover:bg-gray-600 shadow-lg hover:shadow-xl' 
                        : 'bg-white hover:bg-gray-50 shadow-lg hover:shadow-xl border border-gray-200'
                  } ${isCompleted ? 'ring-2 ring-green-500 ring-opacity-50' : ''}`}
                  onClick={() => !isLocked && onSelectModule(module)}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${
                      isCompleted 
                        ? 'bg-green-500 text-white' 
                        : isLocked 
                          ? isDark ? 'bg-gray-600 text-gray-400' : 'bg-gray-300 text-gray-500'
                          : 'bg-blue-500 text-white'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : isLocked ? (
                        <Lock className="w-6 h-6" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className={`text-lg font-semibold ${
                          isLocked 
                            ? isDark ? 'text-gray-400' : 'text-gray-500' 
                            : isDark ? 'text-white' : 'text-gray-800'
                        }`}>
                          {module.title}
                        </h3>
                        <div className="flex items-center space-x-2">
                          {isCompleted && (
                            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                              ✅ Completado
                            </span>
                          )}
                          {isLocked && (
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              isDark ? 'bg-gray-600 text-gray-400' : 'bg-gray-200 text-gray-500'
                            }`}>
                              🔒 Bloqueado
                            </span>
                          )}
                          {!isLocked && !isCompleted && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                              📚 Disponible
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <p className={`text-sm mb-3 ${
                        isLocked 
                          ? isDark ? 'text-gray-500' : 'text-gray-400' 
                          : isDark ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {module.description}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs">
                        <span className={`flex items-center space-x-1 ${
                          isLocked 
                            ? isDark ? 'text-gray-500' : 'text-gray-400' 
                            : isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          <Clock className="w-3 h-3" />
                          <span>{module.estimatedTime}</span>
                        </span>
                        <span className={`flex items-center space-x-1 ${
                          isLocked 
                            ? isDark ? 'text-gray-500' : 'text-gray-400' 
                            : isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          <Play className="w-3 h-3" />
                          <span>{module.exercises.length} ejercicios</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Course Tools */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6 sm:p-8`}>
          <h2 className={`text-xl sm:text-2xl font-semibold mb-6 flex items-center ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            <Target className="w-6 h-6 mr-2 text-orange-500" />
            Herramientas del Curso
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {course.tools.map((tool, index) => (
              <div
                key={index}
                className={`text-center p-6 border rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  isDark ? 'border-gray-600 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="text-3xl mb-4">🛠️</div>
                <h3 className={`font-semibold text-lg mb-2 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {tool}
                </h3>
                <p className={`text-sm ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Herramienta esencial para el desarrollo
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDashboard;