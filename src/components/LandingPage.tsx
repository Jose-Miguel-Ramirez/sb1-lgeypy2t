import React, { useEffect, useState } from 'react';
import { Course } from '../types';
import { useTheme } from './ThemeProvider';
import { 
  Code, 
  BookOpen, 
  Users, 
  Trophy, 
  Zap, 
  Star, 
  Play, 
  ChevronRight,
  CheckCircle,
  Clock,
  Target,
  Sparkles,
  Rocket,
  Globe,
  Shield,
  Award,
  TrendingUp,
  Heart,
  MessageCircle,
  Share2
} from 'lucide-react';

interface LandingPageProps {
  courses: Course[];
  onStartLearning: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ courses, onStartLearning }) => {
  const { isDark, toggleTheme } = useTheme();
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0, 0]);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const features = [
    {
      icon: <Code className="w-10 h-10" />,
      title: 'Editor de Código Avanzado',
      description: 'Sintaxis resaltada, autocompletado inteligente y detección de errores en tiempo real con soporte para múltiples lenguajes.',
      gradient: 'from-blue-500 to-cyan-500',
      delay: '0ms'
    },
    {
      icon: <Rocket className="w-10 h-10" />,
      title: 'Ejecución Instantánea',
      description: 'Ejecuta tu código al instante y ve los resultados inmediatamente con nuestro entorno de ejecución optimizado.',
      gradient: 'from-purple-500 to-pink-500',
      delay: '150ms'
    },
    {
      icon: <Target className="w-10 h-10" />,
      title: 'Evaluación Inteligente',
      description: 'Sistema de evaluación automática con casos de prueba personalizados y retroalimentación detallada.',
      gradient: 'from-green-500 to-emerald-500',
      delay: '300ms'
    },
    {
      icon: <Trophy className="w-10 h-10" />,
      title: 'Gamificación',
      description: 'Gana logros, mantén rachas de estudio y compite con otros estudiantes en un ambiente motivador.',
      gradient: 'from-yellow-500 to-orange-500',
      delay: '450ms'
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: 'Comunidad Global',
      description: 'Conecta con desarrolladores de todo el mundo, comparte proyectos y colabora en tiempo real.',
      gradient: 'from-indigo-500 to-purple-500',
      delay: '600ms'
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Certificaciones',
      description: 'Obtén certificados reconocidos por la industria al completar nuestros cursos especializados.',
      gradient: 'from-red-500 to-pink-500',
      delay: '750ms'
    }
  ];

  const stats = [
    { number: 5, label: 'Lenguajes de Programación', icon: <Code className="w-8 h-8" />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { number: 50, label: 'Módulos Interactivos', icon: <BookOpen className="w-8 h-8" />, color: 'text-green-500', bg: 'bg-green-500/10' },
    { number: 200, label: 'Ejercicios Prácticos', icon: <Target className="w-8 h-8" />, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { number: 10000, label: 'Estudiantes Activos', icon: <Users className="w-8 h-8" />, color: 'text-orange-500', bg: 'bg-orange-500/10' }
  ];

  const testimonials = [
    {
      name: 'María González',
      role: 'Desarrolladora Frontend',
      content: 'CodexForge transformó mi carrera. En 6 meses pasé de principiante a conseguir mi primer trabajo como desarrolladora. Los ejercicios prácticos y el feedback instantáneo son increíbles.',
      avatar: '👩‍💻',
      rating: 5,
      company: 'Google',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Carlos Rodríguez',
      role: 'Estudiante de Ingeniería',
      content: 'La mejor plataforma para aprender programación. El editor de código es muy intuitivo, las explicaciones son claras y el sistema de gamificación me mantiene motivado.',
      avatar: '👨‍🎓',
      rating: 5,
      company: 'Universidad MIT',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Ana Martínez',
      role: 'Data Scientist',
      content: 'Aprendí Python aquí y ahora trabajo en análisis de datos en una startup. Los proyectos reales y la comunidad me prepararon perfectamente para el mundo laboral.',
      avatar: '👩‍🔬',
      rating: 5,
      company: 'Microsoft',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Diego Fernández',
      role: 'Full Stack Developer',
      content: 'Increíble plataforma. Me ayudó a hacer la transición de marketing a desarrollo web. Ahora trabajo remotamente para una empresa internacional.',
      avatar: '👨‍💻',
      rating: 5,
      company: 'Netflix',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Animate stats on mount
  useEffect(() => {
    const animateStats = () => {
      stats.forEach((stat, index) => {
        let current = 0;
        const increment = stat.number / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.number) {
            current = stat.number;
            clearInterval(timer);
          }
          setAnimatedStats(prev => {
            const newStats = [...prev];
            newStats[index] = Math.floor(current);
            return newStats;
          });
        }, 50);
      });
    };

    const timer = setTimeout(animateStats, 1000);
    return () => clearTimeout(timer);
  }, []);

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
    <div className={`min-h-screen transition-all duration-500 ${
      isDark 
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
    }`}>
      {/* Floating Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transition: 'all 0.3s ease-out'
          }}
        />
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-pink-400/10 to-red-400/10 rounded-full blur-2xl animate-bounce" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-green-400/10 to-blue-400/10 rounded-full blur-2xl animate-bounce" style={{ animationDelay: '2s' }} />
      </div>

      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={toggleTheme}
          className={`p-4 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-xl backdrop-blur-sm border ${
            isDark 
              ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 border-yellow-500/30 hover:shadow-yellow-500/25' 
              : 'bg-gray-800/20 text-gray-800 hover:bg-gray-800/30 border-gray-800/30 hover:shadow-gray-800/25'
          }`}
        >
          {isDark ? <Sparkles className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
        </button>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 animate-pulse"></div>
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-pink-400 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10 w-full">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className={`p-6 rounded-3xl transform hover:scale-110 transition-all duration-500 hover:rotate-3 ${
                isDark ? 'bg-blue-500/20 border border-blue-500/30' : 'bg-blue-500/10 border border-blue-500/20'
              } backdrop-blur-sm shadow-2xl hover:shadow-blue-500/25`}>
                <Code className="w-20 h-20 text-blue-500 animate-pulse" />
              </div>
            </div>
            
            <h1 className={`text-6xl sm:text-7xl md:text-8xl font-bold mb-8 animate-fade-in ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient-x">
                CodexForge
              </span>
            </h1>
            
            <p className={`text-2xl sm:text-3xl mb-10 max-w-4xl mx-auto font-light animate-fade-in-delay ${
              isDark ? 'text-blue-100' : 'text-gray-600'
            }`}>
              🚀 Forja tu futuro en programación con la plataforma de aprendizaje más avanzada del mundo
            </p>
            
            <p className={`text-xl mb-12 max-w-5xl mx-auto leading-relaxed animate-fade-in-delay-2 ${
              isDark ? 'text-blue-200' : 'text-gray-500'
            }`}>
              ✨ Domina Python, JavaScript, Java, React y C++ con ejercicios interactivos, 
              proyectos reales, comunidad global y un editor de código profesional. Tu viaje hacia el éxito comienza aquí.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <button
                onClick={onStartLearning}
                className="group relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white font-bold text-xl px-12 py-5 rounded-2xl shadow-2xl transform hover:scale-110 transition-all duration-500 flex items-center space-x-3 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <Rocket className="w-6 h-6 group-hover:animate-bounce" />
                <span>Comenzar Gratis Ahora</span>
                <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              
              <div className={`flex items-center space-x-3 px-6 py-3 rounded-xl ${
                isDark ? 'bg-white/10 backdrop-blur-sm' : 'bg-white/80 backdrop-blur-sm'
              } border border-white/20 shadow-lg hover:scale-105 transition-all duration-300`}>
                <div className="flex -space-x-3">
                  {['👩‍💻', '👨‍🎓', '👩‍🔬', '👨‍💻'].map((avatar, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-lg border-3 border-white shadow-lg hover:scale-110 transition-transform duration-300" style={{ animationDelay: `${i * 100}ms` }}>
                      {avatar}
                    </div>
                  ))}
                </div>
                <div>
                  <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-700'}`}>
                    +10,000
                  </span>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    estudiantes activos
                  </p>
                </div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
              {['Google', 'Microsoft', 'Netflix', 'Meta', 'Amazon'].map((company, i) => (
                <span key={i} className={`text-lg font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'} hover:scale-110 transition-transform duration-300`}>
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className={`py-20 relative ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} backdrop-blur-sm`}>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className={`text-4xl sm:text-5xl font-bold mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Números que Hablan por Sí Solos
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Miles de estudiantes ya han transformado sus carreras con CodexForge
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group transform hover:scale-105 transition-all duration-500" style={{ animationDelay: `${index * 150}ms` }}>
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-6 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 shadow-xl ${
                  stat.bg
                } ${stat.color} group-hover:shadow-2xl`}>
                  {stat.icon}
                </div>
                <div className={`text-4xl sm:text-5xl font-bold mb-3 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {animatedStats[index]}{index === 3 ? '+' : index === 2 ? '+' : ''}
                </div>
                <div className={`text-base sm:text-lg font-medium ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Courses Section */}
      <div className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 mb-6">
              <BookOpen className="w-5 h-5 text-blue-500" />
              <span className={`text-sm font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                CURSOS DISPONIBLES
              </span>
            </div>
            <h2 className={`text-5xl sm:text-6xl font-bold mb-8 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Domina los Lenguajes del Futuro
            </h2>
            <p className={`text-2xl max-w-4xl mx-auto leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              🎯 Elige el lenguaje que quieres dominar y comienza tu transformación profesional con contenido actualizado y proyectos reales
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {courses.map((course, index) => (
              <div
                key={course.id}
                className={`group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-4 hover:rotate-1 ${
                  isDark 
                    ? 'bg-gray-800/90 hover:bg-gray-800 border border-gray-700/50' 
                    : 'bg-white/90 hover:bg-white border border-gray-200/50'
                } backdrop-blur-xl hover:border-blue-500/30`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-4">
                      <div className="text-5xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                        {course.icon}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(course.difficulty)}`}>
                        {getDifficultyLabel(course.difficulty)}
                      </span>
                    </div>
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
                    
                    <div className="flex flex-wrap gap-3">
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
                  
                  <button
                    onClick={onStartLearning}
                    className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white font-bold py-4 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center space-x-3 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <Rocket className="w-5 h-5 group-hover:animate-bounce relative z-10" />
                    <span>Comenzar con {course.name}</span>
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
                  </button>
                  
                  {/* Floating Action Buttons */}
                  <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors">
                      <Heart className="w-4 h-4 text-white" />
                    </button>
                    <button className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors">
                      <Share2 className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className={`py-24 relative ${isDark ? 'bg-gray-800/30' : 'bg-gray-50/50'} backdrop-blur-sm`}>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 mb-6">
              <Zap className="w-5 h-5 text-green-500" />
              <span className={`text-sm font-semibold ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                HERRAMIENTAS PROFESIONALES
              </span>
            </div>
            <h2 className={`text-5xl sm:text-6xl font-bold mb-8 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Tecnología de Vanguardia
            </h2>
            <p className={`text-2xl max-w-4xl mx-auto leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              🛠️ Todo lo que necesitas para convertirte en un programador exitoso, con herramientas que usan las mejores empresas del mundo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`text-center p-10 rounded-3xl transition-all duration-700 transform hover:scale-110 hover:-translate-y-6 hover:rotate-1 ${
                  isDark 
                    ? 'bg-gray-800/60 hover:bg-gray-800 border border-gray-700/50' 
                    : 'bg-white/60 hover:bg-white border border-gray-200/50'
                } backdrop-blur-xl shadow-2xl hover:shadow-3xl group`}
                style={{ animationDelay: feature.delay }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
                
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-8 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 bg-gradient-to-br ${feature.gradient} text-white shadow-xl group-hover:shadow-2xl relative z-10`}>
                  {feature.icon}
                </div>
                <h3 className={`text-2xl font-bold mb-6 relative z-10 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {feature.title}
                </h3>
                <p className={`text-base leading-relaxed relative z-10 ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-500/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 mb-6">
              <MessageCircle className="w-5 h-5 text-yellow-500" />
              <span className={`text-sm font-semibold ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>
                TESTIMONIOS
              </span>
            </div>
            <h2 className={`text-5xl sm:text-6xl font-bold mb-8 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Historias de Éxito Reales
            </h2>
            <p className={`text-2xl max-w-4xl mx-auto leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              💬 Miles de estudiantes han transformado sus carreras y conseguido trabajos en las mejores empresas del mundo
            </p>
          </div>

          {/* Featured Testimonial */}
          <div className="mb-16">
            <div className={`max-w-4xl mx-auto p-10 rounded-3xl transition-all duration-700 ${
              isDark 
                ? 'bg-gray-800/60 border border-gray-700/50' 
                : 'bg-white/60 border border-gray-200/50'
            } backdrop-blur-xl shadow-2xl`}>
              <div className="flex items-center justify-center mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 text-yellow-400 fill-current animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                ))}
              </div>
              <blockquote className={`text-2xl sm:text-3xl font-light text-center mb-8 leading-relaxed ${
                isDark ? 'text-gray-200' : 'text-gray-700'
              }`}>
                "{testimonials[currentTestimonial].content}"
              </blockquote>
              <div className="flex items-center justify-center space-x-6">
                <img 
                  src={testimonials[currentTestimonial].image} 
                  alt={testimonials[currentTestimonial].name}
                  className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                />
                <div className="text-center">
                  <h4 className={`text-xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className={`text-lg ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {testimonials[currentTestimonial].role}
                  </p>
                  <p className="text-sm font-semibold text-blue-500">
                    {testimonials[currentTestimonial].company}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Testimonial Navigation */}
            <div className="flex justify-center space-x-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-blue-500 scale-125' 
                      : isDark ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* All Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group ${
                  isDark 
                    ? 'bg-gray-800/40 border border-gray-700/50 hover:bg-gray-800/60' 
                    : 'bg-white/40 border border-gray-200/50 hover:bg-white/60'
                } backdrop-blur-sm shadow-lg hover:shadow-2xl`}
              >
                <div className="flex items-center mb-4 opacity-60 group-hover:opacity-100 transition-opacity">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className={`text-sm mb-4 line-clamp-4 ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-3 group-hover:scale-105 transition-transform">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full border-2 border-white shadow-md"
                  />
                  <div>
                    <h4 className={`font-bold text-sm ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      {testimonial.name}
                    </h4>
                    <p className={`text-xs ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {testimonial.role}
                    </p>
                    <p className="text-xs font-semibold text-blue-500">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className={`py-20 ${
        isDark 
          ? 'bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 relative overflow-hidden' 
          : 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden'
      } text-white relative`}>
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-20 right-20 w-16 h-16 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-10 right-1/3 w-24 h-24 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '3s' }}></div>
        </div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="mb-8">
            <Rocket className="w-16 h-16 mx-auto mb-6 animate-bounce" />
          </div>
          <h2 className="text-5xl sm:text-6xl font-bold mb-8 animate-pulse">
            ¿Listo para transformar tu carrera?
          </h2>
          <p className="text-2xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed">
            🚀 Únete a miles de estudiantes que ya están construyendo su futuro con CodexForge. Tu próximo trabajo te está esperando.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button
              onClick={onStartLearning}
              className="group bg-white text-gray-900 font-bold text-xl px-12 py-5 rounded-2xl shadow-2xl transform hover:scale-110 transition-all duration-500 flex items-center space-x-3 hover:shadow-white/25 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <Rocket className="w-6 h-6 group-hover:animate-bounce relative z-10" />
              <span className="relative z-10">Comenzar Gratis Ahora</span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
            </button>
            <div className="flex items-center space-x-3 text-lg opacity-90">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span>Sin tarjeta de crédito • Acceso inmediato</span>
            </div>
          </div>
          
          {/* Success Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">95%</div>
              <div className="text-sm opacity-75">Tasa de éxito</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">30 días</div>
              <div className="text-sm opacity-75">Promedio para primer trabajo</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">$75k</div>
              <div className="text-sm opacity-75">Salario promedio inicial</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={`py-16 ${isDark ? 'bg-gray-900' : 'bg-gray-900'} text-white relative`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600">
                  <Code className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">CodexForge</h3>
              </div>
              <p className="text-gray-300 mb-6 max-w-md text-lg leading-relaxed">
                La plataforma más avanzada para aprender programación. 
                Transforma tu pasión por la tecnología en una carrera exitosa con herramientas profesionales.
              </p>
              <div className="flex space-x-4">
                {['📧', '🐦', '💼', '📱'].map((icon, i) => (
                  <div key={i} className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl">
                    <span className="text-lg">{icon}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-xl font-bold mb-6 text-blue-400">Cursos</h4>
              <ul className="space-y-3 text-gray-300">
                {['🐍 Python', '⚡ JavaScript', '☕ Java', '⚛️ React', '🔷 C++'].map((course, i) => (
                  <li key={i} className="hover:text-white transition-colors cursor-pointer hover:translate-x-2 transition-transform duration-300 flex items-center space-x-2">
                    <ChevronRight className="w-4 h-4 opacity-0 hover:opacity-100 transition-opacity" />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-xl font-bold mb-6 text-purple-400">Recursos</h4>
              <ul className="space-y-3 text-gray-300">
                {[
                  { icon: '📚', text: 'Documentación' },
                  { icon: '🎥', text: 'Tutoriales' },
                  { icon: '💬', text: 'Comunidad' },
                  { icon: '🆘', text: 'Soporte 24/7' },
                  { icon: '📝', text: 'Blog Técnico' }
                ].map((item, i) => (
                  <li key={i} className="hover:text-white transition-colors cursor-pointer hover:translate-x-2 transition-transform duration-300 flex items-center space-x-3">
                    <span>{item.icon}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-center md:text-left">
                &copy; 2024 CodexForge. Todos los derechos reservados. Hecho con ❤️ para desarrolladores del futuro.
              </p>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <span className="hover:text-white transition-colors cursor-pointer">Términos</span>
                <span className="hover:text-white transition-colors cursor-pointer">Privacidad</span>
                <span className="hover:text-white transition-colors cursor-pointer">Cookies</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={onStartLearning}
          className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-500 animate-bounce"
        >
          <Rocket className="w-6 h-6 group-hover:animate-spin" />
        </button>
      </div>
    </div>
  );
};

export default LandingPage;