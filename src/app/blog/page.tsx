"use client";
import Image from "next/image";
import React from "react";
import { Star, BookOpen, Briefcase } from "lucide-react";

export default function BlogPage() {
  return (
    <main className="bg-main text-text min-h-screen" tabIndex={-1} id="main-content">
      {/* Hero Section */}
      <header className="relative bg-main py-20 lg:py-32 min-h-[60vh] flex flex-col justify-center overflow-hidden" role="banner">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-surface text-gold border border-gold px-4 py-2 rounded-full text-sm font-medium mb-6 shadow">
              <Star className="w-5 h-5" />
              <span>Blog Sabedoria Cristã</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gold mb-6 font-serif drop-shadow-[0_2px_8px_rgba(227,199,112,0.18)]">
              Todos os Artigos & Estudos
            </h1>
            <p className="text-lg text-text-subtle mb-8 max-w-2xl mx-auto leading-relaxed">
              Navegue por todos os conteúdos do blog, filtre por categoria e aprofunde-se em temas de vida e negócios à luz da Bíblia.
            </p>
          </div>
        </div>
        {/* Ilustração hero */}
        <Image
          src="/undraw_bibliophile_sbt0.svg"
          alt="Pessoa lendo livros, sabedoria"
          width={340}
          height={220}
          className="absolute right-0 bottom-0 w-[220px] md:w-[340px] max-w-[50vw] h-auto opacity-90 pointer-events-none select-none z-0"
          aria-hidden="true"
          priority
          unoptimized
        />
        {/* Blobs decorativos */}
        <div className="absolute top-10 left-0 z-0 opacity-60 pointer-events-none select-none">
          <svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[120px] md:w-[180px] h-auto">
            <ellipse cx="60" cy="60" rx="60" ry="40" fill="url(#blogTopLeft)" fillOpacity="0.5" />
            <defs>
              <radialGradient id="blogTopLeft" cx="0" cy="0" r="1" gradientTransform="translate(60 60) scale(60 40)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E3C770" />
                <stop offset="1" stopColor="#1A1A2E" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute top-20 left-10 text-accent opacity-20">
          <BookOpen className="w-16 h-16" />
        </div>
        <div className="absolute bottom-20 right-10 text-accent opacity-20">
          <Briefcase className="w-12 h-12" />
        </div>
      </header>

      {/* Chamada para categorias */}
      <section className="py-16 bg-gradient-to-b from-surface to-main/90" aria-labelledby="categorias-titulo">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="categorias-titulo" className="text-2xl font-bold text-gold mb-4">Filtre por Categoria</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="/vida" className="bg-surface px-6 py-3 rounded-xl border border-accent/20 text-accent font-semibold hover:bg-accent hover:text-main transition-colors shadow focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2" aria-label="Filtrar por Vida Cristã">
              Vida Cristã
            </a>
            <a href="/negocios" className="bg-surface px-6 py-3 rounded-xl border border-gold/20 text-gold font-semibold hover:bg-gold hover:text-main transition-colors shadow focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2" aria-label="Filtrar por Negócios Cristãos">
              Negócios
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
