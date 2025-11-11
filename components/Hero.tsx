'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>SARVESH R</h1>
        <p className="tagline">Computer Science Engineering Student | Machine Learning Enthusiast | Full-Stack Developer</p>
        <p className="intro">Passionate about building intelligent systems and scalable applications. Combining cutting-edge ML research with full-stack development to create impactful solutions.</p>
        <div className="cta-buttons">
          <Link href="#projects" className="btn btn-primary">View Projects</Link>
          <Link href="#contact" className="btn btn-outline">Contact Me</Link>
        </div>
        <div className="social-links">
          <a href="https://linkedin.com/in/sarveshrk/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="https://github.com/Shaesh-Kuiper" target="_blank" rel="noopener noreferrer" title="GitHub">
            <i className="fab fa-github"></i>
          </a>
          <a href="mailto:shvoyager2k4@gmail.com" title="Email">
            <i className="fas fa-envelope"></i>
          </a>
          <a href="tel:+919080387139" title="Phone">
            <i className="fas fa-phone"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
