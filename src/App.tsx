import React, { useEffect, useState } from 'react';
import { BookOpen, Code, Users, Trophy, Zap, Star } from 'lucide-react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import AuthForm from './components/AuthForm';
import CourseList from './components/CourseList';
import CourseDashboard from './components/CourseDashboard';
import ModuleViewer from './components/ModuleViewer';
import CodeEditor from './components/CodeEditor';
import ThemeProvider from './components/ThemeProvider';
import NotificationSystem from './components/NotificationSystem';
import { User, Course, Module } from './types';

const App = () => {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);

  // Initialize courses data
  useEffect(() => {
    const initialCourses: Course[] = [
      {
        id: 'python',
        name: 'Python',
        description: 'Domina Python desde los fundamentos hasta programación avanzada. Ideal para análisis de datos, desarrollo web y automatización.',
        icon: '🐍',
        modules: [
          {
            id: 'python_module_1',
            title: 'Fundamentos de Python',
            description: 'Sintaxis básica, variables, tipos de datos, operadores y estructuras de control',
            content: '<h2>Fundamentos de Python</h2><p>Aprende los conceptos básicos de Python: variables, tipos de datos, operadores y estructuras de control básicas.</p><h3>Contenido:</h3><ul><li>Variables y tipos de datos</li><li>Operadores aritméticos y lógicos</li><li>Estructuras condicionales (if, elif, else)</li><li>Bucles (for, while)</li></ul>',
            exercises: [
              {
                id: 'python_ex_1',
                title: 'Variables y Tipos de Datos',
                description: 'Practica la declaración de variables y manejo de diferentes tipos de datos',
                starterCode: '# Tu primer programa en Python\nprint("¡Hola, Mundo!")',
                solution: 'print("¡Hola, Mundo!")',
                testCases: [
                  {
                    input: '',
                    expectedOutput: '¡Hola, Mundo!',
                    description: 'Debe mostrar el mensaje correctamente'
                  }
                ],
                difficulty: 'easy',
                hints: ['Usa la función print()', 'Las cadenas van entre comillas']
              }
            ],
            starterCode: '# Fundamentos de Python\n# Declara variables de diferentes tipos\nnombre = ""\nedad = 0\nprint(f"Hola {nombre}, tienes {edad} años")',
            order: 1,
            estimatedTime: '2-3 semanas',
            learningObjectives: [
              'Dominar la sintaxis básica de Python',
              'Manejar variables y diferentes tipos de datos',
              'Implementar estructuras de control básicas',
              'Usar operadores aritméticos y lógicos'
            ],
            prerequisites: [],
            isLocked: false
          },
          {
            id: 'python_module_2',
            title: 'Estructuras de Datos',
            description: 'Listas, tuplas, diccionarios, conjuntos y sus métodos principales',
            content: '<h2>Estructuras de Datos en Python</h2><p>Domina las estructuras de datos fundamentales de Python y sus aplicaciones prácticas.</p><h3>Contenido:</h3><ul><li>Listas: creación, indexación y métodos</li><li>Tuplas: inmutabilidad y casos de uso</li><li>Diccionarios: claves, valores y métodos</li><li>Conjuntos: operaciones y aplicaciones</li></ul>',
            exercises: [
              {
                id: 'python_ex_2',
                title: 'Manipulación de Listas',
                description: 'Crea y manipula listas usando diferentes métodos',
                starterCode: '# Trabajando con listas\nfrutos = ["manzana", "banana"]\n# Agrega más elementos y ordena la lista',
                solution: 'frutos = ["manzana", "banana"]\nfrutos.append("naranja")\nfrutos.sort()\nprint(frutos)',
                testCases: [
                  {
                    input: '["manzana", "banana"]',
                    expectedOutput: '["banana", "manzana", "naranja"]',
                    description: 'Debe agregar elemento y ordenar la lista'
                  }
                ],
                difficulty: 'medium',
                hints: ['Usa append() para agregar elementos', 'Usa sort() para ordenar']
              }
            ],
            starterCode: '# Estructuras de datos en Python\nlista = [1, 2, 3]\ndiccionario = {"clave": "valor"}\ntupla = (1, 2, 3)\nconjunto = {1, 2, 3}',
            order: 2,
            estimatedTime: '3-4 semanas',
            learningObjectives: [
              'Crear y manipular listas eficientemente',
              'Trabajar con diccionarios para almacenar datos',
              'Entender cuándo usar tuplas vs listas',
              'Aplicar conjuntos para operaciones únicas'
            ],
            prerequisites: ['python_module_1'],
            isLocked: true
          },
          {
            id: 'python_module_3',
            title: 'Funciones y Módulos',
            description: 'Definición de funciones, parámetros, return, scope y creación de módulos',
            content: '<h2>Funciones y Módulos en Python</h2><p>Aprende a crear funciones reutilizables y organizar tu código en módulos.</p><h3>Contenido:</h3><ul><li>Definición y llamada de funciones</li><li>Parámetros y argumentos</li><li>Valores de retorno</li><li>Scope de variables</li><li>Creación e importación de módulos</li></ul>',
            exercises: [
              {
                id: 'python_ex_3',
                title: 'Creación de Funciones',
                description: 'Define funciones con parámetros y valores de retorno',
                starterCode: '# Define una función que calcule el área de un rectángulo\ndef calcular_area():\n    # Tu código aquí\n    pass',
                solution: 'def calcular_area(largo, ancho):\n    return largo * ancho\n\nresultado = calcular_area(5, 3)\nprint(resultado)',
                testCases: [
                  {
                    input: '5, 3',
                    expectedOutput: '15',
                    description: 'Debe calcular correctamente el área'
                  }
                ],
                difficulty: 'medium',
                hints: ['Define parámetros en la función', 'Usa return para devolver el resultado']
              }
            ],
            starterCode: '# Funciones en Python\ndef mi_funcion(parametro):\n    return parametro * 2\n\nresultado = mi_funcion(5)\nprint(resultado)',
            order: 3,
            estimatedTime: '3-4 semanas',
            learningObjectives: [
              'Crear funciones con diferentes tipos de parámetros',
              'Entender el scope de variables',
              'Usar return para devolver valores',
              'Organizar código en módulos reutilizables'
            ],
            prerequisites: ['python_module_2'],
            isLocked: true
          },
          {
            id: 'python_module_4',
            title: 'Programación Orientada a Objetos',
            description: 'Clases, objetos, herencia, encapsulación y polimorfismo',
            content: '<h2>POO en Python</h2><p>Domina los conceptos de programación orientada a objetos para crear código más organizado y reutilizable.</p><h3>Contenido:</h3><ul><li>Clases y objetos</li><li>Atributos y métodos</li><li>Constructor (__init__)</li><li>Herencia y polimorfismo</li><li>Encapsulación</li></ul>',
            exercises: [
              {
                id: 'python_ex_4',
                title: 'Creación de Clases',
                description: 'Define una clase con atributos y métodos',
                starterCode: '# Define una clase Persona\nclass Persona:\n    def __init__(self):\n        # Tu código aquí\n        pass',
                solution: 'class Persona:\n    def __init__(self, nombre, edad):\n        self.nombre = nombre\n        self.edad = edad\n    \n    def saludar(self):\n        return f"Hola, soy {self.nombre}"\n\npersona = Persona("Ana", 25)\nprint(persona.saludar())',
                testCases: [
                  {
                    input: '"Ana", 25',
                    expectedOutput: 'Hola, soy Ana',
                    description: 'Debe crear objeto y ejecutar método correctamente'
                  }
                ],
                difficulty: 'hard',
                hints: ['Usa __init__ para el constructor', 'self se refiere al objeto actual']
              }
            ],
            starterCode: '# Programación Orientada a Objetos\nclass MiClase:\n    def __init__(self, valor):\n        self.valor = valor\n    \n    def mostrar(self):\n        return self.valor',
            order: 4,
            estimatedTime: '4-5 semanas',
            learningObjectives: [
              'Crear clases y objetos',
              'Implementar constructores y métodos',
              'Aplicar herencia entre clases',
              'Entender encapsulación y polimorfismo'
            ],
            prerequisites: ['python_module_3'],
            isLocked: true
          }
        ],
        difficulty: 'beginner',
        estimatedDuration: '12-16 semanas',
        prerequisites: [],
        tools: ['Python 3.x', 'VS Code', 'pip', 'Virtual Environment']
      },
      {
        id: 'java',
        name: 'Java',
        description: 'Aprende Java desde los fundamentos hasta programación avanzada. Ideal para desarrollo empresarial y aplicaciones robustas.',
        icon: '☕',
        modules: [
          {
            id: 'java_module_1',
            title: 'Fundamentos de Java',
            description: 'Sintaxis básica, variables, tipos de datos y estructuras de control',
            content: '<h2>Fundamentos de Java</h2><p>Aprende los conceptos básicos de Java: sintaxis, variables, tipos de datos y estructuras de control.</p><h3>Contenido:</h3><ul><li>Sintaxis básica de Java</li><li>Variables y tipos de datos primitivos</li><li>Operadores</li><li>Estructuras de control (if, switch, loops)</li></ul>',
            exercises: [
              {
                id: 'java_ex_1',
                title: 'Primer Programa Java',
                description: 'Crea tu primera clase y método main en Java',
                starterCode: 'public class MiPrimeraClase {\n    public static void main(String[] args) {\n        // Tu código aquí\n    }\n}',
                solution: 'public class MiPrimeraClase {\n    public static void main(String[] args) {\n        System.out.println("¡Hola, Java!");\n    }\n}',
                testCases: [
                  {
                    input: '',
                    expectedOutput: '¡Hola, Java!',
                    description: 'Debe imprimir el saludo correctamente'
                  }
                ],
                difficulty: 'easy',
                hints: ['Usa System.out.println()', 'No olvides el punto y coma']
              }
            ],
            starterCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("¡Hola, Java!");\n    }\n}',
            order: 1,
            estimatedTime: '3-4 semanas',
            learningObjectives: [
              'Comprender la sintaxis básica de Java',
              'Trabajar con variables y tipos primitivos',
              'Implementar estructuras de control',
              'Crear y ejecutar programas básicos'
            ],
            prerequisites: [],
            isLocked: false
          },
          {
            id: 'java_module_2',
            title: 'Programación Orientada a Objetos',
            description: 'Clases, objetos, herencia, encapsulación y polimorfismo en Java',
            content: '<h2>POO en Java</h2><p>Domina los pilares de la programación orientada a objetos en Java.</p><h3>Contenido:</h3><ul><li>Clases y objetos</li><li>Constructores y métodos</li><li>Herencia y polimorfismo</li><li>Encapsulación (getters/setters)</li><li>Modificadores de acceso</li></ul>',
            exercises: [
              {
                id: 'java_ex_2',
                title: 'Creación de Clases',
                description: 'Define una clase con atributos y métodos',
                starterCode: 'public class Persona {\n    // Define atributos y métodos\n}',
                solution: 'public class Persona {\n    private String nombre;\n    private int edad;\n    \n    public Persona(String nombre, int edad) {\n        this.nombre = nombre;\n        this.edad = edad;\n    }\n    \n    public String getNombre() {\n        return nombre;\n    }\n}',
                testCases: [
                  {
                    input: '"Juan", 30',
                    expectedOutput: 'Juan',
                    description: 'Debe crear objeto y obtener nombre'
                  }
                ],
                difficulty: 'medium',
                hints: ['Usa private para encapsulación', 'Crea constructor y getters']
              }
            ],
            starterCode: 'public class MiClase {\n    private String atributo;\n    \n    public MiClase(String valor) {\n        this.atributo = valor;\n    }\n}',
            order: 2,
            estimatedTime: '4-5 semanas',
            learningObjectives: [
              'Crear clases y objetos en Java',
              'Implementar encapsulación correctamente',
              'Aplicar herencia y polimorfismo',
              'Usar modificadores de acceso apropiados'
            ],
            prerequisites: ['java_module_1'],
            isLocked: true
          },
          {
            id: 'java_module_3',
            title: 'Colecciones y Manejo de Excepciones',
            description: 'ArrayList, HashMap, manejo de excepciones y entrada/salida',
            content: '<h2>Colecciones y Excepciones</h2><p>Aprende a manejar colecciones de datos y gestionar errores en Java.</p><h3>Contenido:</h3><ul><li>ArrayList y LinkedList</li><li>HashMap y HashSet</li><li>Try-catch-finally</li><li>Tipos de excepciones</li><li>Entrada y salida de datos</li></ul>',
            exercises: [
              {
                id: 'java_ex_3',
                title: 'Trabajando con ArrayList',
                description: 'Manipula una lista de elementos',
                starterCode: 'import java.util.ArrayList;\n\npublic class ListaEjemplo {\n    public static void main(String[] args) {\n        ArrayList<String> lista = new ArrayList<>();\n        // Tu código aquí\n    }\n}',
                solution: 'import java.util.ArrayList;\n\npublic class ListaEjemplo {\n    public static void main(String[] args) {\n        ArrayList<String> lista = new ArrayList<>();\n        lista.add("Java");\n        lista.add("Python");\n        System.out.println(lista.size());\n    }\n}',
                testCases: [
                  {
                    input: '',
                    expectedOutput: '2',
                    description: 'Debe mostrar el tamaño de la lista'
                  }
                ],
                difficulty: 'medium',
                hints: ['Usa add() para agregar elementos', 'size() devuelve el tamaño']
              }
            ],
            starterCode: 'import java.util.*;\n\npublic class Colecciones {\n    public static void main(String[] args) {\n        ArrayList<Integer> numeros = new ArrayList<>();\n        numeros.add(1);\n        numeros.add(2);\n    }\n}',
            order: 3,
            estimatedTime: '4-5 semanas',
            learningObjectives: [
              'Usar colecciones como ArrayList y HashMap',
              'Manejar excepciones con try-catch',
              'Implementar entrada y salida de datos',
              'Aplicar buenas prácticas en manejo de errores'
            ],
            prerequisites: ['java_module_2'],
            isLocked: true
          },
          {
            id: 'java_module_4',
            title: 'Programación Avanzada',
            description: 'Interfaces, clases abstractas, genéricos y programación funcional',
            content: '<h2>Java Avanzado</h2><p>Domina conceptos avanzados de Java para crear aplicaciones robustas y escalables.</p><h3>Contenido:</h3><ul><li>Interfaces y clases abstractas</li><li>Genéricos (Generics)</li><li>Expresiones lambda</li><li>Stream API</li><li>Multithreading básico</li></ul>',
            exercises: [
              {
                id: 'java_ex_4',
                title: 'Implementación de Interfaces',
                description: 'Crea e implementa una interfaz',
                starterCode: 'interface Calculadora {\n    int sumar(int a, int b);\n}\n\nclass MiCalculadora {\n    // Implementa la interfaz\n}',
                solution: 'interface Calculadora {\n    int sumar(int a, int b);\n}\n\nclass MiCalculadora implements Calculadora {\n    public int sumar(int a, int b) {\n        return a + b;\n    }\n}',
                testCases: [
                  {
                    input: '5, 3',
                    expectedOutput: '8',
                    description: 'Debe sumar correctamente'
                  }
                ],
                difficulty: 'hard',
                hints: ['Usa implements para implementar interfaz', 'Sobrescribe todos los métodos']
              }
            ],
            starterCode: 'interface MiInterfaz {\n    void metodo();\n}\n\nclass MiClase implements MiInterfaz {\n    public void metodo() {\n        System.out.println("Implementado");\n    }\n}',
            order: 4,
            estimatedTime: '5-6 semanas',
            learningObjectives: [
              'Crear e implementar interfaces',
              'Usar genéricos para type safety',
              'Aplicar programación funcional con lambdas',
              'Entender conceptos de multithreading'
            ],
            prerequisites: ['java_module_3'],
            isLocked: true
          }
        ],
        difficulty: 'intermediate',
        estimatedDuration: '16-20 semanas',
        prerequisites: [],
        tools: ['JDK', 'Eclipse/IntelliJ', 'Maven', 'Git']
      },
      {
        id: 'cpp',
        name: 'C++',
        description: 'Domina C++, el lenguaje de programación de sistemas más poderoso. Perfecto para desarrollo de alto rendimiento.',
        icon: '🔷',
        modules: [
          {
            id: 'cpp_module_1',
            title: 'Fundamentos de C++',
            description: 'Sintaxis básica, variables, tipos de datos, punteros y referencias',
            content: '<h2>Fundamentos de C++</h2><p>Aprende los conceptos fundamentales de C++, incluyendo sintaxis, tipos de datos y manejo de memoria.</p><h3>Contenido:</h3><ul><li>Sintaxis básica y estructura de programas</li><li>Variables y tipos de datos</li><li>Punteros y referencias</li><li>Entrada y salida con iostream</li></ul>',
            exercises: [
              {
                id: 'cpp_ex_1',
                title: 'Primer Programa C++',
                description: 'Crea tu primer programa con entrada y salida',
                starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Tu código aquí\n    return 0;\n}',
                solution: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "¡Hola, C++!" << endl;\n    return 0;\n}',
                testCases: [
                  {
                    input: '',
                    expectedOutput: '¡Hola, C++!',
                    description: 'Debe imprimir el saludo'
                  }
                ],
                difficulty: 'easy',
                hints: ['Usa cout para imprimir', 'endl agrega nueva línea']
              }
            ],
            starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "¡Hola, C++!" << endl;\n    return 0;\n}',
            order: 1,
            estimatedTime: '3-4 semanas',
            learningObjectives: [
              'Comprender la sintaxis básica de C++',
              'Trabajar con variables y tipos de datos',
              'Entender punteros y referencias',
              'Manejar entrada y salida básica'
            ],
            prerequisites: [],
            isLocked: false
          },
          {
            id: 'cpp_module_2',
            title: 'Programación Orientada a Objetos',
            description: 'Clases, objetos, constructores, destructores y herencia',
            content: '<h2>POO en C++</h2><p>Domina la programación orientada a objetos en C++ con clases, herencia y polimorfismo.</p><h3>Contenido:</h3><ul><li>Clases y objetos</li><li>Constructores y destructores</li><li>Herencia y polimorfismo</li><li>Sobrecarga de operadores</li><li>Funciones virtuales</li></ul>',
            exercises: [
              {
                id: 'cpp_ex_2',
                title: 'Creación de Clases',
                description: 'Define una clase con constructor y métodos',
                starterCode: '#include <iostream>\nusing namespace std;\n\nclass Rectangulo {\n    // Define la clase\n};\n\nint main() {\n    return 0;\n}',
                solution: '#include <iostream>\nusing namespace std;\n\nclass Rectangulo {\nprivate:\n    int ancho, alto;\npublic:\n    Rectangulo(int a, int h) : ancho(a), alto(h) {}\n    int area() { return ancho * alto; }\n};\n\nint main() {\n    Rectangulo r(5, 3);\n    cout << r.area() << endl;\n    return 0;\n}',
                testCases: [
                  {
                    input: '5, 3',
                    expectedOutput: '15',
                    description: 'Debe calcular el área correctamente'
                  }
                ],
                difficulty: 'medium',
                hints: ['Usa constructor con lista de inicialización', 'Define métodos públicos']
              }
            ],
            starterCode: '#include <iostream>\nusing namespace std;\n\nclass MiClase {\nprivate:\n    int valor;\npublic:\n    MiClase(int v) : valor(v) {}\n    int getValor() { return valor; }\n};',
            order: 2,
            estimatedTime: '4-5 semanas',
            learningObjectives: [
              'Crear clases y objetos en C++',
              'Implementar constructores y destructores',
              'Aplicar herencia y polimorfismo',
              'Usar funciones virtuales correctamente'
            ],
            prerequisites: ['cpp_module_1'],
            isLocked: true
          },
          {
            id: 'cpp_module_3',
            title: 'Gestión de Memoria y STL',
            description: 'Manejo dinámico de memoria, punteros inteligentes y Standard Template Library',
            content: '<h2>Memoria y STL</h2><p>Aprende a gestionar memoria dinámicamente y usar la Standard Template Library de C++.</p><h3>Contenido:</h3><ul><li>new y delete</li><li>Punteros inteligentes (smart pointers)</li><li>Contenedores STL (vector, map, set)</li><li>Algoritmos STL</li><li>Iteradores</li></ul>',
            exercises: [
              {
                id: 'cpp_ex_3',
                title: 'Usando STL Vector',
                description: 'Manipula un vector usando métodos STL',
                starterCode: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> numeros;\n    // Tu código aquí\n    return 0;\n}',
                solution: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> numeros;\n    numeros.push_back(1);\n    numeros.push_back(2);\n    numeros.push_back(3);\n    cout << numeros.size() << endl;\n    return 0;\n}',
                testCases: [
                  {
                    input: '',
                    expectedOutput: '3',
                    description: 'Debe mostrar el tamaño del vector'
                  }
                ],
                difficulty: 'medium',
                hints: ['Usa push_back() para agregar elementos', 'size() devuelve el tamaño']
              }
            ],
            starterCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {3, 1, 4, 1, 5};\n    sort(v.begin(), v.end());\n    return 0;\n}',
            order: 3,
            estimatedTime: '5-6 semanas',
            learningObjectives: [
              'Gestionar memoria dinámica correctamente',
              'Usar punteros inteligentes',
              'Dominar contenedores STL',
              'Aplicar algoritmos STL eficientemente'
            ],
            prerequisites: ['cpp_module_2'],
            isLocked: true
          },
          {
            id: 'cpp_module_4',
            title: 'Programación Avanzada',
            description: 'Templates, manejo de excepciones, multithreading y optimización',
            content: '<h2>C++ Avanzado</h2><p>Domina conceptos avanzados de C++ para crear aplicaciones de alto rendimiento.</p><h3>Contenido:</h3><ul><li>Templates y programación genérica</li><li>Manejo de excepciones</li><li>Multithreading con std::thread</li><li>Optimización de código</li><li>Mejores prácticas</li></ul>',
            exercises: [
              {
                id: 'cpp_ex_4',
                title: 'Creación de Templates',
                description: 'Define un template de función genérica',
                starterCode: '#include <iostream>\nusing namespace std;\n\n// Define un template para función max\n\nint main() {\n    return 0;\n}',
                solution: '#include <iostream>\nusing namespace std;\n\ntemplate<typename T>\nT maximo(T a, T b) {\n    return (a > b) ? a : b;\n}\n\nint main() {\n    cout << maximo(5, 3) << endl;\n    cout << maximo(2.5, 1.8) << endl;\n    return 0;\n}',
                testCases: [
                  {
                    input: '5, 3',
                    expectedOutput: '5',
                    description: 'Debe devolver el mayor de dos números'
                  }
                ],
                difficulty: 'hard',
                hints: ['Usa template<typename T>', 'El operador ternario es útil aquí']
              }
            ],
            starterCode: '#include <iostream>\n#include <thread>\nusing namespace std;\n\ntemplate<typename T>\nT suma(T a, T b) {\n    return a + b;\n}\n\nint main() {\n    cout << suma(5, 3) << endl;\n    return 0;\n}',
            order: 4,
            estimatedTime: '6-7 semanas',
            learningObjectives: [
              'Crear y usar templates eficientemente',
              'Manejar excepciones correctamente',
              'Implementar programación concurrente',
              'Optimizar código para rendimiento'
            ],
            prerequisites: ['cpp_module_3'],
            isLocked: true
          }
        ],
        difficulty: 'advanced',
        estimatedDuration: '18-22 semanas',
        prerequisites: [],
        tools: ['GCC/Clang', 'Visual Studio', 'CMake', 'Debugger']
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        description: 'Domina Node.js para desarrollo backend. Crea APIs, servidores web y aplicaciones escalables con JavaScript.',
        icon: '🟢',
        modules: [
          {
            id: 'nodejs_module_1',
            title: 'Fundamentos de Node.js',
            description: 'Introducción a Node.js, NPM, módulos y sistema de archivos',
            content: '<h2>Fundamentos de Node.js</h2><p>Aprende los conceptos básicos de Node.js para desarrollo backend con JavaScript.</p><h3>Contenido:</h3><ul><li>¿Qué es Node.js y V8?</li><li>NPM y gestión de paquetes</li><li>Sistema de módulos (require/import)</li><li>File System y Path</li><li>Event Loop y asincronía</li></ul>',
            exercises: [
              {
                id: 'nodejs_ex_1',
                title: 'Primer Servidor Node.js',
                description: 'Crea un servidor HTTP básico',
                starterCode: 'const http = require("http");\n\n// Crea un servidor básico\nconst server = http.createServer((req, res) => {\n    // Tu código aquí\n});\n\nserver.listen(3000);',
                solution: 'const http = require("http");\n\nconst server = http.createServer((req, res) => {\n    res.writeHead(200, {"Content-Type": "text/plain"});\n    res.end("¡Hola, Node.js!");\n});\n\nserver.listen(3000, () => {\n    console.log("Servidor corriendo en puerto 3000");\n});',
                testCases: [
                  {
                    input: '',
                    expectedOutput: '¡Hola, Node.js!',
                    description: 'Debe responder con el mensaje'
                  }
                ],
                difficulty: 'easy',
                hints: ['Usa res.writeHead() para headers', 'res.end() para enviar respuesta']
              }
            ],
            starterCode: 'const fs = require("fs");\nconst path = require("path");\n\n// Leer un archivo\nfs.readFile("archivo.txt", "utf8", (err, data) => {\n    if (err) throw err;\n    console.log(data);\n});',
            order: 1,
            estimatedTime: '3-4 semanas',
            learningObjectives: [
              'Entender el runtime de Node.js',
              'Manejar módulos y NPM',
              'Trabajar con el sistema de archivos',
              'Comprender la programación asíncrona'
            ],
            prerequisites: [],
            isLocked: false
          },
          {
            id: 'nodejs_module_2',
            title: 'Express.js y APIs REST',
            description: 'Framework Express, routing, middleware y creación de APIs RESTful',
            content: '<h2>Express.js y APIs REST</h2><p>Aprende a crear APIs robustas y escalables usando Express.js.</p><h3>Contenido:</h3><ul><li>Introducción a Express.js</li><li>Routing y parámetros</li><li>Middleware personalizado</li><li>APIs RESTful (GET, POST, PUT, DELETE)</li><li>Manejo de errores</li></ul>',
            exercises: [
              {
                id: 'nodejs_ex_2',
                title: 'API REST con Express',
                description: 'Crea una API básica con rutas CRUD',
                starterCode: 'const express = require("express");\nconst app = express();\n\n// Define rutas aquí\n\napp.listen(3000);',
                solution: 'const express = require("express");\nconst app = express();\n\napp.use(express.json());\n\nlet usuarios = [];\n\napp.get("/usuarios", (req, res) => {\n    res.json(usuarios);\n});\n\napp.post("/usuarios", (req, res) => {\n    usuarios.push(req.body);\n    res.status(201).json(req.body);\n});\n\napp.listen(3000);',
                testCases: [
                  {
                    input: 'GET /usuarios',
                    expectedOutput: '[]',
                    description: 'Debe devolver array vacío inicialmente'
                  }
                ],
                difficulty: 'medium',
                hints: ['Usa express.json() para parsear JSON', 'Define rutas con app.get(), app.post()']
              }
            ],
            starterCode: 'const express = require("express");\nconst app = express();\n\napp.get("/", (req, res) => {\n    res.json({ mensaje: "¡Hola desde Express!" });\n});\n\napp.listen(3000, () => {\n    console.log("Servidor Express en puerto 3000");\n});',
            order: 2,
            estimatedTime: '4-5 semanas',
            learningObjectives: [
              'Crear aplicaciones web con Express.js',
              'Implementar rutas y middleware',
              'Diseñar APIs RESTful',
              'Manejar errores correctamente'
            ],
            prerequisites: ['nodejs_module_1'],
            isLocked: true
          },
          {
            id: 'nodejs_module_3',
            title: 'Bases de Datos y Autenticación',
            description: 'MongoDB, Mongoose, JWT, bcrypt y sistemas de autenticación',
            content: '<h2>Bases de Datos y Autenticación</h2><p>Integra bases de datos y sistemas de autenticación en tus aplicaciones Node.js.</p><h3>Contenido:</h3><ul><li>MongoDB y Mongoose</li><li>Modelos y esquemas</li><li>JWT (JSON Web Tokens)</li><li>Hashing de contraseñas con bcrypt</li><li>Middleware de autenticación</li></ul>',
            exercises: [
              {
                id: 'nodejs_ex_3',
                title: 'Sistema de Autenticación',
                description: 'Implementa registro y login con JWT',
                starterCode: 'const express = require("express");\nconst bcrypt = require("bcrypt");\nconst jwt = require("jsonwebtoken");\n\nconst app = express();\napp.use(express.json());\n\n// Implementa rutas de auth\n\napp.listen(3000);',
                solution: 'const express = require("express");\nconst bcrypt = require("bcrypt");\nconst jwt = require("jsonwebtoken");\n\nconst app = express();\napp.use(express.json());\n\nconst usuarios = [];\n\napp.post("/registro", async (req, res) => {\n    const { email, password } = req.body;\n    const hashedPassword = await bcrypt.hash(password, 10);\n    usuarios.push({ email, password: hashedPassword });\n    res.status(201).json({ mensaje: "Usuario registrado" });\n});\n\napp.listen(3000);',
                testCases: [
                  {
                    input: '{"email": "test@test.com", "password": "123456"}',
                    expectedOutput: '{"mensaje": "Usuario registrado"}',
                    description: 'Debe registrar usuario correctamente'
                  }
                ],
                difficulty: 'hard',
                hints: ['Usa bcrypt.hash() para hashear contraseñas', 'jwt.sign() para crear tokens']
              }
            ],
            starterCode: 'const mongoose = require("mongoose");\n\nconst userSchema = new mongoose.Schema({\n    email: String,\n    password: String\n});\n\nconst User = mongoose.model("User", userSchema);\n\nmodule.exports = User;',
            order: 3,
            estimatedTime: '5-6 semanas',
            learningObjectives: [
              'Integrar MongoDB con Mongoose',
              'Implementar autenticación con JWT',
              'Hashear contraseñas de forma segura',
              'Crear middleware de autorización'
            ],
            prerequisites: ['nodejs_module_2'],
            isLocked: true
          },
          {
            id: 'nodejs_module_4',
            title: 'Aplicaciones Avanzadas y Deployment',
            description: 'WebSockets, testing, optimización, Docker y deployment en producción',
            content: '<h2>Node.js Avanzado</h2><p>Crea aplicaciones Node.js robustas y despliégalas en producción.</p><h3>Contenido:</h3><ul><li>WebSockets con Socket.io</li><li>Testing con Jest</li><li>Optimización y performance</li><li>Docker y containerización</li><li>Deployment (Heroku, AWS, DigitalOcean)</li></ul>',
            exercises: [
              {
                id: 'nodejs_ex_4',
                title: 'Chat en Tiempo Real',
                description: 'Crea un chat usando WebSockets',
                starterCode: 'const express = require("express");\nconst http = require("http");\nconst socketIo = require("socket.io");\n\nconst app = express();\nconst server = http.createServer(app);\nconst io = socketIo(server);\n\n// Implementa chat\n\nserver.listen(3000);',
                solution: 'const express = require("express");\nconst http = require("http");\nconst socketIo = require("socket.io");\n\nconst app = express();\nconst server = http.createServer(app);\nconst io = socketIo(server);\n\nio.on("connection", (socket) => {\n    console.log("Usuario conectado");\n    \n    socket.on("mensaje", (data) => {\n        io.emit("mensaje", data);\n    });\n    \n    socket.on("disconnect", () => {\n        console.log("Usuario desconectado");\n    });\n});\n\nserver.listen(3000);',
                testCases: [
                  {
                    input: 'conexión WebSocket',
                    expectedOutput: 'Usuario conectado',
                    description: 'Debe manejar conexiones WebSocket'
                  }
                ],
                difficulty: 'hard',
                hints: ['Usa io.on("connection") para nuevas conexiones', 'io.emit() envía a todos los clientes']
              }
            ],
            starterCode: 'const express = require("express");\nconst app = express();\n\n// Middleware de logging\napp.use((req, res, next) => {\n    console.log(`${req.method} ${req.path}`);\n    next();\n});\n\napp.get("/", (req, res) => {\n    res.json({ status: "OK" });\n});\n\nmodule.exports = app;',
            order: 4,
            estimatedTime: '6-7 semanas',
            learningObjectives: [
              'Implementar comunicación en tiempo real',
              'Escribir tests para APIs',
              'Optimizar aplicaciones Node.js',
              'Desplegar aplicaciones en producción'
            ],
            prerequisites: ['nodejs_module_3'],
            isLocked: true
          }
        ],
        difficulty: 'intermediate',
        estimatedDuration: '18-22 semanas',
        prerequisites: ['JavaScript básico'],
        tools: ['Node.js', 'NPM', 'Express.js', 'MongoDB', 'Docker']
      },
      {
        id: 'linux',
        name: 'Linux',
        description: 'Domina Linux desde comandos básicos hasta administración de sistemas. Esencial para desarrolladores y administradores.',
        icon: '🐧',
        modules: [
          {
            id: 'linux_module_1',
            title: 'Fundamentos de Linux',
            description: 'Introducción a Linux, terminal, comandos básicos y sistema de archivos',
            content: '<h2>Fundamentos de Linux</h2><p>Aprende los conceptos básicos de Linux y domina la línea de comandos.</p><h3>Contenido:</h3><ul><li>¿Qué es Linux y distribuciones</li><li>Terminal y shell</li><li>Comandos básicos (ls, cd, pwd, mkdir)</li><li>Sistema de archivos y permisos</li><li>Navegación y manipulación de archivos</li></ul>',
            exercises: [
              {
                id: 'linux_ex_1',
                title: 'Navegación Básica',
                description: 'Usa comandos básicos para navegar en el sistema',
                starterCode: '# Navega al directorio home y lista los archivos\n# Tu comando aquí',
                solution: 'cd ~\nls -la\npwd',
                testCases: [
                  {
                    input: '',
                    expectedOutput: '/home/usuario',
                    description: 'Debe mostrar el directorio actual'
                  }
                ],
                difficulty: 'easy',
                hints: ['cd ~ te lleva al home', 'ls -la muestra archivos ocultos', 'pwd muestra directorio actual']
              }
            ],
            starterCode: '# Comandos básicos de Linux\nls -la\ncd /home\npwd\nmkdir mi_directorio\ntouch archivo.txt',
            order: 1,
            estimatedTime: '2-3 semanas',
            learningObjectives: [
              'Navegar eficientemente en el sistema de archivos',
              'Usar comandos básicos de manipulación de archivos',
              'Entender el sistema de permisos',
              'Trabajar con el terminal de forma productiva'
            ],
            prerequisites: [],
            isLocked: false
          },
          {
            id: 'linux_module_2',
            title: 'Administración de Archivos y Procesos',
            description: 'Gestión avanzada de archivos, procesos, usuarios y permisos',
            content: '<h2>Administración de Archivos y Procesos</h2><p>Aprende a administrar archivos, procesos y usuarios en Linux.</p><h3>Contenido:</h3><ul><li>Comandos avanzados (find, grep, awk, sed)</li><li>Gestión de procesos (ps, top, kill)</li><li>Usuarios y grupos</li><li>Permisos avanzados (chmod, chown)</li><li>Compresión y archivos (tar, gzip)</li></ul>',
            exercises: [
              {
                id: 'linux_ex_2',
                title: 'Búsqueda y Filtrado',
                description: 'Usa find y grep para buscar archivos y contenido',
                starterCode: '# Busca archivos .txt en el directorio actual\n# Tu comando aquí',
                solution: 'find . -name "*.txt"\ngrep -r "palabra" .\nps aux | grep python',
                testCases: [
                  {
                    input: 'find . -name "*.txt"',
                    expectedOutput: './archivo.txt',
                    description: 'Debe encontrar archivos .txt'
                  }
                ],
                difficulty: 'medium',
                hints: ['find usa -name para buscar por nombre', 'grep -r busca recursivamente', 'ps aux muestra todos los procesos']
              }
            ],
            starterCode: '# Administración de archivos y procesos\nfind /home -name "*.log"\nps aux | head -10\nchmod 755 archivo.sh\ntar -czf backup.tar.gz directorio/',
            order: 2,
            estimatedTime: '3-4 semanas',
            learningObjectives: [
              'Buscar archivos y contenido eficientemente',
              'Gestionar procesos del sistema',
              'Administrar usuarios y permisos',
              'Crear y extraer archivos comprimidos'
            ],
            prerequisites: ['linux_module_1'],
            isLocked: true
          },
          {
            id: 'linux_module_3',
            title: 'Redes y Servicios',
            description: 'Configuración de red, servicios del sistema, SSH y firewall',
            content: '<h2>Redes y Servicios</h2><p>Aprende a configurar redes, gestionar servicios y asegurar tu sistema Linux.</p><h3>Contenido:</h3><ul><li>Configuración de red (ip, netstat, ss)</li><li>SSH y conexiones remotas</li><li>Servicios del sistema (systemctl)</li><li>Firewall (ufw, iptables)</li><li>Logs del sistema</li></ul>',
            exercises: [
              {
                id: 'linux_ex_3',
                title: 'Gestión de Servicios',
                description: 'Controla servicios del sistema con systemctl',
                starterCode: '# Verifica el estado del servicio ssh\n# Tu comando aquí',
                solution: 'systemctl status ssh\nsystemctl enable nginx\nsudo ufw enable\nss -tuln',
                testCases: [
                  {
                    input: 'systemctl status ssh',
                    expectedOutput: 'active (running)',
                    description: 'Debe mostrar el estado del servicio'
                  }
                ],
                difficulty: 'medium',
                hints: ['systemctl status muestra el estado', 'enable habilita el servicio al inicio', 'ufw es el firewall simplificado']
              }
            ],
            starterCode: '# Redes y servicios\nip addr show\nsystemctl list-units --type=service\nsudo ufw status\njournalctl -u nginx',
            order: 3,
            estimatedTime: '4-5 semanas',
            learningObjectives: [
              'Configurar y diagnosticar redes',
              'Gestionar servicios del sistema',
              'Configurar SSH para acceso remoto',
              'Implementar seguridad básica con firewall'
            ],
            prerequisites: ['linux_module_2'],
            isLocked: true
          },
          {
            id: 'linux_module_4',
            title: 'Scripting y Automatización',
            description: 'Bash scripting, cron jobs, automatización de tareas y DevOps básico',
            content: '<h2>Scripting y Automatización</h2><p>Automatiza tareas y crea scripts para administración eficiente de sistemas Linux.</p><h3>Contenido:</h3><ul><li>Bash scripting avanzado</li><li>Variables y estructuras de control</li><li>Cron jobs y automatización</li><li>Logs y monitoreo</li><li>Introducción a DevOps</li></ul>',
            exercises: [
              {
                id: 'linux_ex_4',
                title: 'Script de Backup',
                description: 'Crea un script para hacer backup automático',
                starterCode: '#!/bin/bash\n# Script de backup\n# Tu código aquí',
                solution: '#!/bin/bash\n\nFECHA=$(date +%Y%m%d)\nORIGEN="/home/usuario/documentos"\nDESTINO="/backup"\n\ntar -czf "$DESTINO/backup_$FECHA.tar.gz" "$ORIGEN"\necho "Backup completado: backup_$FECHA.tar.gz"',
                testCases: [
                  {
                    input: './backup.sh',
                    expectedOutput: 'Backup completado: backup_20241201.tar.gz',
                    description: 'Debe crear backup con fecha'
                  }
                ],
                difficulty: 'hard',
                hints: ['date +%Y%m%d da formato de fecha', 'tar -czf crea archivo comprimido', 'usa variables para rutas']
              }
            ],
            starterCode: '#!/bin/bash\n\n# Script de monitoreo\nUSO_CPU=$(top -bn1 | grep "Cpu(s)" | awk \'{print $2}\')\nUSO_MEMORIA=$(free | grep Mem | awk \'{printf "%.2f", $3/$2 * 100.0}\')\n\necho "CPU: $USO_CPU%"\necho "Memoria: $USO_MEMORIA%"',
            order: 4,
            estimatedTime: '5-6 semanas',
            learningObjectives: [
              'Crear scripts bash complejos',
              'Automatizar tareas con cron',
              'Implementar monitoreo básico',
              'Aplicar conceptos básicos de DevOps'
            ],
            prerequisites: ['linux_module_3'],
            isLocked: true
          }
        ],
        difficulty: 'intermediate',
        estimatedDuration: '14-18 semanas',
        prerequisites: [],
        tools: ['Terminal', 'SSH', 'Vim/Nano', 'Bash', 'Cron']
      }
    ];

    setCourses(initialCourses);
  }, []);

  const handleStartLearning = () => {
    setCurrentView('auth');
  };

  const handleLogin = (username: string, password: string) => {
    const user: User = {
      id: Date.now().toString(),
      username,
      email: `${username}@codexforge.dev`,
      enrolledCourses: [],
      progress: {},
      completedModules: [],
      studyStreak: Math.floor(Math.random() * 30) + 1,
      totalStudyTime: Math.floor(Math.random() * 100) + 10,
      achievements: [
        {
          id: 'first_login',
          title: 'Primer Paso',
          description: 'Has iniciado tu viaje en CodexForge',
          icon: '🚀',
          unlockedAt: new Date().toISOString()
        }
      ]
    };
    setCurrentUser(user);
    setCurrentView('dashboard');
  };

  const handleRegister = (username: string, email: string, password: string) => {
    const user: User = {
      id: Date.now().toString(),
      username,
      email,
      enrolledCourses: [],
      progress: {},
      completedModules: [],
      studyStreak: 1,
      totalStudyTime: 0,
      achievements: [
        {
          id: 'welcome',
          title: 'Bienvenido a CodexForge',
          description: 'Has creado tu cuenta exitosamente',
          icon: '🎉',
          unlockedAt: new Date().toISOString()
        }
      ]
    };
    setCurrentUser(user);
    setCurrentView('dashboard');
  };

  const handleEnrollCourse = (courseId: string) => {
    if (!currentUser) return;
    
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const updatedUser = {
      ...currentUser,
      enrolledCourses: [...currentUser.enrolledCourses, courseId],
      progress: {
        ...currentUser.progress,
        [courseId]: { 
          completedModules: [], 
          totalProgress: 0,
          currentModule: course.modules[0]?.id || null,
          moduleProgress: {}
        }
      }
    };
    setCurrentUser(updatedUser);
  };

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setCurrentView('course');
  };

  const handleSelectModule = (module: Module) => {
    setSelectedModule(module);
    setCurrentView('module');
  };

  const handleStartCoding = (module: Module) => {
    setSelectedModule(module);
    setCurrentView('editor');
  };

  const handleCompleteModule = (moduleId: string) => {
    if (!currentUser || !selectedCourse) return;

    const updatedProgress = { ...currentUser.progress };
    const courseProgress = updatedProgress[selectedCourse.id];
    
    if (courseProgress && !courseProgress.completedModules.includes(moduleId)) {
      courseProgress.completedModules.push(moduleId);
      courseProgress.totalProgress = Math.round((courseProgress.completedModules.length / selectedCourse.modules.length) * 100);
      
      const currentModuleIndex = selectedCourse.modules.findIndex(m => m.id === moduleId);
      const nextModule = selectedCourse.modules[currentModuleIndex + 1];
      if (nextModule) {
        courseProgress.currentModule = nextModule.id;
        nextModule.isLocked = false;
      }
    }

    const updatedUser = {
      ...currentUser,
      progress: updatedProgress,
      completedModules: [...currentUser.completedModules, moduleId],
      totalStudyTime: currentUser.totalStudyTime + 2
    };
    
    setCurrentUser(updatedUser);
  };

  const handleBackToDashboard = () => {
    setSelectedCourse(null);
    setSelectedModule(null);
    setCurrentView('dashboard');
  };

  const handleBackToCourse = () => {
    setSelectedModule(null);
    setCurrentView('course');
  };

  const handleBackToModule = () => {
    setCurrentView('module');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedCourse(null);
    setSelectedModule(null);
    setCurrentView('landing');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen transition-all duration-300">
        <NotificationSystem />
        
        {currentView === 'landing' && (
          <div className="animate-fade-in">
            <LandingPage 
              courses={courses}
              onStartLearning={handleStartLearning}
            />
          </div>
        )}

        {currentView === 'auth' && (
          <div className="animate-slide-in-right">
            <AuthForm 
              onLogin={handleLogin}
              onRegister={handleRegister}
              onBackToLanding={handleBackToLanding}
            />
          </div>
        )}

        {currentView === 'dashboard' && currentUser && (
          <div className="animate-slide-in-left">
            <Dashboard
              user={currentUser}
              courses={courses}
              onSelectCourse={handleSelectCourse}
              onEnrollCourse={handleEnrollCourse}
              onLogout={handleLogout}
            />
          </div>
        )}

        {currentView === 'courses' && (
          <div className="animate-fade-in">
            <CourseList
              courses={courses}
              user={currentUser}
              onSelectCourse={handleSelectCourse}
              onEnrollCourse={handleEnrollCourse}
              onBack={handleBackToDashboard}
            />
          </div>
        )}

        {currentView === 'course' && selectedCourse && (
          <div className="animate-slide-in-up">
            <CourseDashboard
              course={selectedCourse}
              user={currentUser}
              onSelectModule={handleSelectModule}
              onBack={handleBackToDashboard}
            />
          </div>
        )}

        {currentView === 'module' && selectedModule && selectedCourse && (
          <div className="animate-fade-in">
            <ModuleViewer
              module={selectedModule}
              course={selectedCourse}
              user={currentUser}
              onStartCoding={handleStartCoding}
              onCompleteModule={handleCompleteModule}
              onBack={handleBackToCourse}
            />
          </div>
        )}

        {currentView === 'editor' && selectedModule && selectedCourse && (
          <div className="animate-fade-in">
            <CodeEditor
              module={selectedModule}
              course={selectedCourse}
              user={currentUser}
              onCompleteModule={handleCompleteModule}
              onBack={handleBackToModule}
            />
          </div>
        )}
      </div>
    </ThemeProvider>
  );
};

export default App;