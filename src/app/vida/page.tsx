"use client";
import Image from "next/image";
import React from "react";
import { BookOpen, Star, Users } from "lucide-react";

export default function VidaPage() {
  return (
    <main className="bg-main text-text min-h-screen" tabIndex={-1} id="main-content">
      {/* Hero Section */}
      <header className="relative bg-main py-20 lg:py-32 min-h-[70vh] flex flex-col justify-center overflow-hidden" role="banner">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-surface text-accent border border-accent px-4 py-2 rounded-full text-sm font-medium mb-6 shadow">
              <BookOpen className="w-5 h-5" />
              <span>Sabedoria para Vida</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gold mb-6 font-serif drop-shadow-[0_2px_8px_rgba(227,199,112,0.18)]">
              Princípios Bíblicos para uma Vida Plena
            </h1>
            <p className="text-lg text-text-subtle mb-8 max-w-2xl mx-auto leading-relaxed">
              Conteúdos para fortalecer sua fé, família, relacionamentos e crescimento pessoal. Inspire-se com devocionais, estudos e dicas práticas para viver o melhor de Deus!
            </p>
          </div>
        </div>
        {/* Ilustração hero */}
        <Image
          src="/Family-amico.svg"
          alt="Família cristã feliz"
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
            <ellipse cx="60" cy="60" rx="60" ry="40" fill="url(#vidaTopLeft)" fillOpacity="0.5" />
            <defs>
              <radialGradient id="vidaTopLeft" cx="0" cy="0" r="1" gradientTransform="translate(60 60) scale(60 40)" gradientUnits="userSpaceOnUse">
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
          <Star className="w-12 h-12" />
        </div>
      </header>

      {/* Cards de categorias */}
      <section className="py-16 bg-gradient-to-b from-surface to-main/90" aria-labelledby="categorias-titulo">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="categorias-titulo" className="sr-only">Categorias de Conteúdo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface p-8 rounded-2xl shadow-lg border border-accent/20 flex flex-col items-center focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2" tabIndex={0} aria-label="Família, fé e crescimento pessoal: Dicas e devocionais para viver o melhor de Deus.">
              <Users className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-2xl font-bold text-gold mb-2">Relacionamentos & Família</h3>
              <p className="text-text-subtle mb-2 text-center">Dicas bíblicas para fortalecer lares, casamentos e amizades.</p>
            </div>
            <div className="bg-surface p-8 rounded-2xl shadow-lg border border-accent/20 flex flex-col items-center">
              <Star className="w-10 h-10 text-gold mb-4" />
              <h3 className="text-2xl font-bold text-gold mb-2">Crescimento Espiritual</h3>
              <p className="text-text-subtle mb-2 text-center">Devocionais, estudos e recursos para sua caminhada com Deus.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
