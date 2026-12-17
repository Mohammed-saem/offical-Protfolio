import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero">
      <div className="container">
        <div className="hero-wrapper">
          <div className="hero-content reveal">
            <div className="hero-tagline">
              Full Stack Web Developer · Rajasthan, India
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
