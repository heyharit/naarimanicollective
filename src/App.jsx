import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Heart, Wind, Feather, Sun, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';

// --- ANIMATION VARIANTS ---
const breatheUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
};


// ========================================
// 0. INTRO PRELOADER ANIMATION
// ========================================
const IntroLoader = () => {
  return (
    <motion.div
      // This covers the entire screen and sits on top of everything
      className="fixed inset-0 z-[100] bg-[#FCFAF8] flex flex-col items-center justify-center"
      // When it exits, it sweeps up beautifully like a curtain
      exit={{
        y: "-100vh",
        opacity: 0,
        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } // Premium cinematic easing
      }}
    >
      {/* The Animated SVG */}
      <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">

          {/* Left sweeping arch (Discover) */}
          <motion.path
            d="M 50 160 C 20 100 60 40 100 20"
            fill="none"
            stroke="#f59e0b" // amber-500
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
          />

          {/* Right sweeping arch (Develop) */}
          <motion.path
            d="M 100 20 C 140 40 180 100 150 160"
            fill="none"
            stroke="#e11d48" // rose-600
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.6 }}
          />

          {/* Bottom cradle arch (Decide) */}
          <motion.path
            d="M 50 160 C 80 180 120 180 150 160"
            fill="none"
            stroke="#fda4af" // rose-300
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut", delay: 1 }}
          />

          {/* The Glowing Star at the peak */}
          <motion.g
            initial={{ scale: 0, opacity: 0, rotate: -90 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 1.6 }}
            transform="translate(100, 20)"
          >
            {/* Creates a 4-point sparkle */}
            <path d="M 0 -15 L 2 -4 L 15 0 L 2 4 L 0 15 L -2 4 L -15 0 L -2 -4 Z" fill="#f59e0b" />
          </motion.g>
        </svg>
      </div>

      {/* Brand Text Masking Animation */}
      <div className="overflow-hidden flex flex-col items-center">
        <motion.h1
          className="font-serif text-5xl tracking-tight text-stone-900 mb-4"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Naari Mani.
        </motion.h1>
      </div>

      {/* Philosophy Text Fade */}
      <div className="overflow-hidden">
        <motion.div
          className="flex gap-4 text-xs uppercase tracking-widest text-stone-400 font-bold"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 2.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span>Discover</span>
          <span className="text-rose-300">•</span>
          <span>Develop</span>
          <span className="text-rose-300">•</span>
          <span>Decide</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

// ========================================
// 1. NAVBAR COMPONENT (Now with Mobile Menu)
// ========================================
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // trigger after 50px
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500
      ${scrolled || mobileMenuOpen
          ? "bg-[#FCFAF8]/95 backdrop-blur-md shadow-sm border-b border-stone-200"
          : "bg-[#FCFAF8]/90 backdrop-blur-[3px] border-b border-stone-100"
        }`}
    >
      <div className={`max-w-7xl mx-auto px-6 flex items-center justify-between transition-all duration-500 ${scrolled ? "h-16" : "h-20"}`}>

        {/* Logo */}
        <a
          href="#"
          className="font-serif font-bold tracking-tight text-stone-900 flex items-center gap-3 relative z-50
             transition-transform duration-300 hover:scale-110"
        >
          <img
            src="https://i.ibb.co/Q7bWP3fd/cropped-circle-image-5.png"
            alt="Naari Mani Logo"
            className={`object-contain transition-all duration-500 
      ${scrolled ? "w-8 h-8" : "w-10 h-10"}
    `}
          />
          <span className={`transition-all duration-500 ${scrolled ? "text-xl" : "text-2xl"}`}>
            Naari Mani.
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#philosophy" className="text-sm uppercase tracking-widest text-stone-500 hover:text-rose-800 transition-colors">Philosophy</a>
          <a href="#about" className="text-sm uppercase tracking-widest text-stone-500 hover:text-rose-800 transition-colors">Our Story</a>
          <a href="#programs" className="text-sm uppercase tracking-widest text-stone-500 hover:text-rose-800 transition-colors">Programs</a>
        </nav>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://forms.gle/bXBeNaaMFsrLZKvv7"
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full text-xs uppercase tracking-widest transition-all duration-500
      ${scrolled
                ? "px-4 py-2"
                : "px-6 py-2.5"
              } bg-stone-900 text-[#FCFAF8] hover:bg-rose-900 flex items-center justify-center`}
          >
            Get Involved
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="md:hidden text-stone-900 p-2 relative z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-[#FCFAF8]/95 backdrop-blur-md border-b border-stone-200 shadow-lg md:hidden"
          >
            <nav className="flex flex-col items-center py-8 gap-6">
              <a
                href="#philosophy"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest text-stone-700 hover:text-rose-800 transition-colors"
              >
                Philosophy
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest text-stone-700 hover:text-rose-800 transition-colors"
              >
                Our Story
              </a>
              <a
                href="#programs"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest text-stone-700 hover:text-rose-800 transition-colors"
              >
                Programs
              </a>
              <a
                href="https://forms.gle/bXBeNaaMFsrLZKvv7"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 px-8 py-3 bg-stone-900 text-[#FCFAF8] rounded-full text-xs uppercase tracking-widest hover:bg-rose-900 transition-colors"
              >
                Get Involved
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// ========================================
// 2. HERO COMPONENT
// ========================================
const Hero = () => (
  <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-20 px-6 overflow-hidden">
    {/* Full Bleed Background Image */}
    <div className="absolute inset-0 z-0">
      <img
        src="https://naari-mani-collective.odoo.com/web/image/481-5418add1/74.webp"
        alt="Women looking towards future"
        className="w-full h-full object-cover opacity-98 mix-blend-multiply"
      />
      {/* Gradient overlay to ensure text is readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FCFAF8]/60 via-[#FCFAF8]/70 to-[#FCFAF8]"></div>
    </div>

    <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-5xl mx-auto text-center relative z-10 mt-16">
      <motion.div variants={breatheUp} className="flex justify-center mb-10">
        <span className="px-6 py-2 border border-stone-300/50 rounded-full text-stone-600 uppercase tracking-widest text-xs flex items-center gap-2 bg-white/40 backdrop-blur-md shadow-sm">
          <Sparkles size={14} className="text-amber-600" /> Agency & Leadership
        </span>
      </motion.div>

      <motion.h1
        variants={breatheUp}
        className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-9xl text-stone-900 leading-tight md:leading-[0.9] tracking-tight mb-8 drop-shadow-sm"
      >
        Empowering <span className="italic text-rose-800 font-light">Her</span> Future.
      </motion.h1>

      <motion.p variants={breatheUp} className="text-xl md:text-2xl text-stone-700 max-w-2xl mx-auto leading-relaxed font-light mb-12 drop-shadow-sm">
        Moving beyond charity. We cultivate a sanctuary rooted in awareness, confidence, and opportunity for the young women of Kerala.
      </motion.p>

      <motion.div variants={breatheUp} className="flex flex-col sm:flex-row items-center justify-center gap-6">
        <a
          href="https://forms.gle/bXBeNaaMFsrLZKvv7"
          target="_blank"
          rel="noopener noreferrer"
          className="px-10 py-5 bg-stone-900 text-[#FCFAF8] rounded-full text-sm uppercase tracking-widest hover:bg-rose-900 transition-colors duration-500 flex items-center gap-3"
        >
          Join the Collective <ArrowRight size={16} />
        </a>
      </motion.div>
    </motion.div>
  </section>
);

// ========================================
// 3. PHILOSOPHY COMPONENT (With Image on Decide)
// ========================================
const Philosophy = () => (
  <section id="philosophy" className="py-32 bg-[#FCFAF8] relative z-10">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">

      {/* Editorial Header */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={breatheUp} className="text-center mb-24">
        <h2 className="font-serif text-4xl md:text-6xl text-stone-900 mb-6">Our Philosophy</h2>
        <div className="w-px h-16 bg-rose-300 mx-auto"></div>
      </motion.div>

      {/* Rhythmic Arches Grid */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
        {[
          {
            icon: Wind,
            title: "Discover",
            color: "rose",
            desc: "Uncovering hidden strengths and exploring boundless possibilities beyond expected paths.",
            image: null
          },
          {
            icon: Sun,
            title: "Develop",
            color: "amber",
            desc: "Cultivating unshakeable confidence, life skills, and the emotional resilience to thrive.",
            image: null
          },
          {
            icon: Feather,
            title: "Decide",
            color: "stone",
            desc: "Fostering the profound agency to independently navigate life, career, and society.",
            image: "https://naari-mani-collective.odoo.com/web/image/489-ed6c1878/image.png"
          }
        ].map((item, idx) => (

          // Card Container (handles rhythmic stagger via idx === 1)
          <motion.div key={idx} variants={breatheUp} className={`flex flex-col items-center text-center group ${idx === 1 ? 'md:mt-16' : ''}`}>

            <div
              // DYNAMIC CLASSES: bg-color applied only if NO image exists.
              className={`w-full aspect-[2/3] rounded-t-full rounded-b-xl p-8 flex flex-col items-center justify-center transition-all duration-700 relative overflow-hidden border shadow-sm ${item.image
                ? 'border-stone-100 hover:border-stone-200' // Styling for image card
                : `bg-${item.color}-50 border-${item.color}-100/50 group-hover:bg-${item.color}-100/50` // Styling for dynamic color cards
                }`}

              // DYNAMIC INLINE STYLE: Applied only if image exists.
              style={
                item.image ? {
                  // The "White-Wash" effect: A heavy gradient overlay of the bg color over the image.
                  backgroundImage: `linear-gradient(to bottom, rgba(252, 250, 248, 0.65), rgba(252, 250, 248, 0.9)), url(${item.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                } : {}
              }
            >

              {/* Icon - Stays subtle stone/grey color for 'Decide' */}
              <item.icon className={`w-10 h-10 text-${item.color}-400 mb-8 opacity-50 z-10`} strokeWidth={1} />

              {/* Editorial Typography over the image/color */}
              <h3 className="font-serif text-3xl text-stone-900 mb-4 z-10 group-hover:text-rose-900 transition-colors duration-500">{item.title}</h3>
              <p className="text-stone-500 font-light leading-relaxed z-10">{item.desc}</p>

            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

// ========================================
// 4. STORY COMPONENT (With added image for Blue Ocean)
// ========================================
const Story = () => (
  <section id="story" className="pt-12 pb-32 bg-[#FCFAF8]">
    {/* Kerala Paradox - Image Right */}
    <div className="max-w-6xl mx-auto px-6 lg:px-8 mb-32">
      <div className="bg-white rounded-[3rem] shadow-sm overflow-hidden grid lg:grid-cols-2 gap-16 items-center p-4 md:p-12">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={breatheUp}>
          <h3 className="font-serif text-5xl md:text-6xl text-stone-900 leading-tight mb-8">
            The Kerala <br /><span className="text-rose-400 italic">Paradox</span>
          </h3>
          <div className="pl-6 border-l border-rose-200">
            <p className="text-xl text-stone-500 font-light leading-relaxed mb-2">
              Kerala has one of the highest literacy rates in India. Yet many girls, especially from middle-income and non-urban backgrounds—lack meaningful exposure to diverse career paths, mentorship, and decision-making guidance.
            </p>
            <p className="text-xl text-stone-500 font-light leading-relaxed mb-6">
              Patriarchal norms, social expectations, and limited access to networks continue to influence aspirations and self-belief.
            </p>
            <p className="text-xl text-stone-500 font-light leading-relaxed">
              Naari Mani Collective seeks to bridge this gap by building a supportive ecosystem rooted in awareness, confidence, and opportunity. </p>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, filter: "blur(10px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ duration: 1.5 }}>
          <div className="relative w-full aspect-square md:aspect-[4/3] rounded-bl-[100px] rounded-tr-[100px] overflow-hidden">
            <img src="https://naari-mani-collective.odoo.com/web/image/488-66f5457d/WhatsApp%20Image%202026-03-21%20at%204.39.30%20PM.webp" alt="Kerala Community" className="object-cover w-full h-full hover:scale-105 transition-transform duration-[2s]" />
          </div>
        </motion.div>
      </div>
    </div>

    {/* Blue Ocean - Image Left (alternating layout) */}
    <div className="max-w-6xl mx-auto px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* New Image Column */}
        <motion.div initial={{ opacity: 0, filter: "blur(10px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.3 }}>
          <div className="relative w-full aspect-square md:aspect-[4/3] rounded-tl-[100px] rounded-br-[100px] overflow-hidden border border-stone-100 shadow-sm">
            <img src="https://naari-mani-collective.odoo.com/web/image/510-7f1226c8/WhatsApp%20Image%202026-03-07%20at%208.38.03%20PM%20%281%29.webp" alt="Aspirational mentorship" className="object-cover w-full h-full hover:scale-105 transition-transform duration-[2s]" />
          </div>
        </motion.div>

        {/* Text Column */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={breatheUp} className="text-left">
          <Sparkles className="w-8 h-8 text-amber-500 mb-6 opacity-80" />
          <h2 className="font-serif text-4xl md:text-5xl text-stone-900 mb-10 leading-tight">A "Blue Ocean" Initiative</h2>
          <p className="text-lg text-stone-600 font-light leading-relaxed mb-8">
            Naari Mani fills a major gap in the NGO sector by focusing on <strong className="font-medium text-stone-900">preventive and aspirational mentorship</strong> for girls aged 15–21—a crucial stage where confidence and ambition are shaped. Instead of intervening only during crises, it empowers young women before limitations set in.
          </p>
          <p className="text-lg text-stone-600 font-light leading-relaxed border-l-2 border-rose-200 pl-6 italic">
            Rather than just teaching skills for survival, Naari Mani connects first-generation female learners with accomplished women professionals, <strong className="text-rose-800 font-medium">inspiring them to aim higher and lead.</strong>
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

// ========================================
// 5. PROGRAMS COMPONENT
// ========================================
const Programs = () => (
  <section id="programs" className="py-24 bg-white border-y border-stone-100">
    <div className="max-w-4xl mx-auto px-6 lg:px-8">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={breatheUp} className="mb-20 text-center">
        <h2 className="font-serif text-5xl text-stone-900 mb-6">Our Ecosystem</h2>
        <p className="text-xl text-stone-500 font-light">Navigating from academic excellence to unshakeable professional independence.</p>
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-12">
        {[
          { num: "01", title: "Mentorship & Guidance", desc: "Access to role models, group mentoring sessions, and career/education decision support." },
          { num: "02", title: "Life Skills & Confidence", desc: "Communication, self-expression, goal setting, leadership, and self-belief workshops." },
          { num: "03", title: "Holistic Wellbeing", desc: "Safe Space Circles, professional counseling, and emotional resilience training." },
          { num: "04", title: "Career Exploration", desc: "Interaction with professionals, exposure to diverse non-traditional careers, and workplace exposure." }
        ].map((program, idx) => (
          <motion.div key={idx} variants={breatheUp} className="group border-b border-stone-100 pb-12 flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12">
            <div className="text-rose-300 font-serif text-2xl">{program.num}</div>
            <div>
              <h3 className="font-serif text-3xl text-stone-900 mb-4 group-hover:text-rose-800 transition-colors duration-500">{program.title}</h3>
              <p className="text-stone-500 font-light text-lg leading-relaxed max-w-2xl">{program.desc}</p>
            </div>
          </motion.div>
        ))}

        <motion.div variants={breatheUp} className="pt-8 flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 bg-rose-50/50 p-8 rounded-3xl">
          <div className="text-amber-400 font-serif text-2xl"><Sparkles size={24} /></div>
          <div>
            <h3 className="font-serif text-3xl text-stone-900 mb-4">The Pilot Program</h3>
            <p className="text-stone-600 font-light text-lg leading-relaxed max-w-2xl mb-6">
              Self-discovery, strengths identification, and early-stage mentorship interaction wrapped into one powerful entry point.
            </p>
            <button className="text-xs uppercase tracking-widest font-bold text-stone-900 border-b border-stone-900 pb-1 hover:text-rose-800 hover:border-rose-800 transition-all">
              Discover The Pilot
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

// ========================================
// 6. TESTIMONIALS COMPONENT
// ========================================
const TestimonialSlider = () => {
  const [current, setCurrent] = useState(0);

  const testimonials = [
    {
      topic: "A student From Kerala",
      quote: "As a law student who was raised with the freedom to dream beyond limitations, I founded this collective to ensure that the same awareness and encouragement reach young women across Kerala. Having witnessed how entrenched patriarchal norms silently restrict even the most capable girls, l am committed to breaking the cycle of internalized limitations through visibility and representation. My goal is to bridge the gap between academic achievement and professional independence, equipping women with the agency to become the informed architects of their own futures.",
      name: "Divya Menon D.",
      role: "A student From Kerala",
      image: "https://naari-mani-collective.odoo.com/web/image/504-87001c4f/WhatsApp%20Image%202026-03-08%20at%2011.54.34%20AM.webp",
      igLink: "https://www.instagram.com/divya_m3non_?igsh=NnQ0ZW4xemc0d3Jk"
    },
    {
      topic: "EVEN WITHOUT APPLAUSE",
      quote: "Decades of silence tried to shrink her voice. Not defeat, but resilience shaped her strength. They said, “Someone else will do it.” So, she did it herself. Not for approval, but for every girl watching. Because when one woman rises without applause, she doesn’t rise alone—she lifts a generation with her.",
      name: "P. Sumithra",
      role: "A student From Kerala",
      image: "https://naari-mani-collective.odoo.com/web/image/503-be7c98cf/WhatsApp%20Image%202026-03-08%20at%2012.23.05%20PM.webp",
      igLink: "https://instagram.com/naarimanicollective"
    }
  ];

  return (
    <section className="py-32 bg-stone-900 text-[#FCFAF8] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-900/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <Heart className="w-8 h-8 text-rose-400 mx-auto mb-12 opacity-80" strokeWidth={1.5} />

        <div className="relative min-h-[250px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-rose-400 mb-6">
                {testimonials[current].topic}
              </p>
              <h2 className="font-serif text-lg md:text-2xl leading-[1.7] font-light mb-12 text-stone-200">
                "{testimonials[current].quote}"
              </h2>

              {/* CLICKABLE PROFILE LINKS TO IG */}
              <a href={testimonials[current].igLink} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center group cursor-pointer inline-flex">
                <img src={testimonials[current].image} alt={testimonials[current].name} className="w-16 h-16 rounded-full object-cover mb-4 border-2 border-stone-700 group-hover:border-rose-400 transition-colors" />
                <div className="text-sm font-bold text-white tracking-wider mb-1 group-hover:text-rose-300 transition-colors">
                  {testimonials[current].name}
                </div>
                <div className="uppercase tracking-widest text-xs text-rose-300/80">
                  {testimonials[current].role}
                </div>
              </a>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-16">
          <button onClick={() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)} className="p-3 rounded-full border border-stone-700 text-stone-400 hover:text-white hover:border-white transition-all">
            <ChevronLeft size={20} />
          </button>
          <div className="text-stone-500 text-sm tracking-widest">0{current + 1} / 0{testimonials.length}</div>
          <button onClick={() => setCurrent((p) => (p + 1) % testimonials.length)} className="p-3 rounded-full border border-stone-700 text-stone-400 hover:text-white hover:border-white transition-all">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

// ========================================
// 7. ABOUT US COMPONENT
// ========================================
const About = () => (
  <section id="about" className="py-32 bg-[#FCFAF8] relative z-10">
    <div className="max-w-6xl mx-auto px-6 lg:px-8">

      {/* Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={breatheUp}
        className="text-center mb-20"
      >

        <p className="text-xs uppercase tracking-[0.3em] text-rose-400 mb-4">
          Who We Are
        </p>
        <h2 className="font-serif text-4xl md:text-6xl text-stone-900 mb-6">
          About Us
        </h2>
        <div className="w-px h-16 bg-rose-300 mx-auto"></div>
      </motion.div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        >
          <div className="rounded-[2rem] overflow-hidden shadow-sm border border-stone-100">
            <img
              src="https://naari-mani-collective.odoo.com/web/image/488-66f5457d/WhatsApp%20Image%202026-03-21%20at%204.39.30%20PM.webp"
              alt="About Naari Mani"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={breatheUp}
          viewport={{ once: true }}
        >
          <p className="text-lg text-stone-600 leading-relaxed font-light mb-6">
            Education alone is not enough for women’s empowerment. Many young women excel academically but lack the necessary guidance and support. Without mentorship, they face challenges in navigating career paths and building confidence, which leads to underrepresentation in the workforce. Addressing this gap is crucial for progress.
          </p>

          <p className="text-lg text-stone-600 leading-relaxed font-light mb-6">
            Naari Mani Collective aims to create a "Confidence Pipeline", bridging the gap between education and empowerment. By providing mentorship and skills training, we ensure that young women transition from academic success to professional independence.
          </p>

          <p className="text-lg text-stone-600 leading-relaxed font-light border-l-2 border-rose-200 pl-6 italic">
            Our approach fosters self-agency, preparing them to claim their rightful places in society and providing them mental health support.
          </p>
        </motion.div>

      </div>
    </div>
  </section>
);

// ========================================
// 7. REAL INSTAGRAM EMBED COMPONENT
// ========================================
const InstagramFeed = () => {
  return (
    <section className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">

        {/* IG Header */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={breatheUp} className="mb-12 flex flex-col items-center">
          <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 via-rose-500 to-purple-600 rounded-full flex items-center justify-center text-white mb-6 shadow-md">
            <Heart size={30} className="fill-white" />
          </div>
          <h2 className="font-serif text-4xl text-stone-900 mb-2">Join Our Community</h2>
          <a href="https://instagram.com/naarimanicollective" target="_blank" rel="noopener noreferrer" className="text-rose-600 font-medium hover:text-rose-800 transition-colors">
            @naarimanicollective
          </a>
        </motion.div>

        {/* Centered & Sized IG Embed Container */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={breatheUp}
          className="w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-lg shadow-stone-200/50 border border-stone-100 bg-stone-50"
        >
          <iframe
            scrolling="no"
            aria-label="Instagram"
            className="w-full h-[683px] border-none bg-white"
            src="https://www.instagram.com/naarimanicollective/embed"
          ></iframe>
        </motion.div>

        {/* CTA Button */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={breatheUp} className="mt-2">
          <a href="https://instagram.com/naarimanicollective" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-stone-100 text-stone-900 rounded-full font-bold hover:bg-stone-200 transition-colors text-sm uppercase tracking-widest">
            Follow on Instagram
          </a>
        </motion.div>

      </div>
    </section>
  );
};


// ========================================
// 8. MAIN APP (Assembles everything)
// ========================================
export default function App() {
  const [loading, setLoading] = useState(true);

  // This hook handles the timer and scroll locking
  React.useEffect(() => {
    // Lock scrolling while loading
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      setLoading(false);
      // Restore scrolling after loader disappears
      document.body.style.overflow = 'auto';
    }, 3800); // 3.8 seconds gives the SVG time to finish drawing

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="font-sans text-stone-800 bg-[#FCFAF8] selection:bg-rose-200 selection:text-rose-900 overflow-x-hidden relative">

      {/* AnimatePresence allows the loader to animate OUT before being removed from the DOM */}
      <AnimatePresence mode="wait">
        {loading && <IntroLoader key="loader" />}
      </AnimatePresence>

      {/* The rest of the website is always here, sitting quietly behind the loader! */}
      <Navbar />
      <Hero />
      <Philosophy />
      <Story />
      <Programs />
      <TestimonialSlider />
      <About />
      <InstagramFeed />

      {/* ========================================
        CTA SECTION (Updated with fixed floating BG image)
        ========================================
      */}
      <section
        className="py-40 relative overflow-hidden"
        style={{
          // HIGH-QUALITY PARALLAX/FLOATING BG IMAGE
          backgroundImage: `linear-gradient(to bottom, rgba(252, 250, 248, 0.2), rgba(200, 50, 80, 0.7)), url(https://naari-mani-collective.odoo.com/web/image/491-a9dd5d91/image.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed', // Defines the 'floating' effect
        }}
      >
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={breatheUp}>
            {/* Text colors updated to white/light rose for readability on image */}
            <h2 className="font-serif text-5xl md:text-7xl text-white mb-8 leading-tight drop-shadow-sm">Be Part of <br /><span className="italic text-rose-100">the Change.</span></h2>
            <p className="text-xl text-stone-100 font-light mb-12 leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
              Whether you are a student, educator, professional, or mentor, you can help build a future where every girl makes informed choices with confidence.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScuEvY7Pix5HcTR1lWSKIPE7HmGSfOqO6ooZOucV0FeGW2kIw/viewform?usp=publish-editor"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-white text-rose-900 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-rose-50 transition-all shadow-lg hover:shadow-rose-900/20 hover:-translate-y-1 inline-block"
              >
                Become a Mentor
              </a>

              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScuEvY7Pix5HcTR1lWSKIPE7HmGSfOqO6ooZOucV0FeGW2kIw/viewform?usp=publish-editor"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-transparent border-2 border-white/70 text-white rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white/10 backdrop-blur-sm transition-all inline-block"
              >
                Collaborate With Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 pt-20 pb-10 border-t border-stone-800 text-stone-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <a href="#" className="font-serif text-2xl font-bold tracking-tight text-[#FCFAF8] flex items-center gap-3 mb-6">
                <img src="https://i.ibb.co/Q7bWP3fd/cropped-circle-image-5.png" alt="Naari Mani Logo" className="w-10 h-10 object-contain" />
                Naari Mani.
              </a>
              <p className="text-stone-400 font-light leading-relaxed max-w-sm mb-8">
                Bridging the gap between education and empowerment by building a Confidence Pipeline for the young women of Kerala.
              </p>

              {/* Contact Information */}
              <div className="flex flex-col space-y-6">
                <a href="mailto:naarimanicollective@gmail.com" className="text-[#FCFAF8] text-lg hover:text-rose-400 transition-colors">
                 naarimanicollective@gmail.com
                </a>

                {/* Phone Numbers Grid */}
                <div className="grid grid-cols-2 gap-y-6 gap-x-8 pt-6 border-t border-stone-800 max-w-md">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-stone-500 mb-1">English</span>
                    <a href="tel:+919072834720" className="text-stone-300 hover:text-rose-300 transition-colors font-light">+91 90728 34720</a>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-stone-500 mb-1">Malayalam</span>
                    <a href="tel:+919446564720" className="text-stone-300 hover:text-rose-300 transition-colors font-light">+91 94465 64720</a>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-stone-500 mb-1">Hindi</span>
                    <a href="tel:+919484508819" className="text-stone-300 hover:text-rose-300 transition-colors font-light">+91 94845 08819</a>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-stone-500 mb-1">Telugu</span>
                    <a href="tel:+919381424518" className="text-stone-300 hover:text-rose-300 transition-colors font-light">+91 93814 24518</a>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-[#FCFAF8] uppercase tracking-widest text-xs font-bold mb-6">Explore</h4>
              <ul className="space-y-4 font-light text-sm">
                <li><a href="#philosophy" className="hover:text-rose-300 transition-colors">Our Philosophy</a></li>
                <li><a href="#programs" className="hover:text-rose-300 transition-colors">The Ecosystem</a></li>
                <li><a href="#programs" className="hover:text-rose-300 transition-colors">The Pilot Program</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[#FCFAF8] uppercase tracking-widest text-xs font-bold mb-6">Connect</h4>
              <ul className="space-y-4 font-light text-sm">
                <li><a href="https://instagram.com/naarimanicollective" target="_blank" rel="noopener noreferrer" className="hover:text-rose-300 transition-colors">Instagram</a></li>
                <li><a href="https://forms.gle/bXBeNaaMFsrLZKvv7" className="hover:text-rose-300 transition-colors">Get Involved</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light">
            <p className="text-stone-500">
              © {new Date().getFullYear()} Naari Mani Collective. All rights reserved.
            </p>
            <p className="text-stone-500">
              Exquisitely crafted by <a href="https://themadbrogrammers.vercel.app/" className="font-medium text-stone-300 hover:text-rose-400 transition-colors tracking-widest uppercase">TheMadBrogrammers</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}