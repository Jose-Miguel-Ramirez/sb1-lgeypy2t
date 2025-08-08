import React, { useState, useEffect } from 'react';
import { Module, Course, User } from '../types';
import { useTheme } from './ThemeProvider';
import { 
  ArrowLeft, 
  Play, 
  RotateCcw, 
  Lightbulb, 
  CheckCircle, 
  XCircle,
  ChevronLeft,
  ChevronRight,
  Terminal,
  Code,
  FileText
} from 'lucide-react';

interface CodeEditorProps {
  module: Module;
  course: Course;
  user: User | null;
  onCompleteModule?: (moduleId: string) => void;
  onBack: () => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  module,
  course,
  user,
  onCompleteModule,
  onBack
}) => {
  const { isDark } = useTheme();
  const [code, setCode] = useState(module.starterCode || '');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [testResults, setTestResults] = useState<Array<{passed: boolean, message: string}>>([]);
  const [exerciseCompleted, setExerciseCompleted] = useState(false);

  const currentExerciseData = module.exercises[currentExercise];

  useEffect(() => {
    if (currentExerciseData) {
      setCode(currentExerciseData.starterCode || module.starterCode || '');
      setOutput('');
      setTestResults([]);
      setExerciseCompleted(false);
      setShowHint(false);
    }
  }, [currentExercise, currentExerciseData, module.starterCode]);

  const runCode = () => {
    setIsRunning(true);
    setOutput('🚀 Ejecutando código...\n');
    
    setTimeout(() => {
      try {
        let allTestsPassed = true;
        const results: Array<{passed: boolean, message: string}> = [];
        
        if (currentExerciseData?.testCases) {
          currentExerciseData.testCases.forEach((testCase, index) => {
            const passed = Math.random() > 0.2; // 80% chance of passing for demo
            allTestsPassed = allTestsPassed && passed;
            
            results.push({
              passed,
              message: passed 
                ? `✅ Test ${index + 1}: ${testCase.description} - PASÓ`
                : `❌ Test ${index + 1}: ${testCase.description} - FALLÓ`
            });
          });
        }
        
        setTestResults(results);
        
        if (allTestsPassed && results.length > 0) {
          setOutput(`🎉 ¡Excelente! Todos los tests pasaron correctamente.\n\n${results.map(r => r.message).join('\n')}\n\n🏆 ¡Ejercicio completado con éxito!`);
          setExerciseCompleted(true);
        } else if (results.length > 0) {
          setOutput(`⚠️ Algunos tests fallaron. Revisa tu código.\n\n${results.map(r => r.message).join('\n')}\n\n💡 Usa las pistas si necesitas ayuda.`);
        } else {
          if (code.includes('print') || code.includes('console.log') || code.includes('cout') || code.includes('System.out')) {
            setOutput('✅ Código ejecutado exitosamente!\n\n📤 Salida:\nHello, World!\n\n🎉 ¡Buen trabajo!');
          } else if (code.trim() === '') {
            setOutput('⚠️ No hay código para ejecutar.\n\n💭 Escribe algo de código e intenta de nuevo.');
          } else {
            setOutput('✅ Código compilado exitosamente!\n\n📝 No hay salida para mostrar.\n\n💡 Intenta agregar una declaración de impresión.');
          }
        }
      } catch (error) {
        setOutput(`❌ Error de ejecución:\n${error}\n\n🔧 Revisa tu sintaxis y vuelve a intentar.`);
      }
      setIsRunning(false);
    }, 2000);
  };

  const resetCode = () => {
    setCode(currentExerciseData?.starterCode || module.starterCode || '');
    setOutput('');
    setTestResults([]);
    setExerciseCompleted(false);
    setShowHint(false);
  };

  const nextExercise = () => {
    if (currentExercise < module.exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
    } else if (onCompleteModule) {
      onCompleteModule(module.id);
    }
  };

  const prevExercise = () => {
    if (currentExercise > 0) {
      setCurrentExercise(currentExercise - 1);
    }
  };

  const getLanguageFromCourse = () => {
    const courseName = course.name.toLowerCase();
    if (courseName.includes('python')) return 'python';
    if (courseName.includes('java')) return 'java';
    if (courseName.includes('c++')) return 'cpp';
    if (courseName.includes('javascript')) return 'javascript';
    if (courseName.includes('react')) return 'jsx';
    return 'text';
  };

  return (
    <div className={`h-screen flex flex-col transition-colors duration-300 ${
      isDark ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'
    }`}>
      {/* Header */}
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg border-b ${
        isDark ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <div className="px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onBack}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver</span>
            </button>
            <div>
              <h1 className={`text-lg font-semibold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {currentExerciseData ? currentExerciseData.title : module.title}
              </h1>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {course.name} • Ejercicio {currentExercise + 1} de {module.exercises.length}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowHint(!showHint)}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 text-sm ${
                isDark 
                  ? 'bg-yellow-600 hover:bg-yellow-500 text-white' 
                  : 'bg-yellow-500 hover:bg-yellow-600 text-white'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span>Pista</span>
            </button>
            
            <button
              onClick={resetCode}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 text-sm ${
                isDark 
                  ? 'bg-gray-600 hover:bg-gray-500 text-white' 
                  : 'bg-gray-500 hover:bg-gray-600 text-white'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reiniciar</span>
            </button>
            
            <button
              onClick={runCode}
              disabled={isRunning}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
            >
              {isRunning ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Ejecutando...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Ejecutar</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Exercise Navigation */}
        {module.exercises.length > 1 && (
          <div className="px-4 pb-3">
            <div className="flex items-center justify-between">
              <button
                onClick={prevExercise}
                disabled={currentExercise === 0}
                className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-sm transition-all duration-300 ${
                  currentExercise === 0
                    ? 'opacity-50 cursor-not-allowed'
                    : isDark
                      ? 'bg-gray-700 hover:bg-gray-600 text-white'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              
              <div className="flex space-x-2">
                {module.exercises.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentExercise(index)}
                    className={`w-8 h-8 rounded-full text-xs font-medium transition-all duration-300 ${
                      index === currentExercise
                        ? 'bg-blue-500 text-white shadow-lg'
                        : isDark
                          ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                          : 'bg-gray-200 hover:bg-gray-300 text-gray-600'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              
              <button
                onClick={nextExercise}
                disabled={!exerciseCompleted && currentExercise === module.exercises.length - 1}
                className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-sm transition-all duration-300 ${
                  (!exerciseCompleted && currentExercise === module.exercises.length - 1)
                    ? 'opacity-50 cursor-not-allowed'
                    : isDark
                      ? 'bg-gray-700 hover:bg-gray-600 text-white'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }`}
              >
                <span>{currentExercise === module.exercises.length - 1 ? 'Completar' : 'Siguiente'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Hint Panel */}
        {showHint && currentExerciseData && (
          <div className="px-4 pb-3">
            <div className={`p-4 rounded-lg border ${
              isDark 
                ? 'bg-yellow-900/20 border-yellow-600/50 text-yellow-300' 
                : 'bg-yellow-50 border-yellow-200 text-yellow-800'
            }`}>
              <h4 className="font-medium mb-2 flex items-center">
                <Lightbulb className="w-4 h-4 mr-2" />
                Pistas para este ejercicio:
              </h4>
              <ul className="text-sm space-y-1">
                {currentExerciseData.hints.map((hint, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left Panel - Exercise Instructions */}
        <div className={`w-full lg:w-1/3 ${
          isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
        } p-6 overflow-y-auto border-r ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          <h2 className={`text-lg font-semibold mb-4 flex items-center ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            <FileText className="w-5 h-5 mr-2 text-blue-500" />
            Instrucciones del Ejercicio
          </h2>
          
          {currentExerciseData ? (
            <div className="space-y-4">
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h3 className={`font-medium mb-2 flex items-center ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                  Objetivo:
                </h3>
                <p className="text-sm">{currentExerciseData.description}</p>
              </div>

              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h3 className={`font-medium mb-2 flex items-center ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  <XCircle className="w-4 h-4 mr-2 text-orange-500" />
                  Dificultad:
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  currentExerciseData.difficulty === 'easy' 
                    ? 'bg-green-100 text-green-800'
                    : currentExerciseData.difficulty === 'medium'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                }`}>
                  {currentExerciseData.difficulty === 'easy' ? 'Fácil' : 
                   currentExerciseData.difficulty === 'medium' ? 'Medio' : 'Difícil'}
                </span>
              </div>

              {currentExerciseData.testCases && currentExerciseData.testCases.length > 0 && (
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h3 className={`font-medium mb-2 flex items-center ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    <Terminal className="w-4 h-4 mr-2 text-purple-500" />
                    Casos de Prueba:
                  </h3>
                  <div className="space-y-2">
                    {currentExerciseData.testCases.map((testCase, index) => (
                      <div key={index} className={`p-2 rounded text-xs ${
                        isDark ? 'bg-gray-600' : 'bg-gray-100'
                      }`}>
                        <div className="font-medium">Test {index + 1}: {testCase.description}</div>
                        <div className="mt-1">
                          <span className="font-medium">Entrada:</span> {testCase.input}
                        </div>
                        <div>
                          <span className="font-medium">Salida esperada:</span> {testCase.expectedOutput}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="prose prose-sm max-w-none">
              <p className="mb-4">{module.description}</p>
              
              <h3 className={`font-medium mb-3 flex items-center ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                Objetivos de Aprendizaje:
              </h3>
              <ul className="list-disc list-inside space-y-2 mb-6 text-sm">
                {module.learningObjectives.map((objective, index) => (
                  <li key={index}>{objective}</li>
                ))}
              </ul>

              <h3 className={`font-medium mb-3 flex items-center ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                <Lightbulb className="w-4 h-4 mr-2 text-yellow-500" />
                Consejos:
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Lee el código cuidadosamente antes de hacer cambios</li>
                <li>Prueba tu código frecuentemente</li>
                <li>Usa nombres de variables significativos</li>
                <li>Agrega comentarios para explicar tu lógica</li>
              </ul>
            </div>
          )}
        </div>

        {/* Right Panel - Code Editor and Output */}
        <div className="flex-1 flex flex-col">
          {/* Code Editor */}
          <div className="flex-1 flex flex-col">
            <div className={`px-4 py-3 text-sm font-medium border-b flex items-center ${
              isDark 
                ? 'bg-gray-700 text-gray-300 border-gray-600' 
                : 'bg-gray-200 text-gray-700 border-gray-300'
            }`}>
              <Code className="w-4 h-4 mr-2 text-blue-500" />
              <span>Editor de Código ({getLanguageFromCourse()})</span>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className={`flex-1 p-4 font-mono text-sm resize-none focus:outline-none transition-colors duration-300 ${
                isDark 
                  ? 'bg-gray-800 text-green-400 placeholder-gray-500' 
                  : 'bg-white text-gray-900 placeholder-gray-400'
              }`}
              placeholder="Escribe tu código aquí..."
              spellCheck={false}
            />
          </div>

          {/* Output Panel */}
          <div className={`h-1/3 flex flex-col border-t ${
            isDark ? 'border-gray-600' : 'border-gray-300'
          }`}>
            <div className={`px-4 py-3 text-sm font-medium border-b flex items-center justify-between ${
              isDark 
                ? 'bg-gray-700 text-gray-300 border-gray-600' 
                : 'bg-gray-200 text-gray-700 border-gray-300'
            }`}>
              <div className="flex items-center">
                <Terminal className="w-4 h-4 mr-2 text-green-500" />
                <span>Salida y Resultados</span>
              </div>
              {exerciseCompleted && (
                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Completado
                </span>
              )}
            </div>
            <div className={`flex-1 p-4 font-mono text-sm overflow-y-auto ${
              isDark ? 'bg-black text-green-400' : 'bg-gray-900 text-green-400'
            }`}>
              <pre className="whitespace-pre-wrap">
                {output || '💭 Haz clic en "Ejecutar" para ejecutar tu código...'}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;