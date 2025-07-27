

"use client"
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Briefcase, Menu, X, Sun, Moon } from 'lucide-react';


export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<string | null>(null);
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(0);


  // Detecta tema inicial
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const t = localStorage.getItem('theme');
      setTheme(t === 'light' ? 'light' : 'dark');
    }
  }, []);

  // Esconde header ao rolar para baixo, mostra ao rolar para cima
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          if (currentScrollY > lastScrollY.current && currentScrollY > 64) {
            setShowHeader(false); // rolando para baixo
          } else {
            setShowHeader(true); // rolando para cima
          }
          lastScrollY.current = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Alterna tema
  const toggleTheme = () => {
    const html = document.documentElement;
    if (theme === 'light') {
      html.classList.remove('light');
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setTheme('dark');
    } else {
      html.classList.remove('dark');
      html.classList.add('light');
      localStorage.setItem('theme', 'light');
      setTheme('light');
    }
  };

  return (
    <header
      className={`w-full bg-surface text-text border-b border-accent/40 shadow-sm sticky top-0 z-50 transition-all duration-300 ${showHeader ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}
      style={{ willChange: 'transform, opacity' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-main" />
            </div>
            <span className="text-xl font-bold text-gold">Sabedoria Cristã</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-text hover:text-accent transition-colors">
              Início
            </Link>
            <Link href="/vida" className="flex items-center space-x-1 text-text hover:text-accent transition-colors">
              <BookOpen className="w-4 h-4 text-gold" />
              <span>Sabedoria para Vida</span>
            </Link>
            <Link href="/negocios" className="flex items-center space-x-1 text-text hover:text-accent transition-colors">
              <Briefcase className="w-4 h-4 text-gold" />
              <span>Sabedoria para Negócios</span>
            </Link>
            <Link href="/sobre" className="text-text hover:text-accent transition-colors">
              Sobre
            </Link>
          </nav>

          {/* Theme toggle button */}
          <button
            onClick={toggleTheme}
            className="ml-4 p-2 rounded-md text-gold hover:text-accent hover:bg-main transition-colors"
            aria-label="Alternar tema"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-text hover:text-accent hover:bg-main"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border bg-surface">
            <nav className="flex flex-col space-y-3">
              <Link href="/" className="text-text hover:text-accent transition-colors py-2">
                Início
              </Link>
              <Link href="/vida" className="flex items-center space-x-2 text-text hover:text-accent transition-colors py-2">
                <BookOpen className="w-4 h-4 text-gold" />
                <span>Sabedoria para Vida</span>
              </Link>
              <Link href="/negocios" className="flex items-center space-x-2 text-text hover:text-accent transition-colors py-2">
                <Briefcase className="w-4 h-4 text-gold" />
                <span>Sabedoria para Negócios</span>
              </Link>
              <Link href="/sobre" className="text-text hover:text-accent transition-colors py-2">
                Sobre
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
