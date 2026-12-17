import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const PROJECTS_DATA = [
  {
    title: 'Auth E-Commerce',
    subtitle: 'Secure Shopping Platform',
    desc: 'A modern e-commerce website featuring user registration, login authentication, secure session handling, product catalogs, shopping cart management, and interactive checkout. Built with HTML, CSS, JS, and React.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Authentication'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop',
    demoUrl: 'https://auth-commerce-demo.vercel.app/'
  },
  {
    title: 'Car Services',
    subtitle: 'Automotive Booking & Care Platform',
    desc: 'A responsive website designed for automotive maintenance and car servicing. Features interactive booking scheduling, service details, pricing comparisons, and a customer dashboard.',
    tags: ['React', 'CSS', 'JavaScript', 'Responsive Design'],
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop',
    demoUrl: 'https://cars-services-olive.vercel.app/'
  },
  {
    title: 'FIND WORKER',
    subtitle: 'Find the Best Workers for your personal work',
    desc: 'A full-stack web platform built to connect users with skilled workers for personal and everyday services.',
    tags: ['React', 'CSS', 'JavaScript', 'API Integration', 'MongoDB', 'Node.js'],
    image: '/FINDWORKER.jpg',
    demoUrl: 'https://find-worker-six.vercel.app/'
  }
];

export default function Project() {
  return (
    <section id="projects">
      <div className="container">

        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-subtitle">Showcase of Work</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {PROJECTS_DATA.map((proj, idx) => (
            <a
              key={idx}
              href={proj.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`project-card reveal reveal-delay-${idx + 1}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              {/* Image & Overlay */}
              <div className="project-img-wrapper">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="project-img"
                  onError={(e) => {
                    e.target.onerror = null; // Infinite loop rokne ke liye
                    e.target.src = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop";
                  }}
                />
                <div className="project-overlay">
                  <div className="project-link-icon" title="Launch Live Demo">
                    <ExternalLink size={20} />
                  </div>
                </div>
              </div>

              {/* Info Area */}
              <div className="project-info">
                {/* Tech Tags */}
                <div className="project-tags">
                  {proj.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="project-tag">{tag}</span>
                  ))}
                </div>

                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.desc}</p>

                {/* Footer Buttons */}
                <div className="project-footer">
                  <span className="project-action-link" style={{ color: 'var(--color-text-muted)' }}>
                    {proj.subtitle}
                  </span>

                  <span className="project-action-link">
                    Live Demo
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>

            </a>
          ))}
        </div>

      </div>
    </section>
  );
}