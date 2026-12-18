import React, { useState, useRef, useEffect } from 'react';
import { Mail, MapPin, Send, Loader2 } from 'lucide-react';
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';


const API_URL = import.meta.env.DEV
  ? 'http://localhost:5000/api/contact'
  : 'https://offical-protfolio.onrender.com/api/contact';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  subject: 'Project Inquiry',
  customSubject: '',
  message: ''
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const statusTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const scheduleStatusClear = () => {
    if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    statusTimerRef.current = setTimeout(() => {
      setStatus({ type: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    if (formData.subject === 'Other' && !formData.customSubject) {
      setStatus({ type: 'error', message: 'Please enter a custom subject.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    const finalSubject = formData.subject === 'Other' ? formData.customSubject : formData.subject;

    const controller = new AbortController();

    const timer = setTimeout(() => controller.abort(), 60000);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: finalSubject,
          message: formData.message
        }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.'
        });
        setFormData(INITIAL_FORM);
        scheduleStatusClear();
      } else {
        setStatus({
          type: 'error',
          message: data.message || data.error || 'Failed to send message.'
        });
        scheduleStatusClear();
      }
    } catch (error) {
      console.error('API Error:', error);
      setStatus({
        type: 'error',
        message: error.name === 'AbortError'
          ? 'Server is taking too long to respond. Please try again.'
          : 'Something went wrong. Please try again later.'
      });
      scheduleStatusClear();
    } finally {
      clearTimeout(timer);
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact">
      <div className="container">

        <div className="section-header reveal">
          <span className="section-subtitle">Let's Connect</span>
          <h2 className="section-title">Get In Touch</h2>
        </div>

        <div className="contact-wrapper">

          <div className="contact-details reveal">
            <h3 className="contact-lead">Let's collaborate on your next digital product.</h3>
            <p className="contact-text">
              I am open to contract opportunities, freelance gigs, or full-time roles. If you have an idea you want to bring to life, or just want to chat about code, feel free to reach out!
            </p>

            <div className="contact-methods">
              <a href="mailto:saembehlim@gmail.com" className="contact-method">
                <div className="method-icon">
                  <Mail size={20} />
                </div>
                <div className="method-info">
                  <h4>Email</h4>
                  <p>
                    <span className="contact-link">
                      saembehlim@gmail.com
                    </span>
                  </p>
                </div>
              </a>


              <div className="contact-method">
                <div className="method-icon">
                  <MapPin size={20} />
                </div>
                <div className="method-info">
                  <h4>Location</h4>
                  <p>Rajasthan, India</p>
                </div>
              </div>
            </div>

            <div className="socials-list">
              <a
                href="https://github.com/Mohammed-saem"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="GitHub"
              >
                <FaGithub size={20} aria-hidden="true" />
              </a>
              {/* TODO: Replace with your personal LinkedIn profile URL */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="LinkedIn"
              >
                <FaLinkedin size={20} aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="X (Twitter)"
              >
                <FaXTwitter size={19} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="reveal reveal-delay-2">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Jane Doe"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="jane@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-input"
                    required
                  >
                    <option value="Project Inquiry">Project Inquiry</option>
                    <option value="Freelance Work">Freelance Work</option>
                    <option value="Job Opportunity">Job Opportunity</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {formData.subject === 'Other' && (
                <div className="form-group">
                  <label htmlFor="customSubject">Custom Subject *</label>
                  <input
                    type="text"
                    id="customSubject"
                    name="customSubject"
                    value={formData.customSubject}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter your subject..."
                    required
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Tell me about your project details..."
                  required
                ></textarea>
              </div>

              {status?.message && (
                <div className={`form-status-msg ${status.type}`}>
                  {status.message}
                </div>
              )}



              <button
                type="submit"
                className="glow-btn glow-btn-primary submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 size={18} className="spinner" />
                ) : (
                  <>
                    Send Message
                    <Send size={16} style={{ marginLeft: '6px' }} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

        <div className="footer-bar reveal">
          <div className="footer-logo">
            <span>Mohammed Saem</span>
          </div>
          <div>
            &copy; {new Date().getFullYear()} Mohammed Saem. All rights reserved. Made with React &amp; CSS.
          </div>
        </div>

      </div>
    </section>
  );
}








