"use client";
import Image from "next/image";
import React from "react";
import { Mail, Star } from "lucide-react";

export default function ContatoPage() {
  return (
    <main className="bg-main text-text min-h-screen" tabIndex={-1} id="main-content">
      {/* Hero Section */}
      <header className="relative bg-main py-20 lg:py-32 min-h-[60vh] flex flex-col justify-center overflow-hidden" role="banner">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-surface text-accent border border-accent px-4 py-2 rounded-full text-sm font-medium mb-6 shadow">
              <Mail className="w-5 h-5" />
              <span>Contato</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gold mb-6 font-serif drop-shadow-[0_2px_8px_rgba(227,199,112,0.18)]">
              Fale Conosco
            </h1>
            <p className="text-lg text-text-subtle mb-8 max-w-2xl mx-auto leading-relaxed">
              Dúvidas, sugestões ou parcerias? Em breve, um formulário estará disponível. Enquanto isso, envie um e-mail para <a href="mailto:contato@blogsabedoria.com" className="underline text-accent hover:text-gold focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2" aria-label="Enviar e-mail para contato@blogsabedoria.com">contato@blogsabedoria.com</a>.
            </p>
          </div>
        </div>
        {/* Ilustração hero */}
        <Image
          src="/Newsletter-amico.svg"
          alt="Contato, mensagem cristã"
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
            <ellipse cx="60" cy="60" rx="60" ry="40" fill="url(#contatoTopLeft)" fillOpacity="0.5" />
            <defs>
              <radialGradient id="contatoTopLeft" cx="0" cy="0" r="1" gradientTransform="translate(60 60) scale(60 40)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E3C770" />
                <stop offset="1" stopColor="#1A1A2E" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute bottom-20 right-10 text-accent opacity-20">
          <Star className="w-12 h-12" />
        </div>
      </header>
    </main>
  );
}
