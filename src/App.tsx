import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useTransform, 
  useSpring,
  useInView
} from 'motion/react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Heart, 
  BookOpen, 
  Award, 
  Target, 
  Users, 
  ArrowRight, 
  Mail, 
  Download,
  Laptop,
  Quote,
  Sparkles,
  GraduationCap,
  Briefcase,
  Globe,
  Utensils,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { ESSAY_CONTENT, INTERESTS, IMAGES, ESSAY_CHAPTERS } from './constants';

// --- Components ---

const SectionTitle = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-16 text-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-block"
    >
      <span className={`text-xs font-bold tracking-[0.3em] uppercase ${light ? 'text-white/60' : 'text-slate-400'}`}>
        {subtitle}
      </span>
      <h2 className={`text-3xl md:text-5xl mt-4 mb-6 ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      <div className={`h-1.5 w-24 mx-auto rounded-full ${light ? 'bg-white/30' : 'bg-blue-600/20'}`}>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className={`h-full rounded-full ${light ? 'bg-white' : 'bg-blue-600'}`}
        />
      </div>
    </motion.div>
  </div>
);

const FloatingElement = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    animate={{ 
      y: [0, -15, 0],
      rotate: [0, 2, 0]
    }}
    transition={{ 
      duration: 5, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay 
    }}
    className={className}
  >
    {children}
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showEnterButton, setShowEnterButton] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setShowEnterButton(true);
          return 100;
        }
        return prev + 1.2;
      });
    }, 30);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'historia', label: 'Historia' },
    { id: 'propósito', label: 'Propósito' },
    { id: 'intereses', label: 'Intereses' },
    { id: 'ensayo', label: 'Ensayo' },
  ];

  return (
    <div className="relative grainy">
      <AnimatePresence>
        {!isLoaded && (
          <motion.div 
            key="splash"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0A] text-white overflow-hidden"
          >
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div 
                animate={{ 
                  scale: [1, 1.4, 1],
                  opacity: [0.1, 0.3, 0.1],
                  rotate: [0, 90, 180]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-rose-600/20 blur-[180px] rounded-full" 
              />
              <motion.div 
                animate={{ 
                  scale: [1.4, 1, 1.4],
                  opacity: [0.1, 0.3, 0.1],
                  rotate: [180, 90, 0]
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-indigo-600/20 blur-[180px] rounded-full" 
              />
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.05, 0.15, 0.05],
                  x: [-50, 50, -50]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-blue-400/10 blur-[200px] rounded-full" 
              />
              
              {/* Floating aesthetic lines */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ 
                    opacity: [0, 0.2, 0],
                    x: ['-100%', '200%'],
                    y: [i * 150, i * 150 + 100]
                  }}
                  transition={{ 
                    duration: 12 + i * 2, 
                    repeat: Infinity, 
                    delay: i * 1.2,
                    ease: "linear" 
                  }}
                  className="absolute h-px w-96 bg-gradient-to-r from-transparent via-white to-transparent"
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10 text-center px-6 w-full max-w-5xl"
            >
              <div className="relative inline-block mb-16">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                  className="absolute -inset-12 border border-white/5 rounded-full"
                />
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 2, delay: 0.7, ease: "easeOut" }}
                  className="absolute -inset-24 border border-white/5 rounded-full"
                />
                
                <div className="relative">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="absolute -top-10 -left-10 text-blue-500/30"
                  >
                    <Sparkles size={60} strokeWidth={1} />
                  </motion.div>
                  
                  <h1 className="text-5xl md:text-8xl font-serif mb-4 tracking-tighter leading-none">
                    Juan David <br />
                    <span className="text-blue-400 italic font-light">Florez Gomez</span>
                  </h1>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="absolute -bottom-10 -right-10 text-rose-500/30"
                  >
                    <Heart size={60} strokeWidth={1} />
                  </motion.div>
                </div>
              </div>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-xs md:text-sm font-mono tracking-[0.8em] uppercase text-white/40 mb-24"
              >
                Resiliencia • Educación • Transformación
              </motion.p>
              
              <div className="max-w-md mx-auto">
                <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden relative mb-10">
                  <motion.div 
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-600 via-indigo-400 to-rose-400"
                    style={{ width: `${loadingProgress}%` }}
                  />
                </div>
                
                <div className="h-32 flex items-center justify-center">
                  {!showEnterButton ? (
                    <div className="flex flex-col items-center gap-6">
                      <div className="flex justify-center text-[11px] font-mono text-white/40 uppercase tracking-[0.5em]">
                        <span className="flex items-center gap-4">
                          <motion.span 
                            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} 
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                          />
                          Cargando Universo {Math.round(loadingProgress)}%
                        </span>
                      </div>
                    </div>
                  ) : (
                    <motion.button
                      initial={{ opacity: 0, y: 30, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsLoaded(true)}
                      className="group relative px-16 py-6 overflow-hidden rounded-full font-bold uppercase tracking-[0.3em] text-xs transition-all"
                    >
                      <div className="absolute inset-0 bg-white group-hover:bg-blue-600 transition-colors" />
                      <span className="relative z-10 text-black group-hover:text-white transition-colors">
                        Entrar al Portafolio
                      </span>
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-white/20" />
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-6"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between glass-card px-8 py-4 rounded-full">
          <button 
            onClick={() => scrollTo('inicio')}
            className="text-2xl font-serif font-bold tracking-tighter hover:text-blue-600 transition-colors"
          >
            JD.
          </button>

          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-blue-600 transition-colors">
              Contacto
            </button>
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center space-y-10"
          >
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-5xl font-serif hover:text-blue-600 transition-colors tracking-tighter"
              >
                {link.label}
              </button>
            ))}
            <button className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold uppercase tracking-widest text-sm">
              Contactar
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1.5 bg-blue-600 z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* --- Sections --- */}

      {/* Hero Section */}
      <section id="inicio" className="min-h-screen flex flex-col items-center justify-center relative px-6 pt-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-[5%] left-[10%] w-[50%] h-[50%] bg-rose-100/30 blur-[130px] rounded-full animate-pulse" />
          <div className="absolute bottom-[5%] right-[10%] w-[50%] h-[50%] bg-blue-100/30 blur-[130px] rounded-full animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-indigo-50/20 blur-[160px] rounded-full" />
          <div className="absolute top-[20%] right-[15%] w-[30%] h-[30%] bg-amber-50/30 blur-[100px] rounded-full" />
          
          {/* Decorative floating shapes */}
          <FloatingElement className="absolute top-1/4 left-10 text-rose-200/60 hidden lg:block" delay={0}>
            <Sparkles size={140} strokeWidth={0.3} />
          </FloatingElement>
          <FloatingElement className="absolute bottom-1/4 right-10 text-blue-200/60 hidden lg:block" delay={1}>
            <Globe size={180} strokeWidth={0.3} />
          </FloatingElement>
          <FloatingElement className="absolute top-1/3 right-1/4 text-purple-200/40 hidden lg:block" delay={2}>
            <Heart size={100} strokeWidth={0.3} />
          </FloatingElement>
        </div>

        <div className="max-w-7xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 inline-flex items-center gap-4 px-8 py-3 rounded-full bg-white/40 backdrop-blur-xl border border-white/60 shadow-sm"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400 animate-ping" />
            <span className="text-[11px] font-black tracking-[0.5em] uppercase text-slate-600">
              Candidato Beca Ecopetrol 2026
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-[9rem] font-serif mb-12 tracking-tighter leading-[0.75] gradient-text"
          >
            Sueños <br />
            <span className="italic font-light text-blue-500/60">que Transforman</span> <br />
            Realidades
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-5xl text-slate-400 max-w-5xl mx-auto mb-24 text-balance leading-[1.1] font-light"
          >
            "El conocimiento es la brújula que guía mi camino hacia un futuro de impacto." <br />
            <span className="text-slate-700 font-normal">Una narrativa de superación, identidad y compromiso.</span>
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-12"
          >
            <button 
              onClick={() => scrollTo('ensayo')}
              className="px-16 py-8 bg-slate-900 text-white rounded-full font-bold hover:bg-blue-600 transition-all hover:scale-105 flex items-center gap-5 group shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)]"
            >
              <span className="text-lg">Explorar mi Ensayo</span>
              <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
            </button>
            <button 
              onClick={() => scrollTo('historia')}
              className="px-16 py-8 bg-white/60 backdrop-blur-xl text-slate-900 border border-white/80 rounded-full font-bold hover:bg-white transition-all hover:scale-105 shadow-2xl shadow-slate-200/50"
            >
              <span className="text-lg">Conoce mi Historia</span>
            </button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-slate-300"
        >
          <div className="w-px h-32 bg-gradient-to-b from-slate-300 via-slate-200 to-transparent mx-auto mb-6" />
          <ChevronDown className="w-10 h-10 opacity-50" />
        </motion.div>
      </section>

      {/* Essay Section (The Narrative Thread) */}
      <section id="ensayo" className="py-60 px-6 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Mi Narrativa" subtitle="Ensayo Completo" />
          
          <div className="space-y-60">
            {ESSAY_CHAPTERS.map((chapter, index) => {
              const Icon = { Users, GraduationCap, Heart, Target, ShieldCheck }[chapter.icon] || Sparkles;
              const isEven = index % 2 === 0;
              const chapterNum = (index + 1).toString().padStart(2, '0');
              
              return (
                <div key={chapter.id} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-32 items-center relative`}>
                  <div className="chapter-number">{chapterNum}</div>
                  
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:w-1/2 space-y-12 relative z-10"
                  >
                    <div className={`inline-flex items-center gap-5 px-8 py-3 rounded-full border ${chapter.accent} shadow-sm`}>
                      <Icon className="w-6 h-6" />
                      <span className="text-[11px] font-black uppercase tracking-[0.4em]">{chapter.subtitle}</span>
                    </div>
                    
                    <h3 className="text-4xl md:text-6xl tracking-tighter leading-[0.85] text-slate-900 title-decoration">
                      {chapter.title}
                    </h3>
                    
                    <div className="essay-content space-y-10">
                      <p className="first-letter:text-6xl first-letter:font-serif first-letter:mr-6 first-letter:float-left first-letter:text-slate-900 first-letter:leading-[0.8]">
                        {chapter.content}
                      </p>
                      {chapter.details.map((detail, i) => (
                        <p key={i}>{detail}</p>
                      ))}
                    </div>

                    {index === ESSAY_CHAPTERS.length - 1 && (
                      <div className="pt-12 flex flex-wrap gap-6">
                        <button className="px-12 py-6 bg-slate-900 text-white rounded-full font-bold hover:bg-blue-600 transition-all flex items-center gap-4 group">
                          <Download className="w-6 h-6" />
                          <span>Descargar Ensayo PDF</span>
                        </button>
                        <button className="px-12 py-6 bg-blue-50 text-blue-600 rounded-full font-bold hover:bg-blue-100 transition-all">
                          Compartir Historia
                        </button>
                      </div>
                    )}
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="lg:w-1/2 relative"
                  >
                    <div className={`aspect-[3/4] rounded-[3rem] ${chapter.accent.split(' ')[0]} relative overflow-hidden group shadow-2xl max-w-md mx-auto lg:mx-0`}>
                      <img 
                        src={`https://picsum.photos/seed/${chapter.id}/1200/1500`} 
                        alt={chapter.title}
                        className="w-full h-full object-cover mix-blend-multiply opacity-70 group-hover:scale-110 transition-transform duration-1000"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon className="w-48 h-48 text-white/40 group-hover:scale-125 transition-transform duration-700" strokeWidth={0.3} />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    
                    {/* Decorative elements */}
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className={`absolute -top-12 -right-12 w-40 h-40 rounded-full border border-dashed ${chapter.accent.split(' ')[1]} opacity-20`} 
                    />
                    <div className={`absolute -bottom-16 -left-16 w-64 h-64 rounded-full ${chapter.accent.split(' ')[0]} blur-[100px] opacity-40`} />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements Section (Redesigned as Bento) */}
      <section id="historia" className="py-40 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Logros y Reconocimientos" subtitle="Mi Trayectoria" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ESSAY_CONTENT.achievements.map((achievement, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bento-item p-12 flex flex-col justify-between group ${
                  i === 2 ? 'lg:col-span-2 pastel-gradient-1' : 
                  i === 3 ? 'lg:col-span-1 pastel-gradient-2' : 'bg-white'
                }`}
              >
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-white/80 backdrop-blur-sm flex items-center justify-center mb-10 shadow-sm group-hover:scale-110 transition-transform">
                    <Award className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-3xl font-serif mb-6 text-slate-900">{achievement.title}</h3>
                  <p className="text-slate-500 text-lg font-light leading-relaxed">{achievement.description}</p>
                </div>
                <div className="mt-10 flex items-center gap-3 text-blue-600 font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Ver detalles <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3 p-16 rounded-[4rem] bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
              <div className="relative z-10 space-y-6 max-w-2xl">
                <h3 className="text-3xl md:text-5xl font-serif tracking-tighter">Compromiso con la Excelencia</h3>
                <p className="text-white/60 text-xl font-light leading-relaxed">
                  Cada reconocimiento es un recordatorio de que el esfuerzo constante y la pasión por aprender son las llaves que abren cualquier puerta.
                </p>
              </div>
              <button className="relative z-10 px-12 py-6 bg-white text-slate-900 rounded-full font-bold hover:bg-blue-500 hover:text-white transition-all">
                Descargar CV
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section id="intereses" className="py-40 px-6 bg-[#FDFCF8] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#2563eb 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <SectionTitle title="Pasiones y Visión" subtitle="Lo que me mueve" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {INTERESTS.map((interest, i) => {
              const Icon = { GraduationCap, Laptop, Utensils, Briefcase, Heart }[interest.icon] || Sparkles;
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bento-item p-12 group"
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${interest.color} bg-opacity-10`}>
                    <Icon className={`w-8 h-8 ${interest.color.replace('bg-', 'text-')}`} />
                  </div>
                  <h3 className="text-3xl font-serif mb-6 group-hover:text-blue-600 transition-colors tracking-tight">{interest.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-lg font-light">{interest.description}</p>
                  
                  <div className="mt-10 pt-10 border-t border-slate-50 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center text-blue-600 font-bold text-sm gap-3 translate-y-4 group-hover:translate-y-0">
                    Explorar visión <ArrowRight className="w-5 h-5" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Academic Highlight */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 p-12 md:p-24 bg-white rounded-[4rem] border border-slate-100 shadow-2xl flex flex-col lg:flex-row items-center gap-24 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600" />
            
            <div className="lg:w-1/2 space-y-10 relative z-10">
              <div className="inline-flex items-center gap-3 px-5 py-2 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                <GraduationCap className="w-4 h-4" />
                Meta Académica
              </div>
              <h3 className="text-4xl md:text-6xl font-serif text-slate-900 tracking-tighter leading-[0.9]">
                Universidad <br /> de La Sabana
              </h3>
              <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-light italic">
                {ESSAY_CONTENT.academicInterests}
              </p>
              <div className="flex flex-wrap gap-4 pt-6">
                {['Humanismo', 'Excelencia', 'Liderazgo', 'Ética'].map(tag => (
                  <span key={tag} className="px-6 py-2.5 bg-slate-50 text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-default">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2 grid grid-cols-2 gap-8 relative">
              <div className="absolute inset-0 bg-blue-600/5 blur-[100px] rounded-full -z-10" />
              <motion.div 
                whileHover={{ scale: 1.05, rotate: -3 }}
                className="aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl oval-mask"
              >
                <img src="https://picsum.photos/seed/sabana/800/800" alt="Universidad" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 3 }}
                className="aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl mt-16 oval-mask"
              >
                <img src="https://picsum.photos/seed/study/800/800" alt="Estudio" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Footer */}
      <footer className="py-40 px-6 bg-[#0A0A0A] text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-24 relative z-10">
          <div className="space-y-12 max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-serif tracking-tighter leading-[0.85]">
              Juan David <br /> 
              <span className="text-blue-500 italic font-light">Florez Gomez</span>
            </h2>
            <p className="text-white/40 text-xl md:text-2xl font-light leading-relaxed italic">
              "El éxito no es el final, el fracaso no es fatal: es el coraje para continuar lo que cuenta."
            </p>
            
            <div className="flex flex-wrap gap-12 pt-8">
              <div>
                <p className="text-[10px] font-black tracking-[0.4em] uppercase text-white/20 mb-4">Ubicación</p>
                <p className="text-lg font-serif">Colombia</p>
              </div>
              <div>
                <p className="text-[10px] font-black tracking-[0.4em] uppercase text-white/20 mb-4">Contacto</p>
                <a href="mailto:juanlok870@gmail.com" className="text-lg font-serif hover:text-blue-400 transition-colors underline underline-offset-8 decoration-white/10">juanlok870@gmail.com</a>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-16 w-full md:w-auto">
            <div className="flex gap-10">
              <a href="mailto:juanlok870@gmail.com" className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all group">
                <Mail className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </a>
              <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all cursor-pointer group">
                <Globe className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            
            <div className="text-center md:text-right space-y-4">
              <p className="text-white/20 text-[10px] font-mono uppercase tracking-[0.6em]">
                &copy; 2026 • Diseñado con propósito
              </p>
              <div className="h-px w-24 bg-white/10 ml-auto hidden md:block" />
              <p className="text-white/10 text-[8px] font-mono uppercase tracking-[0.4em]">
                Juan David Florez Gomez - Beca Ecopetrol
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
