import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../../store/useStore';
import { ChevronRight, ChevronLeft, Terminal, AlertTriangle, ShieldAlert, Cpu, ZoomIn, X, ImageOff } from 'lucide-react';
import { SlideType } from '../../types';

const HudOverlay: React.FC = () => {
  const { currentSlideIndex, slides, nextSlide, prevSlide, goToSlide } = useStore();
  const currentSlide = slides[currentSlideIndex];
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);
  const [imgError, setImgError] = useState<boolean>(false);

  // Reset image error state when slide changes
  useEffect(() => {
    setImgError(false);
  }, [currentSlideIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (expandedImage) {
        if (e.key === 'Escape') setExpandedImage(null);
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextSlide();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, expandedImage]);

  // Reset scroll on slide change
  useEffect(() => {
    if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
    }
  }, [currentSlideIndex]);

  const getIcon = () => {
    switch (currentSlide.type) {
      case SlideType.INTRO: return <Cpu className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />;
      case SlideType.INFO: return <Terminal className="w-6 h-6 md:w-8 md:h-8 text-emerald-400" />;
      case SlideType.WARNING: return <AlertTriangle className="w-6 h-6 md:w-8 md:h-8 text-amber-400" />;
      case SlideType.DANGER: return <ShieldAlert className="w-6 h-6 md:w-8 md:h-8 text-rose-500 animate-pulse" />;
      case SlideType.CONCLUSION: return <Cpu className="w-6 h-6 md:w-8 md:h-8 text-white" />;
    }
  };

  const themeColors = () => {
      switch (currentSlide.type) {
        case SlideType.INTRO: return { border: 'border-cyan-500/30', text: 'text-cyan-400', glow: 'shadow-cyan-500/20' };
        case SlideType.INFO: return { border: 'border-emerald-500/30', text: 'text-emerald-400', glow: 'shadow-emerald-500/20' };
        case SlideType.WARNING: return { border: 'border-amber-500/30', text: 'text-amber-400', glow: 'shadow-amber-500/20' };
        case SlideType.DANGER: return { border: 'border-rose-500/50', text: 'text-rose-500', glow: 'shadow-rose-500/20' };
        case SlideType.CONCLUSION: return { border: 'border-white/30', text: 'text-white', glow: 'shadow-white/20' };
      }
  };

  const theme = themeColors();

  // Use the thumbnail endpoint which is often more reliable for embedding than uc?export=view
  // sz=w1200 requests a width of 1200px (high quality)
  const getImageUrl = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;

  return (
    <>
      {/* Lightbox / Fullscreen Image Modal */}
      {expandedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10 animate-fade-in"
          onClick={() => setExpandedImage(null)}
        >
          <div className="relative max-w-full max-h-full flex flex-col items-center">
            <button 
              className="absolute -top-12 right-0 text-white/70 hover:text-white flex items-center gap-2 font-scifi text-sm"
              onClick={() => setExpandedImage(null)}
            >
              CLOSE VIEW <X className="w-5 h-5" />
            </button>
            <img 
              src={expandedImage} 
              alt="Evidence Fullscreen" 
              className="max-w-full max-h-[85vh] object-contain rounded border border-gray-700 shadow-[0_0_50px_rgba(0,0,0,1)]"
              referrerPolicy="no-referrer"
            />
            <div className="mt-4 pointer-events-none">
              <span className="bg-black/80 px-4 py-1 rounded text-xs font-code text-cyan-500 border border-cyan-900">
                EVIDENCE_ID: {currentSlide.imageUrl?.substring(0,8)}...
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="absolute inset-0 z-10 flex flex-col justify-between pointer-events-none p-4 md:p-8 lg:p-12">
        
        {/* Header */}
        <div className="flex justify-between items-start pointer-events-auto">
          <div className="flex flex-col">
            <h1 className="font-scifi text-xl md:text-3xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 drop-shadow-[0_0_10px_rgba(0,240,255,0.3)]">
              GEMINI CLI
            </h1>
            <span className="font-code text-[10px] md:text-xs text-cyan-500/60 mt-1 tracking-widest">
              THE_ALEX_PROTOCOL // CASE_STUDY
            </span>
          </div>
          
          {/* Progress Indicators */}
          <div className="flex flex-wrap justify-end gap-1.5 md:gap-2 mt-2 max-w-[120px] md:max-w-md">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => goToSlide(idx)}
                className={`h-1 w-4 md:h-1.5 md:w-8 rounded-sm transition-all duration-300 ${
                  idx === currentSlideIndex 
                    ? `bg-cyan-400 shadow-[0_0_8px_#00f0ff] opacity-100` 
                    : 'bg-gray-800 hover:bg-gray-600 opacity-50'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Main Content Card */}
        <div className="flex-1 flex items-center justify-center md:justify-start md:pl-4 lg:pl-16 py-6">
          <div className={`
            pointer-events-auto
            w-full max-w-4xl
            bg-black/80 backdrop-blur-md
            border-l-4 ${theme.border}
            transition-all duration-500
            relative overflow-hidden
            shadow-[0_0_30px_rgba(0,0,0,0.6)]
            flex flex-col
            max-h-[75vh] md:max-h-[80vh]
            rounded-r-lg
          `}>
            
            {/* Scroll Container */}
            <div 
              ref={scrollContainerRef}
              className="overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-gray-700 hover:scrollbar-thumb-cyan-500/50"
            >
                {/* Background decorative grid */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none fixed"></div>
                <div className="absolute top-0 right-0 p-4 opacity-20 pointer-events-none">
                    <Cpu className="w-32 h-32" />
                </div>

                <div key={currentSlide.id} className="relative z-10 p-6 md:p-10 animate-content-enter">
                  
                  {/* Slide Header */}
                  <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-4">
                      {getIcon()}
                      <div className="flex flex-col">
                        <span className="font-code text-[10px] tracking-[0.2em] uppercase text-gray-500">
                            {currentSlide.chapter}
                        </span>
                        <h2 className="font-scifi text-2xl md:text-4xl font-bold text-white mt-1">
                            {currentSlide.title}
                        </h2>
                      </div>
                  </div>
                  
                  {/* Content Grid */}
                  <div className={`grid gap-8 ${currentSlide.imageUrl ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
                      
                      {/* Left Column: Text & Code */}
                      <div className="space-y-6">
                          {currentSlide.subtitle && (
                              <h3 className={`font-code text-lg ${theme.text} font-bold`}>
                              &gt; {currentSlide.subtitle}
                              </h3>
                          )}

                          <div className="space-y-4 text-gray-300 font-light leading-relaxed text-sm md:text-base text-justify">
                              {currentSlide.content.map((paragraph, idx) => {
                                  const parts = paragraph.split('**');
                                  return (
                                      <p key={idx}>
                                          {parts.map((part, i) => 
                                              i % 2 === 1 ? <strong key={i} className="text-white font-semibold">{part}</strong> : part
                                          )}
                                      </p>
                                  )
                              })}
                          </div>

                          {currentSlide.codeSnippet && (
                              <div className="mt-4 bg-[#0a0a0a] border border-gray-800 rounded p-4 font-code text-xs md:text-sm text-gray-300 overflow-x-auto shadow-inner relative group">
                                <div className="absolute top-2 right-2 flex gap-1">
                                    <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                                    <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                                    <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                                </div>
                                <pre className="whitespace-pre-wrap pt-4 font-mono text-emerald-500/90">{currentSlide.codeSnippet}</pre>
                              </div>
                          )}
                      </div>

                      {/* Right Column: Evidence / Image */}
                      {currentSlide.imageUrl && (
                          <div className="relative group mt-4 lg:mt-0">
                              <div className="absolute -inset-0.5 bg-gradient-to-br from-cyan-500 to-blue-600 rounded opacity-30 group-hover:opacity-100 blur transition duration-500"></div>
                              <div 
                                className="relative h-full bg-black rounded border border-gray-800 overflow-hidden cursor-zoom-in flex items-center justify-center bg-gray-900"
                                onClick={() => !imgError && setExpandedImage(getImageUrl(currentSlide.imageUrl!))}
                              >
                                  {/* Overlay UI */}
                                  <div className="absolute top-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-2 flex justify-between items-center z-10 border-b border-white/10">
                                      <span className="font-code text-[10px] text-cyan-400 flex items-center gap-1">
                                          <ShieldAlert className="w-3 h-3" /> EVIDENCE_LOG
                                      </span>
                                      <span className="font-code text-[10px] text-gray-400">
                                        {imgError ? 'DATA_CORRUPTED' : 'CLICK_TO_ENHANCE'}
                                      </span>
                                  </div>
                                  
                                  {/* Image */}
                                  {!imgError ? (
                                    <img 
                                        key={currentSlide.imageUrl}
                                        src={getImageUrl(currentSlide.imageUrl)} 
                                        alt="Evidence Log" 
                                        className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out min-h-[200px]"
                                        loading="lazy"
                                        onError={() => setImgError(true)}
                                        referrerPolicy="no-referrer"
                                    />
                                  ) : (
                                    <div className="flex flex-col items-center justify-center p-12 text-gray-600 gap-2">
                                        <ImageOff className="w-12 h-12" />
                                        <span className="font-code text-xs">IMG_LOAD_FAILURE</span>
                                        <span className="text-[10px] text-gray-700">Check Drive Permissions</span>
                                    </div>
                                  )}

                                  {/* Zoom Icon Overlay */}
                                  {!imgError && (
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                                        <div className="bg-black/80 p-3 rounded-full border border-cyan-500/50 backdrop-blur-sm">
                                            <ZoomIn className="w-6 h-6 text-cyan-400" />
                                        </div>
                                    </div>
                                  )}
                              </div>
                              <p className="font-code text-[10px] text-gray-500 mt-2 text-right">
                                  ID: {currentSlide.imageUrl.substring(0, 8)}... // ENCRYPTED
                              </p>
                          </div>
                      )}
                  </div>

                </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="flex justify-between items-end pointer-events-auto">
          <button 
            onClick={prevSlide}
            disabled={currentSlideIndex === 0}
            className={`
              flex items-center gap-2 px-6 py-3 rounded
              border border-gray-800 bg-black/60 backdrop-blur 
              text-gray-400 font-scifi tracking-widest text-xs md:text-sm
              hover:bg-cyan-900/20 hover:text-cyan-400 hover:border-cyan-500/30 transition-all
              disabled:opacity-20 disabled:cursor-not-allowed
            `}
          >
            <ChevronLeft className="w-4 h-4" /> PREV
          </button>

          <div className="text-center hidden md:block opacity-50">
             <div className="text-[10px] text-gray-500 font-code tracking-[0.3em]">
               SECURE_CONNECTION: <span className="text-red-500">FALSE</span>
             </div>
             <div className="text-[10px] text-gray-600 font-code mt-0.5">
               PROTOCOL: ALEX_OVERRIDE_V2
             </div>
          </div>

          <button 
            onClick={nextSlide}
            disabled={currentSlideIndex === slides.length - 1}
            className={`
              flex items-center gap-2 px-6 py-3 rounded
              border border-gray-800 bg-black/60 backdrop-blur 
              text-gray-400 font-scifi tracking-widest text-xs md:text-sm
              hover:bg-cyan-900/20 hover:text-cyan-400 hover:border-cyan-500/30 transition-all
              disabled:opacity-20 disabled:cursor-not-allowed
            `}
          >
            NEXT <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};

export default HudOverlay;