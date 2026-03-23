/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';
import { 
  Cpu, 
  Workflow, 
  GraduationCap, 
  ArrowRight, 
  Plus, 
  Minus,
  Activity,
  Shield,
  Zap,
  BarChart3,
  X,
  Phone,
  Mail,
  User,
  Download,
  FileText,
  FileCode
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- BRAND BRAIN ---
/*
<!-- BRAND BRAIN -->
### 1.1 — Business Profile
- Business model: B2B FinTech SaaS & Automation. Subscription/Enterprise.
- Sales complexity: Considered decision. Requires high trust and technical proof.
- Stage: Early-stage/Growth, establishing technical authority.

### 1.2 — Customer Archetype
- CFOs and Operations Leads in FinTech.
- Primary fear: Data security, integration friction, and ROI uncertainty.
- Goal: Feel that Maven Hunch is the "intelligent backbone" of their operations.

### 1.3 — Core Psychological Lever
- ROI / Efficiency (Data-driven). "Data-driven" was explicitly requested.

### 1.4 — Industry-Appropriate Trust Signals
- "System Operational" status, technical UI aesthetics, precision metrics, and clear workflow visualization.

### 1.5 — Copy Tone Rules
- Direct, technical, and confident.
- No exclamation marks.
- Focus on "Intelligence" and "Automation".
- Short, punchy sentences.

### 1.6 — Animation Intensity Calibration
- Moderate (Technical brand). Purposeful reveals, medium stagger.
- Easing: power2.out.

### 1.7 — 3D Element Selection
- Abstract particle field reacting to mouse. Represents data flow and intelligence.

### 1.8 — Section Selection
- HERO, SOCIAL_PROOF_BAR, FEATURES, HOW_IT_WORKS, STATS, PHILOSOPHY, FAQ, FINAL_CTA, FOOTER.
*/

// --- UTILS ---
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

gsap.registerPlugin(ScrollTrigger);

// --- COMPONENTS ---

const Navbar = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 px-6 py-3 rounded-full border border-white/10 flex items-center gap-8",
      isScrolled ? "bg-brand-bg/70 backdrop-blur-xl w-[90%] max-w-4xl" : "bg-transparent w-[95%] max-w-5xl"
    )}>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center">
          <Activity className="w-5 h-5 text-brand-bg" />
        </div>
        <span className="font-display font-bold text-xl tracking-tighter">MAVEN HUNCH</span>
      </div>
      
      <div className="hidden md:flex items-center gap-6 text-sm font-medium text-brand-text/60">
        <a href="#services" className="hover:text-brand-accent transition-colors">Services</a>
        <a href="#process" className="hover:text-brand-accent transition-colors">Process</a>
        <a href="#resources" className="hover:text-brand-accent transition-colors">Resources</a>
        <a href="#faq" className="hover:text-brand-accent transition-colors">FAQ</a>
      </div>

      <div className="ml-auto flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">System Operational</span>
        </div>
        <button 
          onClick={onContactClick}
          className="bg-brand-accent text-brand-bg px-5 py-2 rounded-full text-sm font-bold hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)]"
        >
          Contact Us
        </button>
      </div>
    </nav>
  );
};

const ContactModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-brand-bg/80 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-brand-card border border-brand-accent/20 rounded-[2.5rem] w-full max-w-lg p-8 md:p-12 shadow-[0_0_50px_rgba(0,242,255,0.1)] overflow-hidden">
        <div className="absolute top-0 right-0 p-6">
          <button onClick={onClose} className="text-brand-text/40 hover:text-brand-accent transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter">Get in <span className="text-brand-accent italic">Touch</span></h2>
            <p className="text-brand-text/60 text-sm">Fill out the form below and our team will reach out shortly.</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-brand-accent uppercase tracking-widest font-bold">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text/20" />
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-brand-accent/50 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-brand-accent uppercase tracking-widest font-bold">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text/20" />
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-brand-accent/50 focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-brand-accent uppercase tracking-widest font-bold">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text/20" />
                  <input 
                    type="tel" 
                    placeholder="+1 (555) 000-0000" 
                    className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-brand-accent/50 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono text-brand-accent uppercase tracking-widest font-bold">Interested Service</label>
              <select className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 px-4 text-sm focus:border-brand-accent/50 focus:outline-none transition-colors appearance-none cursor-pointer">
                <option value="ai-saas">AI SaaS</option>
                <option value="business-automation">Business Automation</option>
                <option value="ai-learning">AI Learning</option>
              </select>
            </div>

            <button className="w-full bg-brand-accent text-brand-bg py-4 rounded-2xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(0,242,255,0.2)] mt-4">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const Hero = ({ onContactClick }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true,
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particles
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 10;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.005,
      color: '#06B6D4',
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 3;

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) - 0.5;
      mouseY = (event.clientY / window.innerHeight) - 0.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      particlesMesh.rotation.y += 0.001;
      
      // Smooth mouse reaction
      particlesMesh.rotation.x += (mouseY * 0.1 - particlesMesh.rotation.x) * 0.05;
      particlesMesh.rotation.y += (mouseX * 0.1 - particlesMesh.rotation.y) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // GSAP Entrance
    const ctx = gsap.context(() => {
      gsap.from('.hero-content > *', {
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        delay: 0.5
      });
      gsap.from(canvasRef.current, {
        opacity: 0,
        duration: 2,
        delay: 0.2
      });
    }, containerRef);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-end pb-24 px-8 md:px-16">
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent z-10" />
      
      <div className="hero-content relative z-20 max-w-4xl space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20">
          <Zap className="w-3 h-3 text-brand-accent" />
          <span className="text-[10px] font-mono text-brand-accent uppercase tracking-widest font-bold">Next-Gen FinTech Intelligence</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-bold leading-[0.9] tracking-tighter">
          Automating the <br />
          <span className="italic font-serif text-brand-accent">AI Driven Business Flow</span>
        </h1>
        
        <p className="text-brand-text/60 max-w-lg text-lg leading-relaxed">
          Maven Hunch integrates advanced AI SaaS and autonomous workflows into your business infrastructure. Precision automation for data-driven institutions.
        </p>
        
        <div className="flex flex-wrap gap-4 pt-4">
          <button 
            onClick={onContactClick}
            className="bg-brand-accent text-brand-bg px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform group shadow-[0_0_30px_rgba(0,242,255,0.3)]"
          >
            Contact Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a href="#services" className="bg-white/5 border border-white/10 backdrop-blur-sm text-brand-text px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors flex items-center">
            Explore Services
          </a>
        </div>
      </div>
    </section>
  );
};

const SocialProofTicker = () => {
  const logos = ["FINTECH OS", "QUANTUM CAPITAL", "NEO BANK", "BLOCK LEDGER", "PRIME ASSET", "DATA CORE"];
  const stats = ["$2.4B Processed", "99.9% Uptime", "150+ Integrations", "ISO 27001 Certified"];

  return (
    <section className="py-12 border-y border-white/5 bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-brand-bg to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-brand-bg to-transparent z-10" />
      
      <div className="flex flex-col gap-8">
        <div className="flex overflow-hidden whitespace-nowrap group">
          <div className="flex animate-scroll group-hover:[animation-play-state:paused]">
            {[...logos, ...logos].map((logo, i) => (
              <span key={i} className="mx-12 text-2xl font-display font-black text-white/20 tracking-tighter">
                {logo}
              </span>
            ))}
          </div>
        </div>
        <div className="flex overflow-hidden whitespace-nowrap group">
          <div className="flex animate-scroll-reverse group-hover:[animation-play-state:paused]">
            {[...stats, ...stats].map((stat, i) => (
              <div key={i} className="mx-12 flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                <span className="text-xs font-mono text-brand-text/40 uppercase tracking-widest font-medium">
                  {stat}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll { animation: scroll 30s linear infinite; }
        .animate-scroll-reverse { animation: scroll-reverse 30s linear infinite; }
      `}</style>
    </section>
  );
};

const Features = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        opacity: 0,
        y: 40,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power2.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={containerRef} className="py-32 px-8 md:px-16 max-w-7xl mx-auto">
      <div className="mb-20 space-y-4">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
          Our <span className="text-brand-accent italic">Services</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-brand-text/60 text-sm max-w-5xl">
          <p>
            <strong className="text-brand-accent block mb-1">AI SaaS</strong>
            Scalable, cloud-native intelligence platforms that integrate seamlessly into your existing infrastructure to provide real-time insights and predictive capabilities.
          </p>
          <p>
            <strong className="text-brand-accent block mb-1">Business Workflow Automation</strong>
            End-to-end automation of complex business processes, reducing manual intervention, eliminating errors, and accelerating operational efficiency across all departments.
          </p>
          <p>
            <strong className="text-brand-accent block mb-1">AI Learning</strong>
            Custom-trained machine learning models that adapt to your specific business data, evolving over time to provide increasingly accurate and personalized intelligence.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Card 1: AI SaaS */}
        <div className="feature-card group bg-brand-card border border-white/5 rounded-[2.5rem] p-8 hover:border-brand-accent/30 transition-all duration-500 flex flex-col h-full shadow-[0_0_40px_rgba(0,242,255,0.05)]">
          <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,242,255,0.2)]">
            <Cpu className="w-6 h-6 text-brand-accent" />
          </div>
          <h3 className="text-2xl font-bold mb-4">AI SaaS</h3>
          <p className="text-brand-text/60 text-sm leading-relaxed mb-8">
            Cloud-native AI platforms designed for high-frequency data processing and predictive analytics.
          </p>
          
          <div className="mt-auto bg-black/40 rounded-2xl p-4 border border-white/5">
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center justify-between">
                  <div className="h-1.5 w-24 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-accent w-2/3 animate-pulse" />
                  </div>
                  <span className="text-[10px] font-mono text-brand-accent">ACTIVE</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 2: AI Automation */}
        <div className="feature-card group bg-brand-card border border-white/5 rounded-[2.5rem] p-8 hover:border-brand-purple/30 transition-all duration-500 flex flex-col h-full shadow-[0_0_40px_rgba(189,0,255,0.05)]">
          <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(189,0,255,0.2)]">
            <Workflow className="w-6 h-6 text-brand-purple" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Business Workflow Automation</h3>
          <p className="text-brand-text/60 text-sm leading-relaxed mb-8">
            End-to-end business process automation that eliminates manual friction in financial operations.
          </p>
          
          <div className="mt-auto bg-black/40 rounded-2xl p-4 border border-white/5 font-mono text-[10px] text-brand-purple/60">
            <div className="space-y-1">
              <p>{'>'} INITIALIZING_PROTOCOL_X</p>
              <p className="text-brand-purple">{'>'} OPTIMIZING_LEDGER_SYNC</p>
              <p>{'>'} SUCCESS_RATE: 99.98%</p>
            </div>
          </div>
        </div>

        {/* Card 3: AI Learning */}
        <div className="feature-card group bg-brand-card border border-white/5 rounded-[2.5rem] p-8 hover:border-emerald-500/30 transition-all duration-500 flex flex-col h-full shadow-[0_0_40px_rgba(16,185,129,0.05)]">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <GraduationCap className="w-6 h-6 text-emerald-500" />
          </div>
          <h3 className="text-2xl font-bold mb-4">AI Learning</h3>
          <p className="text-brand-text/60 text-sm leading-relaxed mb-8">
            Adaptive models that learn from your unique business data to provide custom intelligence.
          </p>
          
          <div className="mt-auto bg-black/40 rounded-2xl p-4 border border-white/5">
            <div className="flex items-end gap-1 h-12">
              {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-emerald-500/20 rounded-t-sm transition-all duration-1000"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Discovery", desc: "We audit your current workflows to identify high-impact automation targets." },
    { title: "Integration", desc: "Our AI agents are deployed into your existing stack with zero downtime." },
    { title: "Optimization", desc: "Continuous learning loops refine accuracy and speed in real-time." }
  ];

  return (
    <section id="process" className="py-32 bg-black/20">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid md:grid-cols-3 gap-16 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-accent/20 to-transparent" />
          
          {steps.map((step, i) => (
            <div key={i} className="relative space-y-6">
              <div className="w-16 h-16 rounded-full bg-brand-bg border border-brand-accent/30 flex items-center justify-center text-2xl font-mono font-bold text-brand-accent relative z-10">
                0{i + 1}
              </div>
              <h3 className="text-2xl font-bold">{step.title}</h3>
              <p className="text-brand-text/60 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { value: 85, suffix: "%", label: "Reduction in Manual Tasks" },
    { value: 12, suffix: "x", label: "Faster Data Processing" },
    { value: 99, suffix: ".9%", label: "Accuracy in Automation" }
  ];

  return (
    <section className="py-32 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-8 md:px-16 grid md:grid-cols-3 gap-12 text-center">
        {stats.map((stat, i) => (
          <div key={i} className="space-y-2">
            <div className="text-6xl md:text-8xl font-bold tracking-tighter text-brand-accent">
              {stat.value}{stat.suffix}
            </div>
            <div className="text-xs font-mono text-brand-text/40 uppercase tracking-widest font-bold">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Philosophy = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.phi-word', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        opacity: 0,
        y: 20,
        stagger: 0.05,
        duration: 0.5,
        ease: 'power2.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const text = "Most FinTech focuses on legacy speed. We focus on Autonomous Intelligence. Data is the fuel, but Maven Hunch is the engine.";
  const words = text.split(' ');

  return (
    <section id="philosophy" ref={containerRef} className="py-48 px-8 md:px-16 relative overflow-hidden bg-brand-bg">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop" 
          alt="Abstract Tech" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="text-xs font-mono text-brand-accent uppercase tracking-[0.5em] mb-12 font-bold">The Manifesto</div>
        <h2 className="text-4xl md:text-7xl font-bold leading-tight tracking-tighter">
          {words.map((word, i) => (
            <span key={i} className={cn(
              "phi-word inline-block mr-[0.25em]",
              word === "Autonomous" || word === "Intelligence." ? "text-brand-accent italic font-serif" : ""
            )}>
              {word}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
};

const Downloads = () => {
  const resources = [
    { 
      title: "Company Brochure 2026", 
      desc: "Comprehensive overview of Maven Hunch's AI solutions and enterprise offerings.",
      type: "PDF",
      size: "4.2 MB",
      icon: FileText
    },
    { 
      title: "Technical Whitepaper", 
      desc: "Deep dive into our autonomous workflow engine and predictive SaaS architecture.",
      type: "PDF",
      size: "12.8 MB",
      icon: FileCode
    },
    { 
      title: "Case Study: FinTech Scale", 
      desc: "How a leading neo-bank achieved 85% automation with Maven Hunch.",
      type: "PDF",
      size: "2.1 MB",
      icon: BarChart3
    }
  ];

  return (
    <section id="resources" className="py-32 px-8 md:px-16 max-w-7xl mx-auto">
      <div className="mb-16 space-y-4">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
          Technical <span className="text-brand-accent italic">Resources</span>
        </h2>
        <p className="text-brand-text/60 max-w-xl">
          Download our detailed documentation, whitepapers, and case studies to understand the power of Maven Hunch.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {resources.map((res, i) => (
          <div key={i} className="group bg-brand-card border border-white/5 rounded-[2.5rem] p-8 hover:border-brand-accent/30 transition-all duration-500 flex flex-col h-full shadow-[0_0_40px_rgba(0,242,255,0.02)]">
            <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,242,255,0.1)]">
              <res.icon className="w-6 h-6 text-brand-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-4">{res.title}</h3>
            <p className="text-brand-text/60 text-sm leading-relaxed mb-8 flex-grow">
              {res.desc}
            </p>
            
            <div className="flex items-center justify-between pt-6 border-t border-white/5">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-brand-accent uppercase tracking-widest font-bold">{res.type}</span>
                <span className="text-[10px] font-mono text-brand-text/40 uppercase tracking-widest">{res.size}</span>
              </div>
              <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-bg transition-all group/btn">
                <Download className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "How secure is Maven Hunch with financial data?", a: "We employ bank-grade AES-256 encryption and are ISO 27001 compliant. Your data never leaves your secure environment unless explicitly authorized." },
    { q: "Does it integrate with my existing ERP/CRM?", a: "Yes. We have native connectors for SAP, Oracle, Salesforce, and most modern FinTech APIs. Custom integrations are handled by our engineering team." },
    { q: "What is the typical ROI timeline?", a: "Most clients see a positive ROI within 90 days of full deployment, primarily through labor cost reduction and error elimination." },
    { q: "Is AI Learning custom to my business?", a: "Absolutely. We train isolated models on your historical data to ensure the intelligence is specific to your unique business logic." }
  ];

  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-32 px-8 md:px-16 max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-16 tracking-tighter">Frequently Asked <span className="text-brand-accent">Questions</span></h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-white/5 pb-4">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between py-4 text-left group"
            >
              <span className="text-lg font-bold group-hover:text-brand-accent transition-colors">{faq.q}</span>
              {openIndex === i ? <Minus className="w-5 h-5 text-brand-accent" /> : <Plus className="w-5 h-5 text-brand-text/40" />}
            </button>
            <div className={cn(
              "overflow-hidden transition-all duration-500",
              openIndex === i ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"
            )}>
              <p className="text-brand-text/60 leading-relaxed">{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 px-8 md:px-16 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
                Contact <span className="text-brand-accent italic">Us</span>
              </h2>
              <p className="text-brand-text/60 max-w-md">
                Have questions or ready to start your automation journey? Reach out to our team of experts.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-brand-accent uppercase tracking-widest font-bold mb-1">Email Us</p>
                  <a href="mailto:INFO@MAVENHUNCH.IN" className="text-lg font-bold hover:text-brand-accent transition-colors">INFO@MAVENHUNCH.IN</a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-brand-accent uppercase tracking-widest font-bold mb-1">Call Us</p>
                  <a href="tel:+918178793450" className="text-lg font-bold hover:text-brand-accent transition-colors">+91-8178793450</a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            <div className="bg-brand-card border border-white/5 p-8 rounded-[2.5rem] space-y-4 shadow-[0_0_30px_rgba(0,242,255,0.03)]">
              <div className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-brand-accent" />
              </div>
              <h4 className="text-xl font-bold">Main Office</h4>
              <p className="text-sm text-brand-text/60 leading-relaxed">
                312, 3RD FLOOR WADHVA COMPLEX LAXMI NAGAR, DELHI-110092
              </p>
            </div>

            <div className="bg-brand-card border border-white/5 p-8 rounded-[2.5rem] space-y-4 shadow-[0_0_30px_rgba(0,242,255,0.03)]">
              <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center">
                <Workflow className="w-5 h-5 text-brand-purple" />
              </div>
              <h4 className="text-xl font-bold">Branch Office</h4>
              <p className="text-sm text-brand-text/60 leading-relaxed">
                906- NILAYA GREENS, RAJ NAGAR EXTN GHAZIABAD UP 201017
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-32 px-8 md:px-16">
      <div className="max-w-7xl mx-auto bg-brand-accent rounded-[3.5rem] p-12 md:p-24 text-brand-bg text-center space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <h2 className="text-4xl md:text-7xl font-bold tracking-tighter leading-none">
          Ready to Automate <br />
          <span className="italic font-serif opacity-80">Your Intelligence?</span>
        </h2>
        <p className="text-brand-bg/70 max-w-xl mx-auto text-lg font-medium">
          Join the leading FinTech institutions using Maven Hunch to drive autonomous growth.
        </p>
        <button className="bg-brand-bg text-brand-accent px-12 py-5 rounded-full font-black text-lg hover:scale-105 transition-transform">
          Contact Us Now
        </button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black/40 pt-24 pb-12 px-8 md:px-16 rounded-t-[3.5rem] border-t border-white/5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-24">
        <div className="col-span-2 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-brand-bg" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tighter">MAVEN HUNCH</span>
          </div>
          <p className="text-brand-text/40 max-w-sm text-sm leading-relaxed">
            The intelligent backbone for modern financial institutions. Autonomous workflows, predictive SaaS, and adaptive learning.
          </p>
        </div>
        
        <div className="space-y-6">
          <h4 className="font-mono text-[10px] uppercase tracking-widest font-bold text-brand-accent">Services</h4>
          <ul className="space-y-3 text-sm text-brand-text/60">
            <li><a href="#services" className="hover:text-brand-accent transition-colors">AI SaaS</a></li>
            <li><a href="#services" className="hover:text-brand-accent transition-colors">Business Automation</a></li>
            <li><a href="#services" className="hover:text-brand-accent transition-colors">AI Learning</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-mono text-[10px] uppercase tracking-widest font-bold text-brand-accent">Contact</h4>
          <ul className="space-y-3 text-sm text-brand-text/60">
            <li><a href="mailto:INFO@MAVENHUNCH.IN" className="hover:text-brand-accent transition-colors">INFO@MAVENHUNCH.IN</a></li>
            <li><a href="tel:+918178793450" className="hover:text-brand-accent transition-colors">+91-8178793450</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">All Systems Nominal</span>
        </div>
        <p className="text-[10px] font-mono text-brand-text/20 uppercase tracking-widest">
          © {new Date().getFullYear()} MAVEN HUNCH. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (dotRef.current && ringRef.current) {
        // Direct follow for dot
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        
        // Lerp follow for ring
        gsap.to(ringRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.5,
          ease: 'power2.out'
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999]">
      <div ref={dotRef} className="fixed top-0 left-0 w-2 h-2 bg-brand-accent rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div ref={ringRef} className="fixed top-0 left-0 w-8 h-8 border border-brand-accent/30 rounded-full -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
};

export default function App() {
  const containerRef = useRef(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    // Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Sync Lenis with GSAP
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Page Load Sequence
    const tl = gsap.timeline();
    tl.from('.loader-text', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' })
      .to('.loader-overlay', { y: '-100%', duration: 1, ease: 'power4.inOut', delay: 0.5 })
      .to(containerRef.current, { opacity: 1, duration: 0.5 }, "-=0.5");

    return () => {
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, []);

  return (
    <div ref={containerRef} className="opacity-0">
      <div className="noise-overlay" />
      <CustomCursor />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      
      {/* Loader Overlay */}
      <div className="loader-overlay fixed inset-0 bg-brand-bg z-[200] flex items-center justify-center">
        <div className="loader-text flex items-center gap-3">
          <Activity className="w-8 h-8 text-brand-accent animate-pulse" />
          <span className="font-display font-bold text-3xl tracking-tighter">MAVEN HUNCH</span>
        </div>
      </div>

      <Navbar onContactClick={() => setIsContactOpen(true)} />
      
      <main>
        <Hero onContactClick={() => setIsContactOpen(true)} />
        <SocialProofTicker />
        <Features />
        <Process />
        <Stats />
        <Philosophy />
        <Downloads />
        <FAQ />
        <ContactSection />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}
