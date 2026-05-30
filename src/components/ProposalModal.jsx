import React from 'react';
import { X, MapPin, Phone, Mail } from 'lucide-react';

export const ProposalModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-[2rem] p-6 lg:p-10 shadow-2xl max-w-3xl w-full relative my-8 animate-scale-up">
        
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl font-black text-slate-900">Қазығұрт аудандық білім бөліміне ұсыныс</h2>
          <p className="text-sm text-slate-500 mt-2">Жобаны нәтижелі іске асырудың мемлекеттік қолдау тетіктері</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="p-5 bg-indigo-50/60 rounded-2xl border border-indigo-100">
            <h3 className="font-bold text-indigo-900 mb-2">Қаржыландыру сұранысы:</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Орталық жұмысын бастау үшін арнайы ғимарат бөлу, материалдық-техникалық базаны бекіту және мұғалімдердің еңбекақы қорын реттеу ұсынылады.
            </p>
          </div>
          <div className="p-5 bg-emerald-50/60 rounded-2xl border border-emerald-100">
            <h3 className="font-bold text-emerald-900 mb-2">Әлеуметтік тиімділігі:</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Мемлекеттік әлеуметтік тапсырыс аясында ауыл балаларын, көпбалалы және әлеуметтік аз қамтылған отбасыларды тегін біліммен қамтитын бағдарлама енгізіледі.
            </p>
          </div>
        </div>

        <blockquote className="border-l-4 border-indigo-600 bg-slate-50 p-4 rounded-r-xl my-6 text-slate-700 italic text-sm sm:text-base">
          «Бұл жоба — тек қосымша білім беру орталығы емес. Бұл — ауыл баласының болашағына, оның интеллектуалдық дамуы мен цифрлық сауаттылығына салынатын ең тиімді инвестиция.»
        </blockquote>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Байланыс ақпараттары</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4 text-slate-600 text-sm">
            <span className="flex items-center gap-1.5"><MapPin size={16} className="text-indigo-600" /> Түркістан облысы, Қазығұрт ауданы</span>
            <span className="flex items-center gap-1.5"><Phone size={16} className="text-indigo-600" /> +7 (705) 692-7222</span>
            <span className="flex items-center gap-1.5"><Mail size={16} className="text-indigo-600" /> info@qazyqurt-stem.kz</span>
          </div>
        </div>
      </div>
    </div>
  );
};