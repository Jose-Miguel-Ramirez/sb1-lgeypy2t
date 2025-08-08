import React, { useState } from 'react';
import { Module, Course, User } from '../types';
import { useTheme } from './ThemeProvider';
import { ArrowLeft, BookOpen, Target, Play, CheckCircle, Clock } from 'lucide-react';

interface ModuleViewerProps {
  module: Module;
  course: Course;
  user: User | null;
  onStartCoding: (module: Module) => void;
  onCompleteModule: (moduleId: string) => void;
  onBack: () => void;
}

const ModuleViewer: React.FC<ModuleViewerProps> = ({
  module,
  course,
  user,
  onStartCoding,
  onCompleteModule,
  onBack
}) => {
  const { isDark } = useTheme();
  const [currentSection, setCurrentSection] = useState<'overview' | 'content' | 'exercises'>('overview');
  const [completedObjectives, setCompletedObjectives] = useState<string[]>([]);

  const isModuleCompleted = user?.progress[course.id]?.completedModules.includes(module.id) || false;
  const isModuleUnlocked = !module.isLocked || module.order === 1 || 
    user?.progress[course.id]?.completedModules.includes(`${course.id}_module_${module.order - 1}`) || false;

  const toggleObjective = (objective: string) => {
    setCompletedObjectives(prev => 
      prev.includes(objective) 
        ? prev.filter(obj => obj !== objective)
        : [...prev, objective]
    );
  };

  const progressPercentage = Math.round((completedObjectives.length / module.learningObjectives.length) * 100);

  if (!isModuleUnlocked) {
    return (
      <div className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-gray-900 text-white' : 'bg-gray-50'
      }`}>
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
            <button
              onClick={onBack}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al Curso</span>
            </button>
          </div>
        </div>
        
        <div className="flex items-center justify-center min-h-[60vh] p-8">
          <div className={`text-center max-w-md mx-auto p-8 rounded-2xl shadow-xl ${
            isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          }`}>
            <div className="text-6xl mb-6 opacity-50">🔒</div>
            <h2 className={`text-2xl font-bold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Módulo Bloqueado
            </h2>
            <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Completa el módulo anterior para desbloquear este contenido.
            </p>
            <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {module.title}
              </h3>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {module.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900 text-white' : 'bg-gray-50'
    }`}>
      {/* Header */}
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg sticky top-0 z-40`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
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
              <span>Volver al Curso</span>
            </button>
            <div className="flex items-center">
              <span className="text-4xl mr-4">{course.icon}</span>
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h1 className={`text-xl sm:text-2xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {module.title}
                  </h1>
                  {isModuleCompleted && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      ✅ Completado
                    </span>
                  )}
                </div>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-sm`}>
                  {course.name} • {module.estimatedTime}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 mt-6 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            {[
              { id: 'overview', label: 'Resumen', icon: <Target className="w-4 h-4" /> },
              { id: 'content', label: 'Contenido', icon: <BookOpen className="w-4 h-4" /> },
              { id: 'exercises', label: 'Ejercicios', icon: <Play className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentSection(tab.id as any)}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-all duration-300 text-sm font-medium ${
                  currentSection === tab.id
                    ? isDark
                      ? 'bg-gray-600 text-white shadow-lg'
                      : 'bg-white text-gray-900 shadow-lg'
                    : isDark
                      ? 'text-gray-300 hover:text-white hover:bg-gray-600'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Overview Section */}
        {currentSection === 'overview' && (
          <div className="space-y-6">
            {/* Module Progress */}
            <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}>
              <h2 className={`text-xl font-semibold mb-4 flex items-center ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                <Target className="w-5 h-5 mr-2 text-blue-500" />
                Progreso del Módulo
              </h2>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Objetivos Completados</span>
                  <span>{completedObjectives.length}/{module.learningObjectives.length}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-500">{module.exercises.length}</div>
                  <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Ejercicios</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-500">{module.estimatedTime}</div>
                  <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Duración</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-500">{progressPercentage}%</div>
                  <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Completado</div>
                </div>
              </div>
            </div>

            {/* Learning Objectives */}
            <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}>
              <h2 className={`text-xl font-semibold mb-4 flex items-center ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                Objetivos de Aprendizaje
              </h2>
              
              <div className="space-y-3">
                {module.learningObjectives.map((objective, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-3 p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                      completedObjectives.includes(objective)
                        ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700'
                        : isDark
                          ? 'bg-gray-700 hover:bg-gray-600'
                          : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                    onClick={() => toggleObjective(objective)}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      completedObjectives.includes(objective)
                        ? 'bg-green-500 border-green-500 text-white'
                        : isDark
                          ? 'border-gray-500'
                          : 'border-gray-300'
                    }`}>
                      {completedObjectives.includes(objective) && (
                        <CheckCircle className="w-3 h-3" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`${
                        completedObjectives.includes(objective)
                          ? 'line-through text-green-600 dark:text-green-400'
                          : isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {objective}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Content Section */}
        {currentSection === 'content' && (
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}>
            <div 
              className="prose prose-lg max-w-none dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: module.content }}
            />
          </div>
        )}

        {/* Exercises Section */}
        {currentSection === 'exercises' && (
          <div className="space-y-6">
            {module.exercises.map((exercise, index) => (
              <div key={exercise.id} className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-lg font-semibold flex items-center ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    <Play className="w-5 h-5 mr-2 text-blue-500" />
                    {exercise.title}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    exercise.difficulty === 'easy' 
                      ? 'bg-green-100 text-green-800'
                      : exercise.difficulty === 'medium'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                  }`}>
                    {exercise.difficulty === 'easy' ? 'Fácil' : exercise.difficulty === 'medium' ? 'Medio' : 'Difícil'}
                  </span>
                </div>
                
                <p className={`mb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {exercise.description}
                </p>
                
                <button
                  onClick={() => onStartCoding(module)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                >
                  <Play className="w-4 h-4" />
                  <span>Comenzar Ejercicio</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-6">
          <button
            onClick={() => onStartCoding(module)}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
          >
            <Play className="w-5 h-5" />
            <span>Ir al Editor de Código</span>
          </button>
          
          {!isModuleCompleted && progressPercentage >= 80 && (
            <button
              onClick={() => onCompleteModule(module.id)}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Completar Módulo</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModuleViewer;