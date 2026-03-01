import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import BharatSphere3D from '@/components/3D/BharatSphere3D';
import SmartCity3D from '@/components/3D/SmartCity3D';
import ParticleSystemCanvas from '@/components/3D/ParticleSystem';
import { Brain, Zap, TrendingUp, Sparkles, MapPin, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const VikasSetu2026Hero = () => {
  const scrollContainerRef = useRef();
  const sphereContainerRef = useRef();
  const impactSliderRef = useRef();
  const [impactLevel, setImpactLevel] = useState(0.5);
  const [activeState, setActiveState] = useState('maharashtra');
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Policy data
  const policies = {
    maharashtra: {
      name: 'Maharashtra',
      policies: [
        {
          id: 1,
          name: 'AgriTech Subsidy 2026',
          description: 'Modern farming equipment at 50% subsidy',
          impact: { current: 2500, projected: 8500, metric: 'Farmers Enrolled' },
        },
        {
          id: 2,
          name: 'Green Energy Credit',
          description: 'Interest-free loans for solar installations',
          impact: { current: 15000, projected: 45000, metric: 'MW Capacity Added' },
        },
      ],
    },
    karnataka: {
      name: 'Karnataka',
      policies: [
        {
          id: 3,
          name: 'Digital Payment Initiative',
          description: 'Free UPI setup for micro-businesses',
          impact: { current: 45000, projected: 150000, metric: 'Business Registrations' },
        },
      ],
    },
    tamilnadu: {
      name: 'Tamil Nadu',
      policies: [
        {
          id: 4,
          name: 'Education Skills Grant',
          description: 'Free vocational training for youth',
          impact: { current: 8000, projected: 50000, metric: 'Students Trained' },
        },
      ],
    },
  };

  const mockAiResponses = {
    'farmer maharashtra': `✨ As a farmer in Maharashtra, you qualify for AgriTech Subsidy 2026! Equipment at 50% off. Max subsidy: ₹2,50,000. Apply via State Agriculture Portal. Processing: 15-20 days.`,
    'student education': `🎓 Education loans up to ₹20L for higher studies. 4% interest during course. No collateral for <₹7.5L. Apply at nearest bank.`,
    'senior pension': `👴 PM Pension: ₹3,000-₹5,000/month at 60+. Apply online or visit bank. Disbursed 1st of every month.`,
    default: `🤖 I'm your Citizen Agent. Ask me about subsidies, loans, eligibility, or any policy. Instant translations of complex bureaucracy.`,
  };

  // Cinematic scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero section fade-in
      gsap.fromTo(
        '.hero-text',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', stagger: 0.2 }
      );

      // 3D Sphere entrance
      gsap.fromTo(
        sphereContainerRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: 'elastic.out(1, 0.5)',
          delay: 0.3,
        }
      );

      // Scroll-triggered animations
      ScrollTrigger.create({
        onUpdate: (self) => {
          setScrollProgress(self.getVelocity() / 300);
        },
      });

      // Impact slider section animation
      gsap.fromTo(
        '.impact-section',
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          scrollTrigger: {
            trigger: '.impact-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // City reveal on scroll
      gsap.fromTo(
        '.city-container',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          scrollTrigger: {
            trigger: '.city-container',
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stats counter animation
      gsap.fromTo(
        '.stat-value',
        { textContent: '0' },
        {
          textContent: (i) => {
            const values = ['2847', '28', '340000000', '24/7'];
            return values[i] || '0';
          },
          duration: 2,
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 80%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const calculateImpact = (policy) => {
    const baseImpact = policy.impact.current;
    const maxImpact = policy.impact.projected;
    return Math.round(baseImpact + (maxImpact - baseImpact) * impactLevel);
  };

  const handleAiQuery = (query) => {
    if (!query.trim()) return;
    let response = mockAiResponses.default;
    const queryLower = query.toLowerCase();
    Object.keys(mockAiResponses).forEach((key) => {
      if (key.split(' ').some(word => queryLower.includes(word))) {
        response = mockAiResponses[key];
      }
    });
    setAiResponse({ query, response, timestamp: new Date().toLocaleTimeString() });
    setAiQuery('');
  };

  const currentStateData = policies[activeState];

  return (
    <div
      ref={scrollContainerRef}
      className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white overflow-x-hidden"
    >
      {/* ===== HERO SECTION ===== */}
      <section className="relative h-screen flex items-center justify-between px-6 md:px-16">
        {/* Left Content */}
        <div className="z-10 max-w-2xl">
          <h1 className="hero-text text-6xl md:text-7xl font-black mb-6">
            <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-amber-400 bg-clip-text text-transparent">
              Vikas Setu
            </span>
            <br />
            <span className="text-4xl md:text-5xl font-light text-slate-300">2026</span>
          </h1>

          <p className="hero-text text-xl text-slate-300 mb-8 leading-relaxed">
            Atmospheric Governance Hub. <span className="text-amber-300 font-semibold">Real-time policies.</span> Zero bureaucracy. India's digital transformation at your fingertips.
          </p>

          <button className="hero-text px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 font-bold rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all">
            Explore Policies →
          </button>
        </div>

        {/* Right: 3D Sphere */}
        <div
          ref={sphereContainerRef}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-screen max-h-screen"
          style={{ perspective: '1200px' }}
        >
          <BharatSphere3D policyData={policies} activeState={activeState} />
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="relative px-6 md:px-16 py-24 border-t border-amber-500/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-16">By The Numbers</h2>

          <div className="stats-grid grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { label: 'Active Policies', icon: '📋' },
              { label: 'States Covered', icon: '🗺️' },
              { label: 'Citizens Impacted', icon: '👥' },
              { label: 'Real-time Updates', icon: '⚡' },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-amber-500/20 backdrop-blur-sm"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="stat-value text-3xl font-black text-amber-300 mb-2">0</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AI AGENT SECTION ===== */}
      <section className="relative px-6 md:px-16 py-24 border-t border-amber-500/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 flex items-center gap-3">
            <Brain className="w-10 h-10 text-amber-400" />
            Citizen Agent 2.0
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* AI Input */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all"></div>
              <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-2xl p-8 border border-amber-500/30 backdrop-blur-lg">
                <label className="block text-sm font-bold text-amber-300 mb-4">Ask Anything About Policies</label>

                <div className="flex gap-3 mb-6">
                  <input
                    type="text"
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAiQuery(aiQuery)}
                    placeholder="E.g., 'I'm a farmer in Maharashtra, what subsidies...'"
                    className="flex-1 bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 transition-all"
                  />
                  <button
                    onClick={() => handleAiQuery(aiQuery)}
                    className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 font-bold rounded-lg hover:shadow-lg transition-all"
                  >
                    Ask
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {['Farmer Maharashtra', 'Student Education', 'Senior Pension', 'Entrepreneur'].map((q) => (
                    <button
                      key={q}
                      onClick={() => handleAiQuery(q)}
                      className="px-4 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-600 border border-slate-600 text-sm text-slate-300 transition-all"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                {aiResponse && (
                  <div className="mt-6 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                    <p className="text-amber-200 font-medium mb-2">{aiResponse.query}</p>
                    <p className="text-slate-200 text-sm">{aiResponse.response}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Particle System */}
            <div className="relative h-96 rounded-2xl overflow-hidden border border-amber-500/20 bg-slate-900/50">
              <ParticleSystemCanvas impactLevel={impactLevel} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== IMPACT SLIDER SECTION ===== */}
      <section className="impact-section relative px-6 md:px-16 py-32 border-t border-amber-500/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
            <TrendingUp className="w-10 h-10 text-amber-400" />
            Real-Time Policy Impact Simulator
          </h2>

          {/* State Selector */}
          <div className="flex gap-3 mb-16 flex-wrap">
            {Object.entries(policies).map(([key, data]) => (
              <button
                key={key}
                onClick={() => setActiveState(key)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeState === key
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 shadow-lg'
                    : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:border-amber-400'
                }`}
              >
                {data.name}
              </button>
            ))}
          </div>

          {/* Policies */}
          {currentStateData.policies.map((policy) => (
            <div key={policy.id} className="mb-12 p-8 rounded-2xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-amber-500/30 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-amber-300 mb-2">{policy.name}</h3>
              <p className="text-slate-300 mb-6">{policy.description}</p>

              {/* Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-6 rounded-lg bg-slate-700/30 border border-slate-600/50">
                <div>
                  <p className="text-xs text-slate-400 mb-2">BASELINE</p>
                  <p className="text-2xl font-bold">{policy.impact.current.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-2">CURRENT IMPACT</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-black text-amber-400">{calculateImpact(policy).toLocaleString()}</p>
                    <span className="text-sm text-emerald-400">+{Math.round((calculateImpact(policy) / policy.impact.current - 1) * 100)}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-2">PROJECTION @100%</p>
                  <p className="text-2xl font-bold">{policy.impact.projected.toLocaleString()}</p>
                </div>
              </div>

              {/* Impact Slider */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-bold text-amber-300 uppercase">Implementation Level</label>
                  <span className="text-lg font-bold text-amber-300">{Math.round(impactLevel * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={impactLevel}
                  onChange={(e) => setImpactLevel(parseFloat(e.target.value))}
                  className="w-full h-3 rounded-full bg-slate-700 cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #fbbf24 0%, #f97316 ${impactLevel * 100}%, #334155 ${impactLevel * 100}%, #334155 100%)`
                  }}
                />
                <div className="flex justify-between mt-3 text-xs text-slate-400">
                  <span>Pilot</span>
                  <span>Early Adoption</span>
                  <span>Scale-up</span>
                  <span>Nationwide</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 3D CITY SECTION ===== */}
      <section className="city-container relative px-6 md:px-16 py-32 border-t border-amber-500/10">
        <div className="max-w-6xl mx-auto mb-12">
          <h2 className="text-4xl font-bold mb-4">Smart City Transformation</h2>
          <p className="text-slate-300">Watch how policies transform communities in real-time</p>
        </div>

        <div className="relative h-96 md:h-screen rounded-2xl overflow-hidden border border-amber-500/20 bg-slate-900/50 shadow-2xl">
          <SmartCity3D impactLevel={impactLevel} />
        </div>
      </section>

      {/* ===== FOOTER CTA ===== */}
      <section className="relative px-6 md:px-16 py-24 text-center border-t border-amber-500/10">
        <div className="max-w-4xl mx-auto p-12 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30">
          <h2 className="text-4xl font-bold mb-6">
            Atmospheric Governance <span className="text-amber-300">Begins Here</span>
          </h2>
          <p className="text-slate-300 mb-8 text-lg">No more bureaucracy. Crystal-clear impact. Powered by AI. Visualized in real-time.</p>
          <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 font-bold rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all">
            Start Exploring 2,847 Policies →
          </button>
        </div>
      </section>
    </div>
  );
};

export default VikasSetu2026Hero;
