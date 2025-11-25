import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopicViewer } from './components/TopicViewer';
import { BookGrid } from './components/BookGrid';
import { Section, TimelineEvent } from './types';
import { SECTION_CONTENT, BOOKS_DATA, TIMELINE_EVENTS } from './constants';
import { X, ZoomIn } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.INTRO);
  const [selectedHistoryEvent, setSelectedHistoryEvent] = useState<TimelineEvent | null>(null);

  const handleNavigate = (section: Section) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection(section);
  };

  // Special render for History to use the timeline + a simpler layout
  const renderContent = () => {
    if (activeSection === Section.HISTORY) {
      return (
        <div className="max-w-5xl mx-auto pt-8 animate-[fadeIn_0.5s_ease-out]">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-scholar-900 mb-4">Ejemplos Bíblicos de Convicción</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Analizando cómo grandes figuras bíblicas y el mismo Jesús usaron la verdad para confrontar el pecado sin aplastar a la persona.
            </p>
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-slate-200 rounded-full hidden md:block"></div>

            <div className="space-y-12 relative">
              {TIMELINE_EVENTS.map((event, index) => (
                <div key={index} className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Date/Marker (Mobile hidden or adjusted) */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-royal-500 rounded-full border-4 border-white shadow-sm z-10 hidden md:block"></div>

                  {/* Image Card */}
                  <div className="w-full md:w-1/2 group">
                    <div 
                      className="relative h-64 w-full overflow-hidden rounded-xl shadow-lg cursor-pointer"
                      onClick={() => setSelectedHistoryEvent(event)}
                    >
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
                      <img 
                        src={event.imageUrl} 
                        alt={event.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute bottom-4 left-4 z-20 text-white">
                         <span className="bg-royal-500 px-2 py-1 text-xs font-bold rounded mb-2 inline-block shadow-sm">{event.year}</span>
                         <h3 className="font-serif font-bold text-xl shadow-black drop-shadow-md">{event.title}</h3>
                      </div>
                      <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-white/90 p-2 rounded-full text-scholar-900 shadow-lg">
                          <ZoomIn size={20} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="w-full md:w-1/2 text-center md:text-left px-4">
                    <h3 className="text-2xl font-bold text-scholar-900 mb-2">{event.title}</h3>
                    <p className="text-slate-600 leading-relaxed mb-4">{event.description}</p>
                    <button 
                      onClick={() => setSelectedHistoryEvent(event)}
                      className="text-royal-600 font-bold text-sm hover:underline uppercase tracking-wide"
                    >
                      Ver Análisis
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // REMOVED: if (activeSection === Section.BOOKS) block. 
    // Now falls through to TopicViewer for Humanismo/Books section to support slide content.

    // Ensure data exists before rendering to avoid errors
    const sectionData = SECTION_CONTENT[activeSection];
    if (!sectionData) return null;

    return <TopicViewer key={activeSection} data={sectionData} onComplete={() => {}} />;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1 ml-20 transition-all duration-300 relative">
        {/* Hero / Header Area */}
        <div className="bg-scholar-900 text-white pt-16 pb-24 px-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-royal-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -ml-10 -mb-10"></div>
          
          <div className="max-w-4xl mx-auto relative z-10">
             <span className="text-royal-500 font-bold tracking-widest uppercase text-sm mb-2 block">Clase 6 (Nov. 24)</span>
             <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
               "Que hablen las Escrituras"
             </h1>
             <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
               El uso de la Biblia para producir convicción de pecado sin condenación humana. Diferenciando entre el "bibliazo" y el bisturí del Espíritu.
             </p>
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 mb-20">
           {renderContent()}
        </div>

      </main>

      {/* Modal for Timeline Details */}
      {selectedHistoryEvent && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-scholar-900/90 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
             <div className="h-48 w-full relative">
                <img 
                  src={selectedHistoryEvent.imageUrl} 
                  alt={selectedHistoryEvent.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-scholar-900/90 to-transparent"></div>
                <button 
                  onClick={() => setSelectedHistoryEvent(null)}
                  className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-white hover:text-scholar-900 transition-all"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="bg-royal-500 px-2 py-1 text-xs font-bold rounded mb-2 inline-block">{selectedHistoryEvent.year}</span>
                  <h2 className="text-3xl font-serif font-bold">{selectedHistoryEvent.title}</h2>
                </div>
             </div>
             <div className="p-8">
                <p className="text-lg text-slate-700 leading-relaxed whitespace-pre-line">
                  {selectedHistoryEvent.details}
                </p>
                <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                  <button 
                    onClick={() => setSelectedHistoryEvent(null)}
                    className="px-6 py-2 bg-scholar-900 text-white rounded-lg hover:bg-scholar-800 transition-colors"
                  >
                    Cerrar
                  </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;