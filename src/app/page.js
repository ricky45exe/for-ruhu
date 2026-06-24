'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import { Heart, ChevronDown, Music, Play, Pause, ExternalLink, Calendar, Award, Star, Eye, X, BookOpen, Smile, UserCheck, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';
import Image from 'next/image';

// Custom Typewriter Component for section 1 and loading sequence
function Typewriter({ texts, onComplete, delayBetween = 2500, typingSpeed = 50 }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let timer;
    if (currentIdx < texts.length) {
      const fullText = texts[currentIdx];
      let charIdx = 0;
      setIsTyping(true);
      setCurrentText('');

      const interval = setInterval(() => {
        if (charIdx < fullText.length) {
          setCurrentText((prev) => prev + fullText.charAt(charIdx));
          charIdx++;
        } else {
          clearInterval(interval);
          setIsTyping(false);
          timer = setTimeout(() => {
            if (currentIdx === texts.length - 1) {
              if (onComplete) onComplete();
            } else {
              setCurrentIdx((prev) => prev + 1);
            }
          }, delayBetween);
        }
      }, typingSpeed);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [currentIdx, texts, delayBetween, typingSpeed, onComplete]);

  return (
    <div className="min-h-[80px] flex items-center justify-center">
      <motion.p
        key={currentIdx}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.5 }}
        className="text-2xl md:text-4xl lg:text-5xl font-serif text-center px-4 leading-relaxed font-light tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400"
      >
        {currentText}
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block w-[3px] h-[30px] md:h-[42px] bg-accent-pink ml-2 align-middle"
        />
      </motion.p>
    </div>
  );
}

// Particle field helper
const StarField = () => {
  const [stars, setStars] = useState([]);
  useEffect(() => {
    const generated = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 4 + 3,
    }));
    setStars(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-white rounded-full opacity-30"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{
            opacity: [0.1, 0.8, 0.1],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [introStep, setIntroStep] = useState(0); // 0 = typing intro, 1 = show button, 2 = explore main
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxImg, setLightboxImg] = useState(null);

  // References for smooth scroll
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);
  const section4Ref = useRef(null);
  const section5Ref = useRef(null);
  const section6Ref = useRef(null);
  const section7Ref = useRef(null);
  const section8Ref = useRef(null);
  const section9Ref = useRef(null);

  const images = [
    { src: "/images/image1.jpg", caption: "Moments I still carry." },
    { src: "/images/image2.jpg", caption: "The days I took for granted." },
    { src: "/images/image3.jpg", caption: "The memories I never stopped loving." },
    { src: "/images/image4.jpg", caption: "The chapters that changed me." },
    { src: "/images/image5.jpg", caption: "Where we were at our happiest." },
  ];

  const lessons = [
    { title: "Loyalty", desc: "You taught me what it means to be fully present, prioritizing those who prioritize you, and standing firm through everything.", icon: UserCheck, color: "from-blue-500/20 to-indigo-500/20" },
    { title: "Patience", desc: "You showed me how to slow down, look past impulsive reactions, and listen with a calm heart when storms gather.", icon: Calendar, color: "from-purple-500/20 to-indigo-500/20" },
    { title: "Loyalty & Care", desc: "You taught me that real devotion lies in quiet, selfless actions, not grand gestures, showing affection daily.", icon: Smile, color: "from-rose-500/20 to-pink-500/20" },
    { title: "What Home Feels Like", desc: "For the first time, I realized home isn't a coordinate or a building; it was the comforting warmth when I sat beside you.", icon: Heart, color: "from-red-500/20 to-orange-500/20" },
    { title: "The Weight of Careless Words", desc: "You taught me, through painful silence, how deeply words slice and how vital it is to protect the hearts we hold.", icon: Flame, color: "from-orange-500/20 to-yellow-500/20" },
    { title: "What I Should Have Valued Sooner", desc: "You made me realize that precious relationships aren't guaranteed; they require everyday humility, effort, and love.", icon: Award, color: "from-emerald-500/20 to-teal-500/20" },
  ];

  const songs = [
    { title: "Sanam Teri Kasam", link: "https://www.youtube.com/results?search_query=Sanam+Teri+Kasam+song", year: "2016" },
    { title: "Muskurane", link: "https://www.youtube.com/results?search_query=Muskurane+Ki+Wajah+Tum+Ho", year: "2014" },
    { title: "Khairiyat", link: "https://www.youtube.com/results?search_query=Khairiyat+Chhichhore+song", year: "2019" },
    { title: "Beete Lamhein", link: "https://www.youtube.com/results?search_query=Beete+Lamhein+The+Train", year: "2007" },
    { title: "Phir Le Aaya Dil", link: "https://www.youtube.com/results?search_query=Phir+Le+Aaya+Dil+Barfi", year: "2012" },
    { title: "Tu Hai Ki Nahi", link: "https://www.youtube.com/results?search_query=Tu+Hai+Ki+Nahi+Roy", year: "2015" }
  ];

  // Auto rotate slide show
  useEffect(() => {
    if (introStep === 2) {
      const interval = setInterval(() => {
        setActiveImageIdx((prev) => (prev + 1) % images.length);
      }, 5500);
      return () => clearInterval(interval);
    }
  }, [introStep, images.length]);

  // Loading timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHearts = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FB7185', '#8B5CF6', '#ffffff']
    });
  };

  return (
    <div className="relative bg-deep-black min-h-screen select-none overflow-x-hidden">
      {/* Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            className="fixed inset-0 bg-[#080808] z-50 flex flex-col items-center justify-center gap-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <Heart className="w-12 h-12 text-accent-pink fill-accent-pink/20 animate-pulse mb-4" />
              <h2 className="text-3xl md:text-4xl font-serif tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                Supratim <span className="text-accent-pink">❤️</span> Ruhu
              </h2>
              <p className="text-slate-500 font-sans text-xs tracking-widest uppercase mt-4">
                A Journey of Remembrance
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      {!loading && (
        <>
          {/* Global Ambient Glow Spots */}
          <div className="glow-spot-purple top-1/4 left-10 pointer-events-none" />
          <div className="glow-spot-pink top-3/4 right-10 pointer-events-none" />

          {/* SECTION 1: CINEMATIC INTRO */}
          <section
            ref={section1Ref}
            className="relative h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-b from-deep-black to-[#090b11] overflow-hidden"
          >
            <StarField />
            <div className="max-w-4xl mx-auto text-center px-6 z-10">
              {introStep === 0 && (
                <Typewriter
                  texts={[
                    "Before you scroll...",
                    "I am not here to erase the past.",
                    "I am here because I finally understand it.",
                    "Ruhu...",
                    "This is from Supratim."
                  ]}
                  onComplete={() => setIntroStep(1)}
                  delayBetween={2200}
                />
              )}

              {introStep >= 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="flex flex-col items-center gap-6"
                >
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Heart className="w-16 h-16 text-accent-pink fill-accent-pink/10 drop-shadow-[0_0_15px_rgba(251,113,133,0.3)] mb-4" />
                  </motion.div>
                  <h1 className="text-4xl md:text-6xl font-serif font-light tracking-wide text-white leading-normal">
                    For Ruhu
                  </h1>
                  <p className="text-slate-400 text-sm max-w-md font-sans tracking-wide italic">
                    "Some stories belong in the heart, and some apologies are meant to echo forever."
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setIntroStep(2);
                      setTimeout(() => scrollTo(section2Ref), 100);
                    }}
                    className="mt-8 px-8 py-3 bg-gradient-to-r from-glow-purple to-accent-pink text-white font-sans text-sm tracking-wider uppercase rounded-full shadow-lg transition-all duration-300 font-medium"
                  >
                    Continue
                  </motion.button>
                </motion.div>
              )}
            </div>
            {introStep >= 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0], y: [0, 8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute bottom-10 flex flex-col items-center gap-2 cursor-pointer"
                onClick={() => {
                  setIntroStep(2);
                  setTimeout(() => scrollTo(section2Ref), 100);
                }}
              >
                <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll Down</span>
                <ChevronDown className="w-5 h-5 text-slate-500" />
              </motion.div>
            )}
          </section>

          {/* MAIN SECTIONS: Reveal after continuing */}
          {introStep === 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              {/* SECTION 2: MEMORY FILM */}
              <section
                ref={section2Ref}
                className="relative h-screen w-screen flex items-center justify-center bg-black overflow-hidden z-10"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-deep-black z-10 pointer-events-none" />
                
                {/* Background image rotation */}
                <div className="absolute inset-0 w-full h-full flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeImageIdx}
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 0.6, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 1.8 }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <Image
                        src={images[activeImageIdx].src}
                        alt="Memory photograph"
                        fill
                        priority
                        className="object-cover pointer-events-none"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Film captions content */}
                <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-3xl">
                  <span className="text-accent-pink font-sans text-xs tracking-widest uppercase mb-4 block drop-shadow-md">
                    Memory Film
                  </span>
                  
                  <div className="min-h-[140px] flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      <motion.h2
                        key={activeImageIdx}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.8 }}
                        className="text-3xl md:text-5xl font-serif text-white font-light tracking-wide italic"
                      >
                        "{images[activeImageIdx].caption}"
                      </motion.h2>
                    </AnimatePresence>
                  </div>

                  <p className="text-slate-300 text-xs md:text-sm font-sans tracking-wide mt-6 max-w-md opacity-80 leading-relaxed">
                    Every smile captured was a universe of joy. Click below to view the gallery in full resolution.
                  </p>

                  <div className="mt-8 flex gap-4">
                    <button
                      onClick={() => setLightboxImg(images[activeImageIdx].src)}
                      className="px-6 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 rounded-full text-white font-sans text-xs tracking-wider uppercase transition-all duration-300 flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" /> View Fullscreen
                    </button>
                    <button
                      onClick={() => scrollTo(section3Ref)}
                      className="px-6 py-2.5 bg-gradient-to-r from-glow-purple to-accent-pink rounded-full text-white font-sans text-xs tracking-wider uppercase font-medium shadow-md"
                    >
                      Next Chapter
                    </button>
                  </div>

                  {/* Dot navigation */}
                  <div className="flex gap-2.5 mt-16">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImageIdx(i)}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          activeImageIdx === i ? "w-8 bg-accent-pink" : "w-2.5 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION 3: THE APOLOGY */}
              <section
                ref={section3Ref}
                className="relative py-28 md:py-36 px-6 bg-gradient-to-b from-black to-[#0b0b0f] flex items-center justify-center"
              >
                <div className="max-w-3xl w-full">
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1 }}
                    className="glass-panel rounded-3xl p-8 md:p-14 text-center border-white/10 relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-glow-purple to-accent-pink" />
                    
                    <span className="text-glow-subtle text-accent-pink text-xs uppercase tracking-widest font-sans mb-4 block">
                      Accountability
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white font-light tracking-wide mb-12">
                      What I Need To Say
                    </h2>

                    <div className="space-y-6 md:space-y-8 font-sans font-light text-slate-200 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                      {[
                        "I hurt you.",
                        "I hurt someone who trusted me.",
                        "I let anger, ego and immaturity speak when love should have spoken instead.",
                        "I disrespected you.",
                        "I disrespected the people who raised you.",
                        "There is no excuse for that. No justification. No defence.",
                        "Only regret.",
                        "I cannot rewrite those moments. But I can finally take responsibility for them."
                      ].map((sentence, idx) => (
                        <motion.p
                          key={idx}
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ duration: 0.8, delay: idx * 0.15 }}
                          className={idx === 5 || idx === 7 ? "text-white font-medium drop-shadow-sm border-t border-white/5 pt-4 mt-4" : ""}
                        >
                          {sentence}
                        </motion.p>
                      ))}
                    </div>

                    <motion.div 
                      className="mt-14"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.5 }}
                    >
                      <button
                        onClick={() => scrollTo(section4Ref)}
                        className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-300 font-sans text-xs tracking-wider uppercase transition-all duration-300"
                      >
                        Read My Verses
                      </button>
                    </motion.div>
                  </motion.div>
                </div>
              </section>

              {/* SECTION 4: SHAYARI SECTION */}
              <section
                ref={section4Ref}
                className="relative py-28 md:py-36 px-6 bg-gradient-to-b from-[#0b0b0f] to-deep-black overflow-hidden"
              >
                <div className="max-w-6xl mx-auto relative z-10">
                  <div className="text-center mb-20">
                    <span className="text-glow-subtle text-accent-pink text-xs uppercase tracking-widest font-sans mb-3 block">
                      Dil Se
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white font-light tracking-wide">
                      Shayari
                    </h2>
                    <p className="text-slate-400 font-sans text-sm mt-3">Words that whisper what prose fails to capture</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      {
                        num: "01",
                        lines: [
                          "Galti meri thi,",
                          "saza tumne paayi.",
                          "",
                          "Aaj bhi sochta hoon,",
                          "kaash waqt ko wapas laa paata."
                        ]
                      },
                      {
                        num: "02",
                        lines: [
                          "Mohabbat kam nahi hui,",
                          "sirf der se samajh aaya,",
                          "",
                          "ki pyaar sirf paane ka naam nahi,",
                          "izzat dene ka bhi naam hota hai."
                        ]
                      },
                      {
                        num: "03",
                        lines: [
                          "Tum laut aao ye zaroori nahi,",
                          "par itna zaroor hai,",
                          "",
                          "ki meri har dua mein aaj bhi",
                          "tumhari khushi sabse pehle aati hai."
                        ]
                      }
                    ].map((shayari, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                        className="glass-panel glass-panel-hover rounded-3xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden"
                      >
                        <div className="absolute -right-6 -top-6 text-7xl font-serif font-black text-white/5">
                          {shayari.num}
                        </div>
                        <div className="space-y-4 font-serif text-lg text-slate-200 leading-relaxed italic mt-4">
                          {shayari.lines.map((line, lIdx) => (
                            <p key={lIdx} className={line === "" ? "h-2" : ""}>
                              {line}
                            </p>
                          ))}
                        </div>
                        <div className="mt-12 pt-6 border-t border-white/5 flex justify-between items-center text-xs font-sans text-slate-500 uppercase tracking-widest">
                          <span>Verse {shayari.num}</span>
                          <Heart className="w-3.5 h-3.5 text-accent-pink/40" />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="text-center mt-16">
                    <button
                      onClick={() => scrollTo(section5Ref)}
                      className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-300 font-sans text-xs tracking-wider uppercase transition-all duration-300"
                    >
                      Lessons Learned
                    </button>
                  </div>
                </div>
              </section>

              {/* SECTION 5: WHAT YOU TAUGHT ME */}
              <section
                ref={section5Ref}
                className="relative py-28 md:py-36 px-6 bg-[#090a10]"
              >
                <div className="max-w-5xl mx-auto">
                  <div className="text-center mb-24">
                    <span className="text-glow-subtle text-accent-pink text-xs uppercase tracking-widest font-sans mb-3 block">
                      Growth
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white font-light tracking-wide">
                      What You Taught Me
                    </h2>
                    <p className="text-slate-400 font-sans text-sm mt-3">The values you left imprinted on my character forever</p>
                  </div>

                  {/* Grid of lessons */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {lessons.map((lesson, idx) => {
                      const Icon = lesson.icon;
                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ duration: 0.6, delay: idx * 0.1 }}
                          className="glass-panel glass-panel-hover p-8 rounded-3xl flex flex-col items-start text-left border-white/5"
                        >
                          <div className={`p-4 rounded-2xl bg-gradient-to-br ${lesson.color} mb-6 text-white`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <h3 className="text-xl font-serif text-white mb-3 font-medium">
                            {lesson.title}
                          </h3>
                          <p className="text-slate-300 text-sm font-sans leading-relaxed">
                            {lesson.desc}
                          </p>
                        </motion.div>
                      );
                    })}
                  </div>

                  <div className="text-center mt-20">
                    <button
                      onClick={() => scrollTo(section6Ref)}
                      className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-300 font-sans text-xs tracking-wider uppercase transition-all duration-300"
                    >
                      Our Playlist
                    </button>
                  </div>
                </div>
              </section>

              {/* SECTION 6: SONGS THAT REMIND ME OF US */}
              <section
                ref={section6Ref}
                className="relative py-28 md:py-36 px-6 bg-gradient-to-b from-[#090a10] to-[#080808]"
              >
                <div className="max-w-5xl mx-auto">
                  <div className="text-center mb-20">
                    <div className="inline-flex p-3 rounded-full bg-glow-purple/10 text-glow-purple mb-4">
                      <Music className="w-6 h-6" />
                    </div>
                    <span className="text-glow-subtle text-accent-pink text-xs uppercase tracking-widest font-sans mb-3 block">
                      Soundtrack
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white font-light tracking-wide">
                      Songs That Remind Me of Us
                    </h2>
                    <p className="text-slate-400 font-sans text-sm mt-3">
                      "These songs remind me of memories I still carry."
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {songs.map((song, idx) => (
                      <motion.a
                        key={idx}
                        href={song.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                        className="glass-panel glass-panel-hover p-6 rounded-2xl flex items-center justify-between border-white/5 group cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-900 to-indigo-950 flex items-center justify-center text-white border border-white/10 group-hover:border-glow-purple/50 transition-colors">
                            <Play className="w-4 h-4 fill-white/80 group-hover:scale-110 transition-transform" />
                          </div>
                          <div>
                            <h3 className="text-lg font-serif text-white font-medium group-hover:text-glow-purple transition-colors">
                              {song.title}
                            </h3>
                            <p className="text-xs font-sans text-slate-500">Released {song.year}</p>
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
                      </motion.a>
                    ))}
                  </div>

                  <div className="text-center mt-16">
                    <button
                      onClick={() => scrollTo(section7Ref)}
                      className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-300 font-sans text-xs tracking-wider uppercase transition-all duration-300"
                    >
                      The Hardest Truth
                    </button>
                  </div>
                </div>
              </section>

              {/* SECTION 7: THE HARDEST PART */}
              <section
                ref={section7Ref}
                className="relative h-screen w-screen flex items-center justify-center bg-black px-6 z-10"
              >
                <StarField />
                <div className="max-w-4xl text-center z-10 space-y-12">
                  <span className="text-glow-subtle text-accent-pink text-xs uppercase tracking-widest font-sans block mb-4">
                    The Hardest Part
                  </span>

                  <div className="space-y-8 font-serif font-light text-2xl md:text-4xl lg:text-5xl leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
                    {[
                      "I know an apology does not erase pain.",
                      "I know regret does not undo damage.",
                      "I know trust once broken takes time.",
                      "But I hope one day I can earn what I once took for granted."
                    ].map((phrase, idx) => (
                      <motion.p
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, delay: idx * 0.4 }}
                        className={idx === 3 ? "text-white font-medium text-3xl md:text-5xl pt-8 border-t border-white/5" : ""}
                      >
                        {phrase}
                      </motion.p>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 2 }}
                    className="pt-12"
                  >
                    <button
                      onClick={() => scrollTo(section8Ref)}
                      className="px-8 py-3 bg-gradient-to-r from-glow-purple to-accent-pink rounded-full text-white font-sans text-sm tracking-wider uppercase font-medium shadow-lg hover:shadow-glow-purple/20 transition-all duration-300"
                    >
                      Open Final Letter
                    </button>
                  </motion.div>
                </div>
              </section>

              {/* SECTION 8: FINAL LETTER */}
              <section
                ref={section8Ref}
                className="relative min-h-screen py-24 px-6 flex items-center justify-center overflow-hidden z-10"
              >
                {/* Background image 5 */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src="/images/image5.jpg"
                    alt="Strongest memory backdrop"
                    fill
                    className="object-cover pointer-events-none opacity-20 filter grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black pointer-events-none" />
                </div>

                <div className="max-w-3xl w-full relative z-10">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="glass-panel rounded-3xl p-8 md:p-14 border-white/10"
                  >
                    <span className="text-glow-subtle text-accent-pink text-xs uppercase tracking-widest font-sans mb-2 block text-center">
                      Letter
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif text-white font-light tracking-wide mb-8 text-center">
                      Ruhu,
                    </h2>

                    <div className="space-y-6 text-slate-200 font-sans font-light text-base md:text-lg leading-relaxed">
                      <p>
                        I cannot promise perfection. I cannot promise I will never make mistakes.
                      </p>
                      <p className="font-semibold text-white">
                        But I can promise that I understand the weight of the mistakes I made.
                      </p>
                      <p>
                        If this is the end of our story, thank you for every memory, every smile, every photograph, every moment that became a part of me.
                      </p>
                      <p>
                        And if somewhere in your heart there is still a page left unwritten, I would be grateful for one chance to earn your trust again.
                      </p>
                      <p className="italic text-slate-400">
                        Not because I deserve it. But because I finally understand its value.
                      </p>
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                      <div className="text-left font-serif text-white">
                        <p className="text-xs text-slate-500 font-sans uppercase tracking-widest">Always,</p>
                        <p className="text-2xl mt-1 font-light tracking-wide">Supratim <span className="text-accent-pink">❤️</span></p>
                      </div>

                      <button
                        onClick={handleHearts}
                        className="px-6 py-2.5 bg-accent-pink/15 hover:bg-accent-pink/25 border border-accent-pink/20 rounded-full text-accent-pink font-sans text-xs tracking-wider uppercase transition-all duration-300 flex items-center gap-2"
                      >
                        <Heart className="w-4 h-4 fill-accent-pink" /> Send Warmth
                      </button>
                    </div>
                  </motion.div>

                  <div className="text-center mt-16">
                    <button
                      onClick={() => scrollTo(section9Ref)}
                      className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-300 font-sans text-xs tracking-wider uppercase transition-all duration-300"
                    >
                      Finish Reading
                    </button>
                  </div>
                </div>
              </section>

              {/* SECTION 9: END SCREEN */}
              <section
                ref={section9Ref}
                className="relative h-screen w-screen flex flex-col items-center justify-center bg-black px-6 z-10 overflow-hidden"
              >
                <StarField />
                <div className="text-center z-10 flex flex-col items-center gap-6">
                  <motion.div
                    animate={{
                      scale: [1, 1.15, 1],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    onClick={handleHearts}
                    className="cursor-pointer"
                  >
                    <Heart className="w-20 h-20 text-accent-pink fill-accent-pink/20 drop-shadow-[0_0_20px_rgba(251,113,133,0.4)]" />
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="text-2xl md:text-3xl font-serif text-white font-light tracking-widest mt-6"
                  >
                    "Some stories deserve one more conversation."
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 1 }}
                    className="text-slate-500 font-sans text-sm tracking-widest uppercase mt-4"
                  >
                    Thank you for reading.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.8 }}
                    className="mt-12"
                  >
                    <button
                      onClick={() => scrollTo(section1Ref)}
                      className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 text-xs text-slate-500 tracking-widest uppercase transition-colors duration-300"
                    >
                      Restart Experience
                    </button>
                  </motion.div>
                </div>

                <div className="absolute bottom-6 text-[10px] font-sans text-slate-700 tracking-widest uppercase">
                  Designed with love and humility
                </div>
              </section>
            </motion.div>
          )}

          {/* Lightbox Modal */}
          <AnimatePresence>
            {lightboxImg && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxImg(null)}
                className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 cursor-zoom-out"
              >
                <button
                  onClick={() => setLightboxImg(null)}
                  className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.95 }}
                  transition={{ type: "spring", damping: 25 }}
                  className="relative max-w-4xl max-h-[85vh] w-full h-full"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={lightboxImg}
                    alt="Enlarged Memory"
                    fill
                    className="object-contain"
                    sizes="(max-w-768px) 100vw, 1024px"
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
