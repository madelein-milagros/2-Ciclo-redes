
import React from 'react';
import CourseCard from './components/CourseCard';
import Checkpoint from './components/Checkpoint';
import { COURSES, CYCLE_CHECKPOINT, COLORS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      {/* Header Section */}
      <header className="py-12 px-6 bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <div 
            className="w-16 h-16 mb-6 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg"
            style={{ backgroundColor: COLORS.accent }}
          >
            R2
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Roadmap <span style={{ color: COLORS.accent }}>Ciclo 2</span>
          </h1>
          <p className="mt-3 text-gray-500 font-medium max-w-md">
            Guía interactiva para la carrera de Redes. Domina la infraestructura, la programación y la ciberseguridad.
          </p>
        </div>
      </header>

      {/* Roadmap Container */}
      <main className="max-w-4xl mx-auto mt-12 px-6 flex flex-col items-center">
        {/* Intro Connector */}
        <div className="w-1 h-12 rounded-t-full" style={{ backgroundColor: COLORS.accent }}></div>

        {/* Course Steps */}
        {COURSES.map((course, index) => (
          <CourseCard 
            key={course.id} 
            course={course} 
            isFirst={index === 0}
            isLast={index === COURSES.length - 1}
          />
        ))}

        {/* Final Checkpoint */}
        <Checkpoint checkpoint={CYCLE_CHECKPOINT} />
      </main>

      {/* Footer */}
      <footer className="mt-24 text-center text-gray-400 text-sm px-6">
        <p>© {new Date().getFullYear()} • Tecsup Networking Academy Roadmap</p>
        <p className="mt-1">Diseñado para la formación de excelencia en redes y comunicaciones.</p>
      </footer>
    </div>
  );
};

export default App;
