import React, { useState } from 'react';
import { X } from 'lucide-react';

export const Gallery = ({ items }) => {
    const [selected, setSelected] = useState(null);

    return (
        <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
                {items.map((img, i) => (
                    <div
                        key={i}
                        onClick={() => setSelected(img)}
                        className={`group relative overflow-hidden rounded-[2rem] border border-slate-200/60 bg-slate-100 cursor-pointer ${i === 0 || i === 5 ? 'md:col-span-2 md:row-span-2' : ''
                            }`}
                    >
                        <img src={img.src} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-6">
                            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">{img.tag}</span>
                            <h4 className="text-base font-bold text-white">{img.title}</h4>
                            <p className="text-xs text-slate-300 mt-1 opacity-0 group-hover:opacity-100 transition-all duration-300">{img.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {selected && (
                <div className="fixed inset-0 z-[200] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in" onClick={() => setSelected(null)}>
                    <button className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors">
                        <X size={24} />
                    </button>
                    <div className="relative max-w-5xl max-h-[85vh] overflow-hidden rounded-2xl bg-slate-900 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <img src={selected.src} alt="" className="w-full h-auto max-h-[85vh] object-contain mx-auto" />
                    </div>
                </div>
            )}

        </div>
    );
};