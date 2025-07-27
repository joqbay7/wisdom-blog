"use client";
import Image from "next/image";
import React from "react";
import { Briefcase, TrendingUp, Star } from "lucide-react";

export default function NegociosPage() {
  return (
    <main className="bg-main text-text min-h-screen" tabIndex={-1} id="main-content">
      {/* Hero Section */}
      <header className="relative bg-main py-20 lg:py-32 min-h-[70vh] flex flex-col justify-center overflow-hidden" role="banner">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-surface text-gold border border-gold px-4 py-2 rounded-full text-sm font-medium mb-6 shadow">
              <Briefcase className="w-5 h-5" />
              <span>Sabedoria para Negócios</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gold mb-6 font-serif drop-shadow-[0_2px_8px_rgba(227,199,112,0.18)]">
              Ética, Liderança e Propósito nos Negócios
            </h1>
            <p className="text-lg text-text-subtle mb-8 max-w-2xl mx-auto leading-relaxed">
              Conteúdos para empreendedores, líderes e profissionais que desejam prosperar com valores cristãos. Inspire-se com estudos, dicas e exemplos de sucesso!
            </p>
          </div>
        </div>
        {/* Ilustração hero */}
        <Image
          src="/undraw_business-decisions_3x2a.svg"
          alt="Decisões de negócios, ilustração"
          width={340}
          height={260}
          className="absolute right-0 bottom-0 w-[260px] md:w-[340px] max-w-[50vw] h-auto opacity-90 pointer-events-none select-none z-0"
          aria-hidden="true"
          priority
          unoptimized
        />
        {/* Blobs decorativos */}
        <div className="absolute top-10 left-0 z-0 opacity-60 pointer-events-none select-none">
          <svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[120px] md:w-[180px] h-auto">
            <ellipse cx="60" cy="60" rx="60" ry="40" fill="url(#negTopLeft)" fillOpacity="0.5" />
            <defs>
              <radialGradient id="negTopLeft" cx="0" cy="0" r="1" gradientTransform="translate(60 60) scale(60 40)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00FFD0" />
                <stop offset="1" stopColor="#1A1A2E" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute top-20 left-10 text-accent opacity-20">
          <TrendingUp className="w-16 h-16" />
        </div>
        <div className="absolute bottom-20 right-10 text-accent opacity-20">
          <Star className="w-12 h-12" />
        </div>
      </header>

      {/* Cards de categorias */}
      <section className="py-16 bg-gradient-to-b from-surface to-main/90" aria-labelledby="categorias-titulo">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="categorias-titulo" className="sr-only">Categorias de Conteúdo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface p-8 rounded-2xl shadow-lg border border-accent/20 flex flex-col items-center focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2" tabIndex={0} aria-label="Liderança e Empreendedorismo: Dicas e exemplos para liderar com propósito e ética cristã.">
              <TrendingUp className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-2xl font-bold text-gold mb-2">Liderança & Empreendedorismo</h3>
              <p className="text-text-subtle mb-2 text-center">Dicas e exemplos para liderar com propósito e ética cristã.</p>
            </div>
            <div className="bg-surface p-8 rounded-2xl shadow-lg border border-accent/20 flex flex-col items-center focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2" tabIndex={0} aria-label="Finanças e Sucesso: Princípios bíblicos para prosperidade, gestão e impacto social.">
              <Star className="w-10 h-10 text-gold mb-4" />
              <h3 className="text-2xl font-bold text-gold mb-2">Finanças & Sucesso</h3>
              <p className="text-text-subtle mb-2 text-center">Princípios bíblicos para prosperidade, gestão e impacto social.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
