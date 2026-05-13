'use client';
import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import anime from 'animejs';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function FeatureCardDetailed({ number, label, title, description, icon }: { number: string, label: string, title: string, description: string, icon: React.ReactNode }) {
  return (
    <div className="feature-card opacity-0 bg-neutral-950/80 border border-white/10 rounded-[32px] p-8 md:p-10 min-h-[320px] backdrop-blur hover:border-white/20 transition-colors duration-500 relative overflow-hidden group flex flex-col justify-between">
      <div className="absolute -right-8 -bottom-10 text-[180px] font-medium leading-none text-white/[0.03] select-none pointer-events-none group-hover:text-white/[0.06] transition-colors duration-500">
        {number}
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[11px] tracking-widest text-white/70 lowercase">
            {label}
          </span>
          <div className="icon-wrapper w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 group-hover:text-white transition-colors duration-300">
            <svg className="stroke-icon w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {icon}
            </svg>
          </div>
        </div>
        
        <h3 className="text-2xl md:text-3xl font-medium mb-4">{title}</h3>
        <p className="text-white/50 text-sm md:text-base leading-relaxed max-w-[90%]">
          {description}
        </p>
      </div>
      <div className="special-dot absolute top-4 right-4 w-2 h-2 rounded-full bg-white opacity-0" />
    </div>
  );
}

function LiveDashboard() {
  const [data, setData] = useState({ requests: 12450892, blocked: 43289, bandwidth: 45.2 });
  const [logs, setLogs] = useState<{ id: number, ip: string, status: string, time: string, origin: string }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        requests: prev.requests + Math.floor(Math.random() * 50),
        blocked: prev.blocked + (Math.random() > 0.7 ? 1 : 0),
        bandwidth: parseFloat((prev.bandwidth + (Math.random() * 4 - 2)).toFixed(1))
      }));
      
      if (Math.random() > 0.2) {
        setLogs(prev => {
          const regions = ['US-East', 'EU-Central', 'AP-South', 'US-West', 'SA-East'];
          const newLog = {
            id: Date.now(),
            ip: `192.168.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`,
            status: Math.random() > 0.8 ? 'blocked' : 'analyzed',
            time: new Date().toLocaleTimeString('en-US', { hour12: false }),
            origin: regions[Math.floor(Math.random() * regions.length)]
          };
          return [newLog, ...prev].slice(0, 10);
        });
      }
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative z-10 w-full h-[600px] flex flex-col md:flex-row gap-6">
      {/* Sidebar Navigation */}
      <div className="hidden md:flex flex-col w-64 border-r border-white/5 pr-6">
        <div className="font-medium text-white/40 tracking-widest uppercase text-xs mb-10 pl-2">Console</div>
        <div className="space-y-2">
          {['Overview', 'Threats', 'Network Nodes', 'Access Control', 'Settings'].map((item, i) => (
            <div key={item} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${i === 0 ? 'bg-white/10 text-white' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-white' : 'bg-transparent border border-white/30'}`}></div>
              {item}
            </div>
          ))}
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 rounded-2xl p-6 border border-white/[0.05] flex flex-col justify-between h-32 relative overflow-hidden group hover:border-white/20 transition-colors">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-white/40 text-xs tracking-widest uppercase">Total Requests</div>
            <div className="text-3xl font-medium tabular-nums">{data.requests.toLocaleString('en-US')}</div>
          </div>
          <div className="bg-white/5 rounded-2xl p-6 border border-white/[0.05] flex flex-col justify-between h-32 relative overflow-hidden group hover:border-red-500/30 transition-colors">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-white/40 text-xs tracking-widest uppercase">Threats Blocked</div>
            <div className="text-3xl font-medium text-red-400 tabular-nums">{data.blocked.toLocaleString('en-US')}</div>
          </div>
          <div className="bg-white/5 rounded-2xl p-6 border border-white/[0.05] flex flex-col justify-between h-32 relative overflow-hidden group hover:border-blue-500/30 transition-colors">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-white/40 text-xs tracking-widest uppercase">Bandwidth (TB/s)</div>
            <div className="text-3xl font-medium text-blue-400 tabular-nums">{data.bandwidth.toFixed(1)}</div>
          </div>
        </div>
        
        {/* Bottom Section - Live Activity */}
        <div className="flex-1 bg-white/5 rounded-2xl border border-white/[0.05] p-6 flex flex-col relative overflow-hidden">
          <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
            <div className="text-white/80 text-sm font-medium tracking-wide">Live Traffic Stream</div>
            <div className="flex items-center gap-2 text-xs text-green-400 font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              active
            </div>
          </div>
          
          <div className="flex-1 overflow-hidden relative" style={{ maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)' }}>
            <div className="absolute inset-0 flex flex-col gap-1">
              {logs.map((log) => (
                <div key={log.id} className="flex items-center justify-between text-xs py-2.5 border-b border-white/[0.02] transition-all">
                  <div className="text-white/30 font-mono w-20">{log.time}</div>
                  <div className="text-white/60 font-mono w-32">{log.ip}</div>
                  <div className="text-white/40 hidden md:block w-24">{log.origin}</div>
                  <div className={`px-2 py-1 rounded text-[10px] uppercase tracking-wider font-medium font-mono ${log.status === 'blocked' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-white/5 text-white/50 border border-white/5'}`}>
                    {log.status === 'analyzed' ? 'passed' : log.status}
                  </div>
                </div>
              ))}
              {logs.length === 0 && (
                <div className="text-white/30 text-sm text-center py-10 font-mono">Awaiting traffic data...</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const container = useRef<HTMLDivElement>(null);

  // Intersection Observer for Anime.js Scroll effects
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            
            // Reusable fade up
            if (entry.target.classList.contains('anime-fade-up')) {
              anime({
                targets: entry.target,
                translateY: [40, 0],
                opacity: [0, 1],
                duration: 1200,
                easing: 'easeOutExpo',
              });
              observer.unobserve(entry.target);
            }

            // Feature Grid special staggered elastic entrance + SVG drawing
            if (entry.target.classList.contains('anime-features-grid')) {
              const cards = entry.target.querySelectorAll('.feature-card');
              const icons = entry.target.querySelectorAll('.stroke-icon path');
              const dots = entry.target.querySelectorAll('.special-dot');

              const tl = anime.timeline({
                easing: 'easeOutElastic(1, .8)',
              });

              // Card Entrance
              tl.add({
                targets: cards,
                translateY: [100, 0],
                opacity: [0, 1],
                scale: [0.95, 1],
                duration: 1200,
                delay: anime.stagger(150),
              })
              // Icon wrapper slight bounce
              .add({
                targets: entry.target.querySelectorAll('.icon-wrapper'),
                scale: [0, 1],
                rotate: ['-15deg', '0deg'],
                duration: 800,
                easing: 'easeOutElastic(1, .6)',
                delay: anime.stagger(150)
              }, '-=1000')
              // SVG outline drawing magic
              .add({
                targets: icons,
                strokeDashoffset: [anime.setDashoffset, 0],
                easing: 'easeInOutSine',
                duration: 1000,
                delay: anime.stagger(150)
              }, '-=800')
              // Little cool dot appearing
              .add({
                targets: dots,
                opacity: [0, 0.5],
                scale: [0, 1],
                translateY: [20, 0],
                duration: 600,
                easing: 'easeOutBack',
                delay: anime.stagger(150)
              }, '-=800');

              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('.anime-fade-up').forEach((el) => observer.observe(el));
    document.querySelectorAll('.anime-features-grid').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    // Hero Animations
    const tl = gsap.timeline();
    
    tl.fromTo('.nav-element', { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' })
      .fromTo('.hero-title', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power4.out' }, '-=0.5')
      .fromTo('.hero-desc', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5')
      .fromTo('.stat-block', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, ease: 'back.out(1.7)' }, '-=0.5');

    // Parallax video
    gsap.to('.hero-video', {
      yPercent: 50,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

  }, { scope: container });

  return (
    <main ref={container} className="bg-black text-white selection:bg-white selection:text-black min-h-screen">
      <section className="hero-section relative h-screen w-full overflow-hidden bg-black">
        <video
          className="hero-video absolute inset-0 w-full h-[120%] object-cover -top-[10%]"
          autoPlay
          loop
          muted
          playsInline
          src="/tornado-goat.mp4"
        />
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        
        <nav className="absolute z-20 px-6 md:px-10 pt-6 top-0 left-0 right-0 flex items-center justify-between gap-4">
          <div className="nav-element flex items-center gap-2 bg-neutral-900/90 backdrop-blur rounded-full pl-4 pr-6 py-3">
            <svg viewBox="0 0 256 256" className="h-5 w-5" fill="#ffffff">
               <path d="M 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 128 L 64 128 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z M 128 64 L 128 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 Z M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 128 0 L 192 0 Z"/>
            </svg>
            <span className="text-white text-sm font-normal tracking-tight">securify</span>
          </div>
          
          <div className="nav-element hidden md:flex items-center gap-1 bg-neutral-900/90 backdrop-blur rounded-full px-3 py-2">
            {['platform', 'solutions', 'company', 'support'].map(link => (
              <a key={link} href="#" className="text-neutral-300 hover:text-white transition-colors text-sm px-5 py-2 rounded-full">
                {link}
              </a>
            ))}
          </div>
          
          <button className="nav-element bg-white text-black text-sm font-normal rounded-full px-6 py-3 hover:bg-neutral-200 transition-colors">
            get started
          </button>
        </nav>

        <div className="relative h-full w-full z-20 overflow-hidden">
          <h1 className="hero-title pt-10 absolute text-white font-medium text-[14vw] md:text-[13vw] left-4 md:left-10 top-[18%]">
            protect
          </h1>
          <h1 className="hero-title absolute text-white font-medium text-[14vw] md:text-[13vw] right-4 md:right-10 top-[38%]">
            your
          </h1>
          <h1 className="hero-title absolute text-white font-medium text-[14vw] md:text-[13vw] left-[18%] md:left-[28%] top-[58%]">
            data
          </h1>

          <p className="hero-desc absolute left-6 md:left-10 top-[46%] max-w-[240px] text-[15px] leading-snug text-white/90">
            we are guarding your data with utmost care, empowering you with privacy everywhere
          </p>

          {/* Stat block top-right */}
          <div className="stat-block absolute right-6 md:right-24 top-[14%]">
            <div className="flex items-center gap-3 justify-end">
              <div className="hidden md:block h-px w-24 bg-white/40 rotate-[20deg]"></div>
              <span className="text-4xl md:text-5xl font-medium tracking-tight">+65k</span>
            </div>
            <p className="text-xs md:text-sm text-white/70 mt-1 text-right">startups use</p>
          </div>

          {/* Stat block bottom-left */}
          <div className="stat-block absolute left-6 md:left-20 bottom-20 md:bottom-24">
            <div className="flex items-center gap-3">
              <span className="text-4xl md:text-5xl font-medium tracking-tight">+1.5b</span>
              <div className="hidden md:block h-px w-24 bg-white/40 rotate-[-20deg]"></div>
            </div>
            <p className="text-xs md:text-sm text-white/70 mt-1">gb data was protected</p>
          </div>

          {/* Stat block bottom-right */}
          <div className="stat-block absolute right-6 md:right-20 bottom-16 md:bottom-20">
            <div className="flex items-center gap-3 justify-end">
              <div className="hidden md:block h-px w-24 bg-white/40 rotate-[-20deg]"></div>
              <span className="text-4xl md:text-5xl font-medium tracking-tight">+300k</span>
            </div>
            <p className="text-xs md:text-sm text-white/70 mt-1 text-right">downloads</p>
          </div>
        </div>
        
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black z-20"></div>
      </section>

      {/* Section 1 - Trusted By */}
      <section className="py-16 md:py-20 border-y border-white/10 bg-black">
        <div className="max-w-6xl mx-auto px-6 md:px-20 text-center">
          <p className="anime-fade-up opacity-0 text-white/50 text-sm mb-12 tracking-wide font-medium">
            trusted by teams securing the modern internet
          </p>
          <div className="anime-fade-up opacity-0 flex flex-wrap justify-center items-center gap-10 md:gap-16">
            <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity duration-300">
              <svg className="h-6 w-auto text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 22h20L12 2z" />
              </svg>
              <span className="font-bold text-xl tracking-tight">acme</span>
            </div>
            <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity duration-300">
              <svg className="h-6 w-auto text-white" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10" fillOpacity="0.5" />
                <circle cx="12" cy="12" r="5" />
              </svg>
              <span className="font-bold text-xl tracking-tight">quantum</span>
            </div>
            <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity duration-300">
              <svg className="h-6 w-auto text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 12h4l3-9 5 18 3-9h5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-bold text-xl tracking-tight">echo</span>
            </div>
            <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity duration-300">
              <svg className="h-5 w-auto text-white" viewBox="0 0 24 24" fill="currentColor">
                <rect x="3" y="3" width="18" height="18" rx="2" fillOpacity="0.5" />
                <rect x="7" y="7" width="10" height="10" rx="1" />
              </svg>
              <span className="font-bold text-xl tracking-tight">cipher</span>
            </div>
            <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity duration-300">
              <svg className="h-6 w-auto text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l10 5v10l-10 5-10-5V7l10-5z" fillOpacity="0.5" />
                <path d="M12 12l10-5M12 12v10M12 12L2 7" stroke="white" strokeWidth="1.5" />
              </svg>
              <span className="font-bold text-xl tracking-tight">vortex</span>
            </div>
            <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity duration-300">
              <svg className="h-6 w-auto text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 4h16v16H4V4z" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" />
              </svg>
              <span className="font-bold text-xl tracking-tight">nexus</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 - Features Grid */}
      <section className="py-32 px-6 md:px-20 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="anime-fade-up opacity-0 space-y-6 mb-20 text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
              security that scales <br className="hidden md:block"/> with your growth
            </h2>
            <p className="text-white/60 text-lg max-w-[500px] leading-relaxed mx-auto md:mx-0">
              our platform adapts to your infrastructure, providing continuous protection without compromising on performance or stability.
            </p>
          </div>
          
          <div className="anime-features-grid grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeatureCardDetailed 
              number="01"
              label="encryption"
              title="end-to-end encryption"
              description="military-grade encryption for all your data in transit and at rest. we utilize the latest cryptographic standards to ensure zero leaks."
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />}
            />
            <FeatureCardDetailed 
              number="02"
              label="monitoring"
              title="real-time threat detection"
              description="ai-powered anomaly detection scans your network continuously, identifying and mitigating threats before they materialize."
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />}
            />
            <FeatureCardDetailed 
              number="03"
              label="deployment"
              title="cloud-native infrastructure"
              description="deploy seamlessly across aws, gcp, azure. our distributed nodes operate close to your users for minimal latency."
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />}
            />
            <FeatureCardDetailed 
              number="04"
              label="access"
              title="zero-trust architecture"
              description="trust nothing, verify everything. granular access controls ensure only authenticated entities interact with your systems."
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />}
            />
          </div>
        </div>
      </section>

      {/* Section 3 - Dashboard Showcase */}
      <section className="py-32 px-6 md:px-10 bg-black overflow-hidden flex flex-col items-center">
        <h2 className="anime-fade-up opacity-0 text-3xl md:text-5xl font-medium tracking-tight mb-16 text-center">
          complete visibility over every layer
        </h2>
        
        <div className="anime-fade-up opacity-0 relative w-full max-w-6xl mx-auto rounded-[40px] bg-neutral-950 border border-white/10 p-6 shadow-[0_0_100px_rgba(255,255,255,0.02)]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-white/5 blur-[120px] rounded-full pointer-events-none"></div>
          
          <LiveDashboard />
        </div>
      </section>

      {/* Section 4 - Metrics */}
      <section className="py-32 px-6 md:px-20 bg-black border-y border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="flex-1">
            <h2 className="anime-fade-up opacity-0 text-6xl md:text-8xl font-medium tracking-tight leading-[0.9]">
              built for <br/>
              <span className="text-white/40">modern scale</span>
            </h2>
          </div>
          
          <div className="flex-1 w-full space-y-12">
            {[
              { num: "+99.99%", text: "uptime sla guarantee for enterprise" },
              { num: "+4m", text: "daily requests analyzed and filtered" },
              { num: "+180", text: "global edge nodes protecting your data" }
            ].map((metric, i) => (
              <div key={i} className="anime-fade-up opacity-0 border-t border-white/10 pt-8 flex flex-col gap-2">
                <div className="text-5xl md:text-7xl font-medium tracking-tight">{metric.num}</div>
                <div className="text-white/50 text-sm">{metric.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 - Testimonial */}
      <section className="py-40 px-6 md:px-20 bg-black flex justify-center items-center">
        <div className="anime-fade-up opacity-0 max-w-4xl text-center">
          <div className="mb-12 inline-block">
            <svg className="w-8 h-8 text-white/30" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-normal mb-16">
            “securify completely changed how we manage infrastructure security across global teams. the zero-trust implementation was flawless.”
          </h2>
          
          <div className="inline-flex items-center gap-4 bg-white/5 border border-white/10 rounded-full p-2 pr-6 backdrop-blur">
            <div className="w-12 h-12 bg-neutral-800 rounded-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop" alt="avatar" className="w-full h-full object-cover grayscale" />
            </div>
            <div className="text-left">
              <div className="text-sm font-medium">marcus chen</div>
              <div className="text-xs text-white/50">cto at globalscale</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 - Pricing */}
      <section className="py-32 px-6 md:px-20 bg-black border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="anime-fade-up opacity-0 text-5xl md:text-7xl font-medium tracking-tight text-center mb-24">
            simple pricing
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center cursor-default">
            
            {/* Starter Plan */}
            <div className="anime-fade-up opacity-0 bg-neutral-950 border border-white/10 rounded-[32px] p-10 hover:border-white/20 transition-colors duration-500">
              <div className="text-white/50 text-sm mb-4 tracking-wide lowercase">starter</div>
              <div className="text-5xl font-medium mb-2">$49<span className="text-xl text-white/40">/mo</span></div>
              <div className="text-sm text-white/50 mb-10 border-b border-white/10 pb-10">perfect for small teams.</div>
              
              <ul className="space-y-4 mb-10 text-sm text-white/80">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>upto 5 users</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>basic analytics</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>community support</li>
              </ul>
              <button className="w-full py-4 rounded-full border border-white/20 text-sm font-medium hover:bg-white hover:text-black transition-colors">
                start free
              </button>
            </div>

            {/* Growth Plan */}
            <div className="anime-fade-up opacity-0 bg-neutral-900 shadow-[0_0_50px_rgba(255,255,255,0.05)] border border-white/30 rounded-[32px] p-10 scale-100 xl:scale-[1.03] relative z-10 transition-transform duration-500">
              <div className="absolute top-0 right-10 -translate-y-1/2 px-3 py-1 bg-white text-black text-[10px] font-bold lowercase tracking-widest rounded-full">most popular</div>
              <div className="text-white/70 text-sm mb-4 tracking-wide lowercase">growth</div>
              <div className="text-5xl font-medium mb-2">$199<span className="text-xl text-white/40">/mo</span></div>
              <div className="text-sm text-white/60 mb-10 border-b border-white/10 pb-10">for scaling fast.</div>
              
              <ul className="space-y-4 mb-10 text-sm text-white">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-white rounded-full"></div>unlimited users</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-white rounded-full"></div>advanced analytics</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-white rounded-full"></div>24/7 priority support</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-white rounded-full"></div>custom integrations</li>
              </ul>
              <button className="w-full py-4 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors">
                get started
              </button>
            </div>

            {/* Enterprise Plan */}
            <div className="anime-fade-up opacity-0 bg-neutral-950 border border-white/10 rounded-[32px] p-10 hover:border-white/20 transition-colors duration-500">
              <div className="text-white/50 text-sm mb-4 tracking-wide lowercase">enterprise</div>
              <div className="text-5xl font-medium mb-2">custom</div>
              <div className="text-sm text-white/50 mb-10 border-b border-white/10 pb-10">tailored for you.</div>
              
              <ul className="space-y-4 mb-10 text-sm text-white/80">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>dedicated hardware</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>custom contracts</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>on-premise deployment</li>
              </ul>
              <button className="w-full py-4 rounded-full border border-white/20 text-sm font-medium hover:bg-white hover:text-black transition-colors">
                contact sales
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Section 7 - Final CTA */}
      <section className="py-40 px-6 md:px-20 text-center relative overflow-hidden bg-black border-t border-white/5">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-white/5 blur-[150px] rounded-[100%] pointer-events-none"></div>
        
        <div className="anime-fade-up opacity-0 relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-6xl md:text-[100px] font-medium tracking-tight mb-8 leading-[0.9]">
            protect what <br/><span className="text-white/40">matters most</span>
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-lg mx-auto leading-relaxed">
            join the leading organizations that trust securify for their infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button className="bg-white text-black px-10 py-5 rounded-full text-sm font-medium hover:bg-neutral-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              get started
            </button>
            <button className="bg-transparent border border-white/20 text-white px-10 py-5 rounded-full text-sm font-medium hover:bg-white/10 transition-colors">
              book demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="anime-fade-up opacity-0 border-t border-white/10 py-12 px-6 md:px-20 bg-black relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 256 256" className="h-5 w-5" fill="#ffffff">
                <path d="M 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 128 L 64 128 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z M 128 64 L 128 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 Z M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 128 0 L 192 0 Z"/>
            </svg>
            <span className="text-white text-base font-normal tracking-tight">securify</span>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-6">
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">platform</a>
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">company</a>
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">legal</a>
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">contact</a>
          </div>

          <div className="text-white/30 text-sm">
            © {new Date().getFullYear()} securify
          </div>
        </div>
      </footer>
    </main>
  );
}
