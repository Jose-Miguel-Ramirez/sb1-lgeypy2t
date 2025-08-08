import React, { useState } from 'react';
import { useTheme } from './ThemeProvider';
import { ArrowLeft, Eye, EyeOff, Mail, User, Lock, Sparkles } from 'lucide-react';

interface AuthFormProps {
  onLogin: (username: string, password: string) => void;
  onRegister: (username: string, email: string, password: string) => void;
  onBackToLanding: () => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ onLogin, onRegister, onBackToLanding }) => {
  const { isDark } = useTheme();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!username.trim() || !password.trim()) {
      setError('Por favor completa todos los campos requeridos');
      setIsLoading(false);
      return;
    }

    if (!isLogin && !email.trim()) {
      setError('Por favor proporciona una dirección de correo electrónico');
      setIsLoading(false);
      return;
    }

    if (!isLogin && !email.includes('@')) {
      setError('Por favor proporciona un correo electrónico válido');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      setIsLoading(false);
      return;
    }

    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (isLogin) {
      onLogin(username, password);
    } else {
      onRegister(username, email, password);
    }

    setIsLoading(false);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center transition-all duration-500 ${
      isDark 
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
    }`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 animate-pulse"></div>
      </div>
      
      <div className={`relative z-10 w-full max-w-md mx-4 p-8 rounded-2xl shadow-2xl backdrop-blur-xl border transition-all duration-300 ${
        isDark 
          ? 'bg-gray-800/80 border-gray-700/50' 
          : 'bg-white/80 border-gray-200/50'
      }`}>
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={onBackToLanding}
            className={`inline-flex items-center space-x-2 mb-6 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${
              isDark 
                ? 'text-gray-300 hover:text-white hover:bg-gray-700/50' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/50'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al inicio</span>
          </button>
          
          <div className="flex justify-center mb-4">
            <div className={`p-3 rounded-2xl ${
              isDark ? 'bg-blue-500/20 border border-blue-500/30' : 'bg-blue-500/10 border border-blue-500/20'
            }`}>
              <Sparkles className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          
          <h1 className={`text-3xl font-bold mb-2 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              CodexForge
            </span>
          </h1>
          
          <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            {isLogin ? 'Inicia sesión para continuar tu aprendizaje' : 'Crea tu cuenta y comienza a programar'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username Field */}
          <div className="space-y-2">
            <label className={`block text-sm font-medium ${
              isDark ? 'text-gray-200' : 'text-gray-700'
            }`}>
              Nombre de usuario
            </label>
            <div className="relative">
              <User className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                isDark ? 'text-gray-400' : 'text-gray-500'
              }`} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 ${
                  isDark 
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400 focus:bg-gray-700' 
                    : 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-white'
                } backdrop-blur-sm`}
                placeholder="Ingresa tu nombre de usuario"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Email Field (Register only) */}
          {!isLogin && (
            <div className="space-y-2">
              <label className={`block text-sm font-medium ${
                isDark ? 'text-gray-200' : 'text-gray-700'
              }`}>
                Correo electrónico
              </label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 ${
                    isDark 
                      ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400 focus:bg-gray-700' 
                      : 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-white'
                  } backdrop-blur-sm`}
                  placeholder="tu@email.com"
                  disabled={isLoading}
                />
              </div>
            </div>
          )}

          {/* Password Field */}
          <div className="space-y-2">
            <label className={`block text-sm font-medium ${
              isDark ? 'text-gray-200' : 'text-gray-700'
            }`}>
              Contraseña
            </label>
            <div className="relative">
              <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                isDark ? 'text-gray-400' : 'text-gray-500'
              }`} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-10 pr-12 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 ${
                  isDark 
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400 focus:bg-gray-700' 
                    : 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:bg-white'
                } backdrop-blur-sm`}
                placeholder="Ingresa tu contraseña"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                  isDark ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
                } transition-colors`}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className={`p-4 rounded-xl border ${
              isDark 
                ? 'bg-red-900/20 border-red-700/50 text-red-300' 
                : 'bg-red-50 border-red-200 text-red-700'
            } backdrop-blur-sm`}>
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-4 focus:ring-blue-500/20"
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Procesando...</span>
              </div>
            ) : (
              isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'
            )}
          </button>
        </form>

        {/* Toggle Form */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setUsername('');
              setEmail('');
              setPassword('');
            }}
            className={`text-sm font-medium transition-all duration-300 hover:scale-105 ${
              isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
            }`}
            disabled={isLoading}
          >
            {isLogin ? "¿No tienes cuenta? Regístrate aquí" : "¿Ya tienes cuenta? Inicia sesión"}
          </button>
        </div>

        {/* Features Preview */}
        <div className="mt-8 pt-6 border-t border-gray-200/20">
          <p className={`text-center text-sm mb-4 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Lo que obtienes con CodexForge:
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            {[
              { icon: '💻', text: 'Editor profesional' },
              { icon: '🎯', text: 'Ejercicios prácticos' },
              { icon: '🏆', text: 'Sistema de logros' },
              { icon: '📊', text: 'Seguimiento de progreso' }
            ].map((feature, index) => (
              <div
                key={index}
                className={`flex items-center space-x-2 p-2 rounded-lg ${
                  isDark ? 'bg-gray-700/30' : 'bg-gray-100/30'
                } backdrop-blur-sm`}
              >
                <span>{feature.icon}</span>
                <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;