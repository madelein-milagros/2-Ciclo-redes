
import React, { useState } from 'react';
import { RoadmapStep } from '../types';
import { COLORS } from '../constants';

interface CourseCardProps {
  course: RoadmapStep;
  isFirst: boolean;
  isLast: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, isFirst, isLast }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative flex flex-col items-center w-full max-w-2xl group">
      {/* Connecting Line (Vertical) */}
      {!isFirst && (
        <div 
          className="w-1 h-12" 
          style={{ backgroundColor: COLORS.accent }}
        ></div>
      )}

      {/* Main Course Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full py-5 px-8 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl active:scale-95 flex items-center justify-between"
        style={{ 
          backgroundColor: COLORS.courseBg, 
          color: 'white',
          border: `2px solid ${COLORS.accent}`
        }}
      >
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 rounded-full border-2 border-white/30 flex items-center justify-center font-bold text-sm">
            {course.id}
          </div>
          <span className="text-lg font-medium tracking-tight text-left">
            {course.title}
          </span>
        </div>
        <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'rotate-0'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Expandable Content */}
      <div 
        className={`overflow-hidden transition-all duration-500 ease-in-out w-full bg-white rounded-xl shadow-inner mt-2 border-2 ${isExpanded ? 'max-h-[1000px] opacity-100 p-6' : 'max-h-0 opacity-0 p-0'}`}
        style={{ borderColor: COLORS.accent }}
      >
        <div className="space-y-6">
          <section>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 flex items-center">
              <span className="mr-2">📘</span> Curso Oficial
            </h4>
            <div className="space-y-3">
              {course.officialCourses.map((oc, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <p className="font-semibold text-gray-800 text-sm mb-2">{oc.name}</p>
                  <a 
                    href={oc.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium transition-colors hover:underline"
                    style={{ color: COLORS.accent }}
                  >
                    <span>🔗 Ver curso en Cisco NetAcad</span>
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 flex items-center">
              <span className="mr-2">🛠️</span> Descripción
            </h4>
            <p className="text-gray-700 leading-relaxed text-sm">
              {course.description}
            </p>
          </section>

          {course.certification && (
            <section className="bg-[#ab022f10] p-4 rounded-lg border-l-4" style={{ borderColor: COLORS.accent }}>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-1 flex items-center" style={{ color: COLORS.accent }}>
                <span className="mr-2">🏆</span> Certificación Asociada
              </h4>
              <p className="text-gray-800 font-medium text-sm">
                {course.certification}
              </p>
            </section>
          )}
        </div>
      </div>

      {/* Path Line to next item if not last */}
      {(isLast || true) && (
        <div 
          className="w-1 h-12" 
          style={{ backgroundColor: COLORS.accent }}
        ></div>
      )}
    </div>
  );
};

export default CourseCard;
