import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';

const ProjectCard = ({ number, title, subtitle, techStack, points, className, aosDelay, aosType, pathLength, containerRef }) => {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, "change", (latest) => {
    if (!ref.current || !containerRef.current) return;
    
    const cardRect = ref.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    
    const cardTopRelativeToContainer = cardRect.top - containerRect.top;
    const containerHeight = containerRect.height;
    
    const triggerY = cardTopRelativeToContainer + 50;
    const lineTipY = latest * containerHeight;
    
    if (lineTipY >= triggerY && !isActive) {
      setIsActive(true);
    } else if (lineTipY < triggerY && isActive) {
      setIsActive(false);
    }
  });

  return (
    <div 
      ref={ref}
      data-aos={aosType || "fade-up"} 
      data-aos-delay={aosDelay}
      className={`w-full sm:w-[380px] md:w-[420px] rounded-[2rem] p-2 relative flex flex-col items-center hover:scale-[1.02] transition-all duration-700 z-10 ${className} ${
        isActive ? 'bg-[#ff2a2a] border-red-400 shadow-[0_20px_50px_rgba(255,42,42,0.4)]' : 'bg-white border border-gray-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]'
      }`}
    >
      {/* The hole punch */}
      <div className="w-5 h-5 bg-gradient-to-br from-gray-300 to-gray-100 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] absolute top-4 border border-gray-300 z-10 flex items-center justify-center">
        <div className="w-2 h-2 bg-gray-800 rounded-full opacity-20"></div>
      </div>
      
      {/* Inner container */}
      <div className={`w-full h-full rounded-[1.5rem] mt-8 p-5 sm:p-6 md:p-8 flex flex-col transition-colors duration-700 ${
        isActive ? 'bg-red-700/50' : 'bg-[#f4f4f4]'
      }`}>
        <span className={`text-xl font-bold mb-1 font-serif italic transition-colors duration-700 ${
          isActive ? 'text-red-200' : 'text-gray-400'
        }`}>{number}</span>
        
        <h3 className={`text-2xl font-black mb-1 tracking-tight transition-colors duration-700 ${
          isActive ? 'text-white' : 'text-gray-900'
        }`}>{title}</h3>

        <p className={`text-xs font-semibold mb-4 transition-colors duration-700 ${
          isActive ? 'text-red-200' : 'text-gray-400'
        }`}>{subtitle}</p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {techStack.map((tech) => (
            <span 
              key={tech}
              className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition-colors duration-700 ${
                isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>
        
        {/* Bullet Points */}
        <ul className="space-y-2">
          {points.map((point, idx) => (
            <li key={idx} className={`text-xs leading-relaxed font-medium transition-colors duration-700 flex items-start gap-2 ${
              isActive ? 'text-red-100' : 'text-gray-500'
            }`}>
              <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${isActive ? 'bg-white' : 'bg-gray-400'}`}></span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Projects = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });

  const projects = [
    {
      number: "01",
      title: "ExamNotes AI",
      subtitle: "AI Exam Preparation Platform",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Gemini AI", "Stripe", "Firebase"],
      points: [
        "Engineered an AI exam prep platform using Google Gemini to auto-generate notes, quizzes, diagrams, and summaries",
        "Built end-to-end Stripe payment integration with a credit-based subscription system",
        "Delivered Firebase Google Auth, PDF export, multi-difficulty quiz engine, and Recharts performance dashboard",
        "Architected secure RESTful APIs on Express.js with modular middleware"
      ]
    },
    {
      number: "02",
      title: "Imagify",
      subtitle: "AI Image Generation Platform",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "DALL·E API", "React Context API"],
      points: [
        "Architected a text-to-image SaaS on DALL·E API with server-side key proxying, rate limiting, and credit billing",
        "Built a persistent user system in MongoDB tracking credit transactions, prompt history, and image gallery",
        "Optimised a media-heavy React UI to sub-2s load using lazy loading, code splitting, and React Context API"
      ]
    }
  ];

  return (
    <section 
      id="projects"
      ref={containerRef}
      className="bg-white pt-20 sm:pt-24 pb-24 sm:pb-32 px-4 sm:px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto relative md:h-[1100px]">
        
        {/* Header Content */}
        <div data-aos="fade-up" className="md:absolute top-10 left-0 md:w-[450px] z-20 mb-16 md:mb-0">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-8 shadow-sm bg-white">
            My Projects
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tight relative">
            Real products I've built from scratch
            {/* Hand-drawn arrow */}
            <svg className="absolute -bottom-10 right-10 w-12 h-12 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" className="hidden" />
              <path d="M4 4 Q 10 10 15 15 M 15 15 L 10 15 M 15 15 L 15 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-sm font-medium leading-relaxed">
            AI-powered SaaS products with full auth, payments, and production-ready architecture.
          </p>
        </div>

        {/* Desktop SVG Animated Dashed Line */}
        <svg 
          className="hidden md:block absolute top-0 left-0 w-full h-[1100px] pointer-events-none z-0" 
          viewBox="0 0 1000 1100" 
          preserveAspectRatio="none"
        >
          <path 
            d="M 650,200 C 400,350 200,450 350,650 C 500,850 750,800 600,1000" 
            fill="none" 
            stroke="#cbd5e1" 
            strokeWidth="2" 
            strokeDasharray="8 10" 
          />
          <mask id="path-mask">
            <motion.path 
              d="M 650,200 C 400,350 200,450 350,650 C 500,850 750,800 600,1000" 
              fill="none" 
              stroke="white" 
              strokeWidth="20" 
              style={{ pathLength }}
            />
          </mask>
          <path 
            d="M 650,200 C 400,350 200,450 350,650 C 500,850 750,800 600,1000" 
            fill="none" 
            stroke="black" 
            strokeWidth="2" 
            strokeDasharray="8 10" 
            mask="url(#path-mask)"
            className="drop-shadow-sm"
          />
        </svg>

        {/* Mobile Animated Vertical Dashed Line */}
        <svg 
          className="md:hidden absolute top-0 left-[50%] -translate-x-1/2 w-4 h-[100%] pointer-events-none z-0" 
          viewBox="0 0 4 100" 
          preserveAspectRatio="none"
        >
          <path d="M 2,0 L 2,100" fill="none" stroke="#cbd5e1" strokeWidth="4" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
          <mask id="path-mask-mobile">
            <motion.path d="M 2,0 L 2,100" fill="none" stroke="white" strokeWidth="4" style={{ pathLength }} vectorEffect="non-scaling-stroke" />
          </mask>
          <path d="M 2,0 L 2,100" fill="none" stroke="black" strokeWidth="4" strokeDasharray="4 6" mask="url(#path-mask-mobile)" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* Cards Container */}
        <div className="flex flex-col gap-8 md:gap-12 items-center md:block relative z-10 w-full pt-4 md:pt-0 pb-12 md:pb-0">
          
          <ProjectCard 
            {...projects[0]}
            className="md:absolute md:top-[10px] md:right-[5%] lg:right-[8%] rotate-1 md:rotate-3"
            aosType="fade-left"
            aosDelay="100"
            pathLength={pathLength}
            containerRef={containerRef}
          />

          <ProjectCard 
            {...projects[1]}
            className="md:absolute md:top-[550px] md:left-[5%] lg:left-[8%] -rotate-1 md:-rotate-3"
            aosType="fade-right"
            aosDelay="200"
            pathLength={pathLength}
            containerRef={containerRef}
          />

          {/* Hand-drawn end text */}
          <div 
            data-aos="fade-in" 
            data-aos-delay="600"
            className="hidden md:block absolute top-[1000px] left-[60%] font-['Caveat',cursive] text-3xl text-gray-600 rotate-6"
          >
            More coming soon! ✨
          </div>

        </div>

      </div>
    </section>
  );
};

export default Projects;
