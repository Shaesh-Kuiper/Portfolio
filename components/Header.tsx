'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [headerPadding, setHeaderPadding] = useState('1rem 5%');

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 100) {
        setHeaderPadding('0.7rem 5%');
      } else {
        setHeaderPadding('1rem 5%');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header style={{ padding: headerPadding }}>
      <nav>
        <Link href="#home" className="logo">
          SARVESH R
        </Link>
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="navLinks">
          <li><Link href="#home" onClick={closeMenu}>Home</Link></li>
          <li><Link href="#about" onClick={closeMenu}>About</Link></li>
          <li><Link href="#skills" onClick={closeMenu}>Skills</Link></li>
          <li><Link href="#experience" onClick={closeMenu}>Experience</Link></li>
          <li><Link href="#projects" onClick={closeMenu}>Projects</Link></li>
          <li><Link href="#achievements" onClick={closeMenu}>Achievements</Link></li>
          <li><Link href="#activities" onClick={closeMenu}>Activities</Link></li>
          <li><Link href="#certifications" onClick={closeMenu}>Certifications</Link></li>
          <li><Link href="#contact" onClick={closeMenu}>Contact</Link></li>
        </ul>
        <div className="hamburger" id="hamburger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
    </header>
  );
}
