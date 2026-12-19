import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';

const ROLES = [
  'Full Stack Web Developer',
  'MERN Stack Developer',
  'React Developer'
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero">
      <div className="container">
        <div className="hero-wrapper">
          <div className="hero-content reveal">
            <div className="hero-tagline">
              <span key={roleIndex} className="role-text-switch">
                {ROLES[roleIndex]}
              </span>{' '}
              · Rajasthan, India
            </div>

            <h1 className="hero-title reveal-delay-1">
              Hi, I'm <span className="gradient-text">Mohammed Saem</span>
            </h1>

            <p className="hero-desc reveal-delay-2">
              I build full-stack web applications with React on the frontend and Node.js, Express,
              and MongoDB on the backend, handling both user interfaces and database integration.
            </p>

            <div className="hero-actions reveal-delay-3">
              <Link
                to="/#projects"
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new CustomEvent('trigger-transition', { detail: '/#projects' }));
                }}
                className="glow-btn glow-btn-primary"
              >
                View My Projects
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new CustomEvent('trigger-transition', { detail: '/#contact' }));
                }}
                className="glow-btn glow-btn-secondary"
              >
                Let's Talk
                <MessageSquare size={16} />
              </Link>
            </div>
          </div>

          <div className="hero-image-area reveal reveal-delay-2">
            <div className="profile-frame">
              <img
                src="/saemprotfolio_image.jpg"
                alt="Mohammed Saem"
                width="1086"
                height="1448"
                loading="eager"
                decoding="async"
                className="profile-photo"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
