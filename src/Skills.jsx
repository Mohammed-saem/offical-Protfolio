import { Monitor, Cpu, Server, ArrowLeft, Terminal, Check, X } from 'lucide-react';
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiGit,
  SiGithub,
  SiNodedotjs,
  SiExpress,
  SiMongodb
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { useState, useEffect, useRef } from 'react';

const HTMLIcon = () => <SiHtml5 size={20} color="#e34f26" aria-hidden="true" />;
const CSSIcon = () => <SiCss size={20} color="#2965f1" aria-hidden="true" />;
const JSIcon = () => <SiJavascript size={19} color="#f7df1e" aria-hidden="true" />;
const ReactIcon = () => <SiReact size={20} color="#61dafb" aria-hidden="true" />;
const GitIcon = () => <SiGit size={20} color="#f05032" aria-hidden="true" />;
const GithubIcon = () => <SiGithub size={20} color="#e5e7eb" aria-hidden="true" />;
const VSCodeIcon = () => <VscVscode size={20} color="#007acc" aria-hidden="true" />;
const NodeIcon = () => <SiNodedotjs size={20} color="#5fa04e" aria-hidden="true" />;
const ExpressIcon = () => <SiExpress size={20} color="#e5e7eb" aria-hidden="true" />;
const MongoIcon = () => <SiMongodb size={20} color="#47a248" aria-hidden="true" />;

const SKILLS_DATA = [
  {
    id: 'frontend',
    category: 'Frontend Development',
    icon: <Monitor size={22} />,
    desc: 'Engineering interactive, responsive, and pixel-perfect layouts using modern React patterns, state managers, and semantic styles.',
    illustrations: [<HTMLIcon key="html" />, <CSSIcon key="css" />, <JSIcon key="js" />, <ReactIcon key="react" />],
    skills: [
      { name: 'HTML', desc: 'Fluid grids, flexbox layouts, and browser-compliant schemas.', level: 95, icon: <HTMLIcon /> },
      { name: 'CSS', desc: 'Modern responsive layouts, animations, and styling systems.', level: 90, icon: <CSSIcon /> },
      { name: 'JavaScript (ES6+)', desc: 'Strict typing structures and functional programming paradigms.', level: 85, icon: <JSIcon /> },
      { name: 'React.js', desc: 'Advanced state orchestration and component optimization.', level: 85, icon: <ReactIcon /> }
    ],
    features: [
      'Declarative state UI rendering',
      'Webpack & Vite bundle optimization',
      'Clean responsive component architectures',
      'Accessible, browser-compliant DOM structures'
    ]
  },
  {
    id: 'tools',
    category: 'Tools & Ecosystem',
    icon: <Cpu size={22} />,
    desc: 'Orchestrating robust source control, package management, asset optimization, and development workflows.',
    illustrations: [<GitIcon key="git" />, <GithubIcon key="github" />, <VSCodeIcon key="vscode" />],
    skills: [
      { name: 'Git', desc: 'Conflict resolution, rebase sequences, and branch controls.', level: 90, icon: <GitIcon /> },
      { name: 'GitHub', desc: 'Remote repositories, pull requests, code reviews, and collaboration.', level: 85, icon: <GithubIcon /> },
      { name: 'VS Code', desc: 'Productive code editing, debugging, extensions, and workspace setup.', level: 90, icon: <VSCodeIcon /> }
    ],
    features: [
      'Trunk-based branch architectures',
      'Remote repository collaboration',
      'Fast client bundling build trees',
      'Lighthouse performance enhancements'
    ]
  },
  {
    id: 'backend',
    category: 'Backend & Services',
    icon: <Server size={22} />,
    desc: 'Developing scalable server scripts, clean RESTful schemas, GraphQL data layers, and database queries.',
    illustrations: [<NodeIcon key="node" />, <ExpressIcon key="express" />, <MongoIcon key="mongo" />],
    skills: [
      { name: 'Node.js', desc: 'Server-side runtime, asynchronous event-driven architecture, and APIs.', level: 80, icon: <NodeIcon /> },
      { name: 'Express.js', desc: 'Middleware layers, routing logic, and error handlers.', level: 80, icon: <ExpressIcon /> },
      { name: 'MongoDB', desc: 'Document schemas, connections, and basic aggregates.', level: 75, icon: <MongoIcon /> }
    ],
    features: [
      'Modular Express routing middleware',
      'Asynchronous query handling pipelines',
      'Schema validations and JSON validation rules',
      'GraphQL query tree requests'
    ]
  }
];

function DetailContent({ category, isClosing }) {
  const gradId = `dial-grad-${category.id}`;
  const waveId = `neon-wave-grad-${category.id}`;

  return (
    <div className="detail-visual-wrapper">
      <div className="detail-glass-left-card">
        <div className="detail-card-brand-metal-frame">{category.icon}</div>

        <h2 className="detail-card-heading-title">{category.category}</h2>

        <p className="detail-card-sub-description">{category.desc}</p>

        <div className="detail-card-divider-line"></div>

        <h4 className="detail-card-pillars-label">KEY DEVELOPMENT PILLARS</h4>

        <div className="detail-card-check-items">
          {category.features.map((feat, fIdx) => (
            <div key={fIdx} className="detail-card-check-item">
              <div className="detail-check-circle-bullet">
                <Check size={11} className="check-svg-node" />
              </div>
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="wave-connection-graphic">
        <svg className="connecting-sine-wave" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,40 Q30,10 60,40 T120,40"
            stroke={`url(#${waveId})`}
            strokeWidth="2"
            strokeDasharray="4 4"
            className="flowing-wave-path"
          />
          <defs>
            <linearGradient id={waveId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-primary, #61dafb)" />
              <stop offset="50%" stopColor="var(--color-secondary, #a259ff)" />
              <stop offset="100%" stopColor="var(--color-primary, #61dafb)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="detail-progress-right-grid">
        {category.skills.map((skill, sIdx) => {
          const radius = 42;
          const stroke = 5.5;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset = circumference - (circumference * skill.level) / 100;

          return (
            <div
              key={sIdx}
              className="circular-meter-box"
              style={{
                animationDelay: `${0.3 + sIdx * 0.08}s`,
                transitionDelay: isClosing ? `${(category.skills.length - 1 - sIdx) * 0.05}s` : '0s'
              }}
            >
              <div className="dial-circle-outer-ring">
                <svg className="dial-circle-svg" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    stroke="rgba(255, 255, 255, 0.06)"
                    strokeWidth={stroke}
                    fill="none"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    stroke={`url(#${gradId})`}
                    strokeWidth={stroke}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                    className="dial-active-fill-ring"
                  />
                  <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--color-primary, #61dafb)" />
                      <stop offset="100%" stopColor="var(--color-secondary, #a259ff)" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="dial-inner-brand-icon">{skill.icon}</div>
              </div>

              <h4 className="dial-skill-title">{skill.name}</h4>
              <p className="dial-skill-desc">{skill.desc}</p>
              <div className="dial-skill-percentage gradient-text">{skill.level}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [showCloseAnimation, setShowCloseAnimation] = useState(false);
  const [animationState, setAnimationState] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const reelRef = useRef(null);

  useEffect(() => {
    if (selectedCategoryId) {
      if (window.lenis) window.lenis.stop();
      document.body.style.overflow = 'hidden';
    } else {
      if (window.lenis) window.lenis.start();
      document.body.style.overflow = '';
    }
    return () => {
      if (window.lenis) window.lenis.start();
      document.body.style.overflow = '';
    };
  }, [selectedCategoryId]);

  useEffect(() => {
    if (selectedCategoryId && reelRef.current) {
      const index = SKILLS_DATA.findIndex((c) => c.id === selectedCategoryId);
      reelRef.current.scrollTop = index * reelRef.current.clientHeight;
      setActiveIndex(index);
    }
  }, [selectedCategoryId]);

  const handleCardClick = (catId) => {
    setSelectedCategoryId(catId);
  };

  const handleCloseDetail = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    setIsClosing(true);
    setShowCloseAnimation(true);
    setAnimationState('closing-in');

    setTimeout(() => {
      setSelectedCategoryId(null);
      setIsClosing(false);
      setAnimationState('opening-out');
    }, 380);

    setTimeout(() => {
      setShowCloseAnimation(false);
      setAnimationState('');
    }, 760);
  };

  const handleReelScroll = (e) => {
    const box = e.currentTarget;
    const index = Math.round(box.scrollTop / box.clientHeight);
    setActiveIndex(index);
  };

  const goToSlide = (index) => {
    const box = reelRef.current;
    if (box) {
      box.scrollTo({ top: index * box.clientHeight, behavior: 'smooth' });
    }
  };

  const selectedCategory = SKILLS_DATA.find((c) => c.id === selectedCategoryId);

  return (
    <section id="skills" style={{ position: 'relative' }}>
      <style>{`
        .detail-reel {
          position: absolute;
          top: 70px;
          left: 0;
          right: 0;
          bottom: 0;
          overflow-y: scroll;
          scroll-snap-type: y mandatory;
          scrollbar-width: none;
        }

        .detail-reel::-webkit-scrollbar {
          display: none;
        }

        .reel-slide {
          height: 100%;
          scroll-snap-align: start;
          scroll-snap-stop: always;
          display: flex;
          padding: 1rem;
          box-sizing: border-box;
          overflow-y: auto;
          scrollbar-width: none;
        }

        .reel-slide::-webkit-scrollbar {
          display: none;
        }

        .reel-slide > * {
          margin: auto;
        }

        .reel-dots {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 10px;
          z-index: 5;
        }

        .reel-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          border: none;
          padding: 0;
          background: rgba(255, 255, 255, 0.3);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .reel-dot.active {
          height: 22px;
          border-radius: 6px;
          background: var(--color-primary, #10b981);
        }

        .reel-hint {
          position: absolute;
          bottom: 10px;
          left: 0;
          right: 0;
          text-align: center;
          font-size: 0.8rem;
          opacity: 0.6;
          pointer-events: none;
          z-index: 5;
        }

        .premium-back-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          user-select: none;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }

        .premium-back-wrapper:hover {
          transform: translateX(-3px);
          opacity: 0.85;
        }

        .premium-back-circle-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
        }

        @keyframes dial-fade-in {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.92);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .circular-meter-box {
          opacity: 0;
          animation: dial-fade-in 0.65s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease, border-color var(--transition-normal), box-shadow var(--transition-normal), background var(--transition-normal);
        }

        .skill-detail-fullscreen-overlay.closing .circular-meter-box {
          opacity: 0 !important;
          transform: translateY(30px) scale(0.92) !important;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
          animation: none !important;
        }

        .tab-close-animation-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: 20000;
          pointer-events: all;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }

        .shutter-pane {
          position: absolute;
          top: 0;
          width: 50%;
          height: 100%;
          background: var(--color-bg-darkest, #070a13);
          transition: transform 0.35s cubic-bezier(0.25, 1, 0.5, 1);
          box-sizing: border-box;
        }

        .shutter-left {
          left: 0;
          border-right: 2px solid var(--color-primary, #10b981);
          transform: translateX(-100%);
        }

        .shutter-right {
          right: 0;
          border-left: 2px solid var(--color-secondary, #06b6d4);
          transform: translateX(100%);
        }

        .tab-close-animation-overlay.closing-in .shutter-left {
          transform: translateX(0);
        }

        .tab-close-animation-overlay.closing-in .shutter-right {
          transform: translateX(0);
        }

        .tab-close-animation-overlay.opening-out .shutter-left {
          transform: translateX(-100%);
        }

        .tab-close-animation-overlay.opening-out .shutter-right {
          transform: translateX(100%);
        }

        .tab-close-center-badge {
          position: relative;
          z-index: 20001;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: rgba(13, 20, 38, 0.85);
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 1.5rem 2.5rem;
          border-radius: 16px;
          box-shadow: 0 0 30px rgba(16, 185, 129, 0.2), inset 0 0 15px rgba(16, 185, 129, 0.1);
          backdrop-filter: blur(8px);
          opacity: 0;
          transform: scale(0.8);
          transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .tab-close-animation-overlay.closing-in .tab-close-center-badge {
          opacity: 1;
          transform: scale(1);
          transition-delay: 0.15s;
        }

        .tab-close-animation-overlay.opening-out .tab-close-center-badge {
          opacity: 0;
          transform: scale(0.8);
          transition: opacity 0.15s ease, transform 0.15s ease;
        }

        .tab-close-text {
          font-family: var(--font-heading), monospace;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 2px;
          color: var(--color-primary, #10b981);
          text-shadow: 0 0 8px rgba(16, 185, 129, 0.5);
        }

        .tab-close-icon {
          color: var(--color-secondary, #06b6d4);
          filter: drop-shadow(0 0 8px rgba(6, 182, 212, 0.5));
          animation: tab-icon-pulse 1s ease-in-out infinite alternate;
        }

        @keyframes tab-icon-pulse {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.1);
          }
        }

        .tab-close-scanline {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--color-primary), transparent);
          box-shadow: 0 0 8px var(--color-primary);
          animation: tab-scanline-sweep 1.2s linear infinite;
        }

        @keyframes tab-scanline-sweep {
          0% {
            top: 0%;
          }
          100% {
            top: 100%;
          }
        }
      `}</style>

      <div className="container">

        <div className="section-header reveal">
          <span className="section-subtitle">What I am good at</span>
          <h2 className="section-title">My Technical Expertise</h2>
        </div>

        <div className="skills-grid">
          {SKILLS_DATA.map((cat, idx) => (
            <div
              key={cat.id}
              className={`skills-category-card reveal reveal-delay-${idx + 1}`}
              onClick={() => handleCardClick(cat.id)}
            >
              <div className="card-header-area">
                <div className="card-icon-circle">{cat.icon}</div>
                <h3 className="card-title-text">{cat.category}</h3>
              </div>

              <p className="card-short-desc">{cat.desc}</p>

              <div className="floating-badge-container">
                {cat.illustrations.map((badge, bIdx) => (
                  <div
                    key={bIdx}
                    className="floating-badge"
                    style={{
                      animationDelay: `${bIdx * 0.4}s`,
                      animationName: bIdx % 2 === 0 ? 'float-badge' : 'float-badge-reverse'
                    }}
                  >
                    {badge}
                  </div>
                ))}
              </div>

              <div className="card-cta-link">
                Explore Details & Skills <span>&rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedCategory && (
        <div className={`skill-detail-fullscreen-overlay ${isClosing ? 'closing' : ''}`}>

          <div className="detail-header-nav-fixed">
            <div className="premium-back-wrapper" onClick={handleCloseDetail}>
              <div className="premium-back-circle-btn">
                <ArrowLeft size={16} />
              </div>
              <span className="premium-back-label">Return to Grid</span>
            </div>

            <div className="detail-header-logo">
              <Terminal size={14} />
            </div>
          </div>

          <div
            className="detail-reel"
            ref={reelRef}
            onScroll={handleReelScroll}
            data-lenis-prevent
          >
            {SKILLS_DATA.map((cat) => (
              <div key={cat.id} className="reel-slide">
                <DetailContent category={cat} isClosing={isClosing} />
              </div>
            ))}
          </div>

          <div className="reel-dots">
            {SKILLS_DATA.map((cat, i) => (
              <button
                key={cat.id}
                className={`reel-dot ${activeIndex === i ? 'active' : ''}`}
                onClick={() => goToSlide(i)}
              />
            ))}
          </div>

          <p className="reel-hint">Scroll up / down to see next skill</p>
        </div>
      )}

      {showCloseAnimation && (
        <div className={`tab-close-animation-overlay ${animationState}`}>
          <div className="shutter-pane shutter-left"></div>
          <div className="shutter-pane shutter-right"></div>
          <div className="tab-close-center-badge">
            <X className="tab-close-icon" size={24} />
            <div className="tab-close-text">TAB CLOSED</div>
            <div className="tab-close-scanline"></div>
          </div>
        </div>
      )}
    </section>
  );
}