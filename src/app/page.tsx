"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import BlogCard from "@/components/BlogCard";
import { BookOpen, Briefcase, Star, Users, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";

// Carrossel horizontal customizado para últimas publicações
// Carrossel horizontal customizado para últimas publicações

type Post = {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: "negocios" | "vida";
  image?: string;
  featured?: boolean;
};

interface CarouselProps {
  posts: Post[];
}

function Carousel({ posts }: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Navegação por seta
  const scrollBy = (offset: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  // Drag com mouse
  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };
  const onMouseLeave = () => setIsDragging(false);
  const onMouseUp = () => setIsDragging(false);
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  // Touch para mobile
  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.touches[0].pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };
  const onTouchEnd = () => setIsDragging(false);
  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollRef.current) return;
    const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="relative">
      {/* Setas laterais */}
      <button
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-surface/80 hover:bg-surface/90 text-accent rounded-full p-2 shadow-lg hidden md:block"
        onClick={() => scrollBy(-320)}
        aria-label="Ver anterior"
        type="button"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 px-1"
        style={{ WebkitOverflowScrolling: "touch" }}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchMove={onTouchMove}
      >
        {posts.map((post) => (
          <div key={post.id} className="min-w-[280px] max-w-[340px] w-full snap-center flex">
            <div className="flex-1 flex h-full min-h-[420px]">
              <BlogCard post={post} />
            </div>
          </div>
        ))}
      </div>
      <button
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-surface/80 hover:bg-surface/90 text-accent rounded-full p-2 shadow-lg hidden md:block"
        onClick={() => scrollBy(320)}
        aria-label="Ver próximo"
        type="button"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
}

// Dados de exemplo para posts do blog
const featuredPosts = [
  {
    id: "sabedoria-negocios-proverbios",
    title: "Princípios de Provérbios para Negócios Prósperos",
    excerpt: "Descubra como os ensinamentos bíblicos de Provérbios podem revolucionar sua forma de fazer negócios, criando valor duradouro e relacionamentos éticos.",
    author: "Pastor João Silva",
    date: "20 Jan 2025",
    readTime: "8 min",
    category: "negocios",
    image: "/images/sabedoria.png",
    featured: true
  },
  {
    id: "lideranca-serva-jesus",
    title: "Liderança Serva: O Modelo de Jesus para Líderes Modernos",
    excerpt: "Como aplicar os princípios de liderança de Jesus Cristo no ambiente corporativo e na vida pessoal para criar impacto positivo.",
    author: "Dra. Maria Santos",
    date: "18 Jan 2025",
    readTime: "6 min",
    category: "vida",
    image: "/images/sabedoria.png"
  }
];

const recentPosts: Post[] = [
  {
    id: "fe-trabalho",
    title: "Integrando Fé e Trabalho no Dia a Dia",
    excerpt: "Estratégias práticas para viver sua fé no ambiente profissional sem comprometer seus valores.",
    author: "Pastor Carlos Lima",
    date: "15 Jan 2025",
    readTime: "5 min",
    category: "vida",
    image: "/images/sabedoria.png",
    featured: false
  },
  {
    id: "financas-biblicas",
    title: "Finanças Bíblicas: Administrando com Sabedoria",
    excerpt: "Princípios bíblicos para gestão financeira pessoal e empresarial baseados nas Escrituras.",
    author: "Ana Rodrigues",
    date: "12 Jan 2025",
    readTime: "7 min",
    category: "negocios",
    image: "/images/sabedoria.png",
    featured: false
  },
  {
    id: "proposito-vida",
    title: "Descobrindo Seu Propósito Segundo a Palavra",
    excerpt: "Como encontrar e viver seu propósito divino através dos ensinamentos bíblicos.",
    author: "Pastor João Silva",
    date: "10 Jan 2025",
    readTime: "6 min",
    category: "vida",
    image: "/images/sabedoria.png",
    featured: false
  },
  {
    id: "sabedoria-familia",
    title: "Sabedoria para a Família Moderna",
    excerpt: "Dicas práticas para cultivar lares saudáveis e relacionamentos familiares sólidos à luz da Bíblia.",
    author: "Pr. Lucas Almeida",
    date: "08 Jan 2025",
    readTime: "5 min",
    category: "vida",
    image: "/images/sabedoria.png",
    featured: false
  },
  {
    id: "empreendedorismo-cristao",
    title: "Empreendedorismo Cristão: Negócios com Propósito",
    excerpt: "Como empreender com ética, propósito e impacto social seguindo princípios cristãos.",
    author: "Marina Souza",
    date: "05 Jan 2025",
    readTime: "8 min",
    category: "negocios",
    image: "/images/sabedoria.png",
    featured: false
  },
  {
    id: "lideranca-transformadora",
    title: "Liderança Transformadora na Igreja e no Trabalho",
    excerpt: "Exemplos de liderança que inspiram mudanças positivas em ambientes profissionais e ministeriais.",
    author: "Pr. Rafael Costa",
    date: "02 Jan 2025",
    readTime: "7 min",
    category: "negocios",
    image: "/images/sabedoria.png",
    featured: false
  }
];

export default function Home() {
  // Botão para rolar para o topo
  const [showScrollTop, setShowScrollTop] = useState(false);
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  React.useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 120);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-main text-text min-h-screen">
      {/* Botão flutuante para topo */}
      <button
        onClick={handleScrollTop}
        className={`fixed bottom-6 right-6 z-50 bg-accent text-main rounded-full shadow-xl p-3 hover:bg-gold hover:text-accent transition-all duration-300 group border-2 border-accent/30 ${showScrollTop ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-4'}`}
        aria-label="Voltar ao topo"
        type="button"
      >
        <svg className="w-7 h-7 group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>
      {/* Hero Section */}
      <section className="relative bg-main py-20 lg:py-32 min-h-[90vh] flex flex-col justify-center overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-surface text-gold border border-gold px-4 py-2 rounded-full text-sm font-medium mb-6 shadow">
              <Star className="w-4 h-4 text-gold" />
              <span>Sabedoria Eterna para Tempos Modernos</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-gold mb-6 font-serif drop-shadow-[0_2px_8px_rgba(227,199,112,0.25)]">
              <span className="text-gold">Sabedoria Cristã</span> para <br />
              <span className="text-gold">Vida</span> e <span className="text-accent">Negócios</span>
            </h1>
            <p className="text-xl text-text-subtle mb-8 max-w-3xl mx-auto leading-relaxed">
              Descubra princípios bíblicos atemporais que transformam vidas e revolucionam negócios. 
              Sabedoria prática baseada nas Escrituras para o mundo moderno.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/vida" className="btn btn--glass">
                <span className="btn__icon"><BookOpen className="w-5 h-5" /></span>
                Sabedoria para Vida
              </a>
              <a href="/negocios" className="btn">
                <span className="btn__icon"><Briefcase className="w-5 h-5" /></span>
                Sabedoria para Negócios
              </a>
            </div>
          </div>
        </div>
        {/* Ilustração hero */}
        <Image
          src="/undraw_bibliophile_sbt0.svg"
          alt="Pessoa lendo livros, sabedoria"
          width={340}
          height={260}
          className="absolute right-0 bottom-0 w-[220px] md:w-[340px] max-w-[50vw] h-auto opacity-90 pointer-events-none select-none z-0"
          aria-hidden="true"
          priority
          unoptimized
        />
        {/* Background Elements */}
        <div className="absolute top-10 left-0 z-0 opacity-60 pointer-events-none select-none">
          <svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[120px] md:w-[180px] h-auto">
            <ellipse cx="60" cy="60" rx="60" ry="40" fill="url(#heroTopLeft)" fillOpacity="0.5" />
            <defs>
              <radialGradient id="heroTopLeft" cx="0" cy="0" r="1" gradientTransform="translate(60 60) scale(60 40)" gradientUnits="userSpaceOnUse">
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
        {/* Flecha animada para baixo */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-6 flex flex-col items-center z-10">
          <span className="animate-bounce text-accent">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </div>
        {/* Ilustração SVG decorativa no canto inferior direito */}
        <div className="pointer-events-none select-none absolute bottom-0 right-0 z-0 opacity-70">
          <svg width="320" height="180" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[220px] md:w-[320px] h-auto">
            <ellipse cx="220" cy="120" rx="100" ry="60" fill="url(#paint0_radial)" fillOpacity="0.5" />
            <ellipse cx="270" cy="160" rx="40" ry="20" fill="url(#paint1_radial)" fillOpacity="0.4" />
            <defs>
              <radialGradient id="paint0_radial" cx="0" cy="0" r="1" gradientTransform="translate(220 120) scale(100 60)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00FFD0" />
                <stop offset="1" stopColor="#1A1A2E" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="paint1_radial" cx="0" cy="0" r="1" gradientTransform="translate(270 160) scale(40 20)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E3C770" />
                <stop offset="1" stopColor="#1A1A2E" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-main to-surface">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary-600">10K+</div>
              <div className="text-neutral-600">Leitores Mensais</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-wisdom-600">200+</div>
              <div className="text-neutral-600">Artigos Publicados</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent">50+</div>
              <div className="text-neutral-600">Colaboradores</div>
            </div>
          </div>
        </div>
      </section>

      {/* Últimas Publicações - Carrossel */}
      <section className="py-16 bg-gradient-to-b from-surface to-main/90">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gold mb-4 drop-shadow-[0_1px_4px_rgba(212,175,55,0.15)]">Últimas Publicações</h2>
            <p className="text-neutral-600">
              Acompanhe nossos conteúdos mais recentes sobre sabedoria cristã
            </p>
            <a 
              href="/blog"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Ver todos os posts →
            </a>
          </div>
          {/* Carrossel horizontal */}
          <Carousel posts={recentPosts} />
        </div>
      </section>

      {/* Categories */}
      <section className="relative py-16 bg-gradient-to-b from-main/90 to-surface overflow-hidden">
        <Image
          src="/Family-amico.svg"
          alt="Família, vida cristã"
          width={260}
          height={220}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[180px] md:w-[260px] max-w-[40vw] h-auto opacity-80 pointer-events-none select-none z-0"
          aria-hidden="true"
          priority
          unoptimized
        />
        <div className="absolute -top-10 right-0 z-0 opacity-50 pointer-events-none select-none">
          <svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[120px] md:w-[180px] h-auto">
            <ellipse cx="120" cy="60" rx="60" ry="40" fill="url(#catTopRight)" fillOpacity="0.5" />
            <defs>
              <radialGradient id="catTopRight" cx="0" cy="0" r="1" gradientTransform="translate(120 60) scale(60 40)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00FFD0" />
                <stop offset="1" stopColor="#1A1A2E" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gold mb-4 drop-shadow-[0_1px_4px_rgba(212,175,55,0.15)]">Explore por Categoria</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Encontre conteúdo específico para suas necessidades espirituais e profissionais
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col h-full">
              <a href="/vida" className="group h-full flex flex-col">
                <div className="bg-surface p-8 rounded-2xl hover:shadow-lg transition-all duration-300 group-hover:scale-105 border border-accent/30 h-full flex flex-col">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6 text-main" />
                  </div>
                  <h3 className="text-2xl font-bold text-gold mb-3">Sabedoria para Vida</h3>
                  <p className="text-text-subtle mb-4 flex-1">
                    Princípios bíblicos para relacionamentos, família, crescimento pessoal e vida espiritual.
                  </p>
                  <div className="flex items-center text-accent font-semibold mt-auto">
                    <span>Explorar categoria</span>
                    <TrendingUp className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform text-accent" />
                  </div>
                </div>
              </a>
            </div>
            <div className="flex flex-col h-full">
              <a href="/negocios" className="group h-full flex flex-col">
                <div className="bg-surface p-8 rounded-2xl hover:shadow-lg transition-all duration-300 group-hover:scale-105 border border-accent/30 h-full flex flex-col">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                    <Briefcase className="w-6 h-6 text-main" />
                  </div>
                  <h3 className="text-2xl font-bold text-gold mb-3">Sabedoria para Negócios</h3>
                  <p className="text-text-subtle mb-4 flex-1">
                    Ética cristã, liderança bíblica, finanças e empreendedorismo com propósito.
                  </p>
                  <div className="flex items-center text-accent font-semibold mt-auto">
                    <span>Explorar categoria</span>
                    <TrendingUp className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform text-accent" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative py-16 bg-gradient-to-b from-surface/90 to-main/80 overflow-hidden">
        <Image
          src="/Newsletter-amico.svg"
          alt="Assinatura de newsletter"
          width={260}
          height={180}
          className="absolute right-0 bottom-0 w-[180px] md:w-[260px] max-w-[40vw] h-auto opacity-80 pointer-events-none select-none z-0"
          aria-hidden="true"
          priority
          unoptimized
        />
        <div className="absolute -bottom-10 left-0 z-0 opacity-40 pointer-events-none select-none">
          <svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[120px] md:w-[180px] h-auto">
            <ellipse cx="60" cy="100" rx="60" ry="20" fill="url(#newsLeft)" fillOpacity="0.5" />
            <defs>
              <radialGradient id="newsLeft" cx="0" cy="0" r="1" gradientTransform="translate(60 100) scale(60 20)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E3C770" />
                <stop offset="1" stopColor="#1A1A2E" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto backdrop-blur-md bg-white/10 border border-white/10 rounded-2xl shadow-xl p-10" style={{boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)'}}>
            <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-[0_2px_8px_rgba(0,255,208,0.15)]">
              Receba Sabedoria em Sua Caixa de Entrada
            </h2>
            <p className="text-primary-100 mb-8 text-lg">
              Assine nossa newsletter e receba semanalmente conteúdos exclusivos sobre 
              como aplicar princípios bíblicos na vida e nos negócios.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const emailInput = form.elements.namedItem('email') as HTMLInputElement | null;
                const email = emailInput?.value || '';
                const feedback = document.getElementById('newsletter-feedback');
                if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
                  if (feedback) {
                    feedback.textContent = 'Por favor, insira um e-mail válido.';
                    feedback.className = 'text-red-400 text-sm mt-2';
                  }
                  emailInput?.focus();
                  return;
                }
                if (feedback) {
                  feedback.textContent = 'Enviando...';
                  feedback.className = 'text-primary-200 text-sm mt-2';
                }
                // Simulação de envio (substitua por integração real)
                await new Promise(r => setTimeout(r, 1200));
                if (feedback) {
                  feedback.textContent = 'Inscrição realizada com sucesso! 🎉';
                  feedback.className = 'text-green-400 text-sm mt-2';
                }
                if (emailInput) {
                  emailInput.value = '';
                  emailInput.blur();
                }
              }}
              aria-label="Formulário de inscrição na newsletter"
              noValidate
            >
              <input
                type="email"
                name="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-6 py-3 rounded-lg text-neutral-900 placeholder-neutral-500 bg-white/80 backdrop-blur-sm border border-white/30 focus:ring-2 focus:ring-accent"
                required
                aria-label="E-mail para newsletter"
                autoComplete="email"
              />
              <button
                type="submit"
                className="bg-wisdom-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-wisdom-600 transition-colors shadow-lg shadow-accent/20 focus:outline-none focus:ring-2 focus:ring-wisdom-500 focus:ring-offset-2"
              >
                Assinar
              </button>
            </form>
            <div id="newsletter-feedback" aria-live="polite" className="text-primary-200 text-sm mt-4"></div>
            <p className="text-primary-200 text-sm mt-2">
              Sem spam. Cancele quando quiser. Seus dados estão seguros.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

