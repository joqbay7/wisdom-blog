

"use client";
import React, { useRef, useState } from 'react';
import { Heart, BookOpen, Briefcase, Target, Users, Award } from 'lucide-react';
import Link from "next/link";

export default function SobrePage() {
  return (
    <main className="bg-neutral-50" tabIndex={-1} id="main-content">
      {/* Hero Section */}
      <header className="bg-gradient-to-br from-primary-50 via-white to-wisdom-50 py-20" role="banner">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-6 font-serif">
              Sobre o <span className="text-primary-600">Sabedoria Cristã</span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Nosso propósito é compartilhar a sabedoria eterna das Escrituras de forma prática 
              e relevante para os desafios da vida moderna e do mundo dos negócios.
            </p>
          </div>
        </div>
      </header>

      {/* Missão e Valores */}
      <section className="py-16 bg-white" aria-labelledby="missao-valores-titulo">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="missao-valores-titulo" className="sr-only">Missão, Visão e Valores</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Missão */}
            <div className="text-center focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2" tabIndex={0} aria-label="Nossa Missão: Aplicar princípios bíblicos atemporais aos desafios contemporâneos da vida pessoal e profissional, promovendo crescimento espiritual e sucesso ético.">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Nossa Missão</h3>
              <p className="text-neutral-600 leading-relaxed">
                Aplicar princípios bíblicos atemporais aos desafios contemporâneos da vida 
                pessoal e profissional, promovendo crescimento espiritual e sucesso ético.
              </p>
            </div>

            {/* Visão */}
            <div className="text-center focus:outline-none focus:ring-2 focus:ring-wisdom-600 focus:ring-offset-2" tabIndex={0} aria-label="Nossa Visão: Ser referência em conteúdo cristão que transforma vidas e negócios, criando uma comunidade de pessoas comprometidas com valores bíblicos.">
              <div className="w-16 h-16 bg-gradient-to-br from-wisdom-500 to-wisdom-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Nossa Visão</h3>
              <p className="text-neutral-600 leading-relaxed">
                Ser referência em conteúdo cristão que transforma vidas e negócios, 
                criando uma comunidade de pessoas comprometidas com valores bíblicos.
              </p>
            </div>

            {/* Valores */}
            <div className="text-center focus:outline-none focus:ring-2 focus:ring-peace-600 focus:ring-offset-2" tabIndex={0} aria-label="Nossos Valores: Integridade, excelência, humildade e amor. Baseamos tudo que fazemos nos ensinamentos de Jesus Cristo e na autoridade das Escrituras.">
              <div className="w-16 h-16 bg-gradient-to-br from-peace-500 to-peace-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Nossos Valores</h3>
              <p className="text-neutral-600 leading-relaxed">
                Integridade, excelência, humildade e amor. Baseamos tudo que fazemos 
                nos ensinamentos de Jesus Cristo e na autoridade das Escrituras.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* O que oferecemos */}
      <section className="py-16" aria-labelledby="oferecemos-titulo">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="oferecemos-titulo" className="text-3xl font-bold text-neutral-900 mb-4">O que Oferecemos</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Conteúdo prático e fundamentado biblicamente para todas as áreas da sua vida
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sabedoria para Vida */}
            <div className="bg-gradient-to-br from-peace-50 to-peace-100 p-8 rounded-2xl focus:outline-none focus:ring-2 focus:ring-peace-500 focus:ring-offset-2" tabIndex={0} aria-label="Sabedoria para Vida: Relacionamentos familiares, crescimento espiritual, propósito, saúde emocional e formação de caráter.">
              <div className="w-12 h-12 bg-peace-500 rounded-lg flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Sabedoria para Vida</h3>
              <ul className="space-y-3 text-neutral-600">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-peace-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Relacionamentos familiares e interpessoais
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-peace-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Crescimento espiritual e discipulado
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-peace-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Propósito de vida e chamado divino
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-peace-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Saúde mental e emocional à luz da Bíblia
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-peace-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Educação e formação de caráter
                </li>
              </ul>
            </div>

            {/* Sabedoria para Negócios */}
            <div className="bg-gradient-to-br from-wisdom-50 to-wisdom-100 p-8 rounded-2xl focus:outline-none focus:ring-2 focus:ring-wisdom-500 focus:ring-offset-2" tabIndex={0} aria-label="Sabedoria para Negócios: Liderança cristã, ética empresarial, finanças bíblicas, empreendedorismo e networking.">
              <div className="w-12 h-12 bg-wisdom-500 rounded-lg flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Sabedoria para Negócios</h3>
              <ul className="space-y-3 text-neutral-600">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-wisdom-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Liderança cristã no ambiente corporativo
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-wisdom-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Ética empresarial e tomada de decisões
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-wisdom-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Finanças pessoais e empresariais bíblicas
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-wisdom-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Empreendedorismo com propósito divino
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-wisdom-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Networking e relacionamentos profissionais
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nossa Abordagem */}
      <section className="py-16 bg-white" aria-labelledby="abordagem-titulo">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 id="abordagem-titulo" className="text-3xl font-bold text-neutral-900 mb-4">Nossa Abordagem</h2>
              <p className="text-neutral-600">
                Como desenvolvemos e compartilhamos conteúdo de qualidade
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-4 h-4 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-2">Fundamentação Bíblica</h4>
                    <p className="text-neutral-600 text-sm">
                      Todos os nossos conteúdos são baseados nas Escrituras Sagradas, 
                      com análise contextual e aplicação prática.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-wisdom-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-wisdom-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-2">Relevância Contemporânea</h4>
                    <p className="text-neutral-600 text-sm">
                      Conectamos verdades atemporais aos desafios atuais da vida moderna 
                      e do mundo dos negócios.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-peace-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-4 h-4 text-peace-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-2">Aplicação Prática</h4>
                    <p className="text-neutral-600 text-sm">
                      Fornecemos ferramentas e estratégias concretas para implementar 
                      os princípios bíblicos no dia a dia.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Heart className="w-4 h-4 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-2">Comunidade Cristã</h4>
                    <p className="text-neutral-600 text-sm">
                      Criamos um espaço de diálogo e crescimento mútuo entre cristãos 
                      comprometidos com a excelência.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700" aria-labelledby="cta-titulo">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 id="cta-titulo" className="text-3xl font-bold text-white mb-4">
              Junte-se à Nossa Comunidade
            </h2>
            <p className="text-primary-100 mb-8 text-lg">
              Seja parte de uma comunidade que busca viver os princípios de Cristo 
              em todas as áreas da vida.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:contato@sabedoriacrista.com"
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2"
                aria-label="Enviar e-mail para contato@sabedoriacrista.com"
              >
                Entre em Contato
              </a>
              <Link 
                href="/"
                className="bg-wisdom-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-wisdom-600 transition-colors focus:outline-none focus:ring-2 focus:ring-wisdom-500 focus:ring-offset-2"
                aria-label="Voltar para a Home do Blog"
              >
                Explore o Blog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário de Contato Premium */}
      <section className="py-20 bg-white/80 backdrop-blur-xl" aria-labelledby="form-contato-titulo">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <h2 id="form-contato-titulo" className="text-3xl font-bold text-neutral-900 mb-6 text-center">Fale Conosco</h2>
          <p className="text-neutral-600 mb-10 text-center max-w-xl mx-auto">Tem dúvidas, sugestões ou quer compartilhar seu testemunho? Preencha o formulário abaixo e entraremos em contato!</p>
          <ContactForm />
        </div>
      </section>
    </main>
  )
}



function ContactForm() {
  const [status, setStatus] = useState<'idle'|'success'|'error'>('idle')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '' })
  const [errors, setErrors] = useState<{nome?:string, email?:string, mensagem?:string}>({})
  const statusRef = useRef<HTMLDivElement>(null)

  function validate() {
    const errs: typeof errors = {}
    if (!form.nome.trim()) errs.nome = 'Informe seu nome.'
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = 'E-mail válido obrigatório.'
    if (!form.mensagem.trim()) errs.mensagem = 'Digite sua mensagem.'
    return errs
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('idle')
    setMessage('')
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      setStatus('error')
      setMessage('Por favor, corrija os campos destacados.')
      statusRef.current?.focus()
      return
    }
    setLoading(true)
    // Simulação de envio (substitua por integração real)
    setTimeout(() => {
      setLoading(false)
      setStatus('success')
      setMessage('Mensagem enviada com sucesso! Em breve entraremos em contato.')
      setForm({ nome: '', email: '', mensagem: '' })
      setErrors({})
      statusRef.current?.focus()
    }, 1200)
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit} noValidate aria-labelledby="form-contato-titulo">
      <div
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className={
          `min-h-[1.5em] text-center text-base font-medium transition-all duration-300 outline-none ${
            status === 'success' ? 'text-green-600' : status === 'error' ? 'text-red-600' : 'text-neutral-600'
          }`
        }
      >
        {message}
      </div>
      <div className="grid grid-cols-1 gap-6">
        <div>
          <label htmlFor="nome" className="block text-sm font-semibold text-neutral-800 mb-1">Nome</label>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            className={`w-full px-4 py-3 rounded-lg border bg-white/80 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-colors ${errors.nome ? 'border-red-500' : 'border-neutral-300'}`}
            placeholder="Seu nome completo"
            value={form.nome}
            onChange={e => setForm(f => ({ ...f, nome: e.target.value }))}
            aria-invalid={!!errors.nome}
            aria-describedby={errors.nome ? 'nome-erro' : undefined}
          />
          {errors.nome && <span id="nome-erro" className="text-xs text-red-600 mt-1 block">{errors.nome}</span>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-neutral-800 mb-1">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={`w-full px-4 py-3 rounded-lg border bg-white/80 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-colors ${errors.email ? 'border-red-500' : 'border-neutral-300'}`}
            placeholder="seu@email.com"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-erro' : undefined}
          />
          {errors.email && <span id="email-erro" className="text-xs text-red-600 mt-1 block">{errors.email}</span>}
        </div>
        <div>
          <label htmlFor="mensagem" className="block text-sm font-semibold text-neutral-800 mb-1">Mensagem</label>
          <textarea
            id="mensagem"
            name="mensagem"
            rows={5}
            className={`w-full px-4 py-3 rounded-lg border bg-white/80 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-colors resize-none ${errors.mensagem ? 'border-red-500' : 'border-neutral-300'}`}
            placeholder="Digite sua mensagem..."
            value={form.mensagem}
            onChange={e => setForm(f => ({ ...f, mensagem: e.target.value }))}
            aria-invalid={!!errors.mensagem}
            aria-describedby={errors.mensagem ? 'mensagem-erro' : undefined}
          />
          {errors.mensagem && <span id="mensagem-erro" className="text-xs text-red-600 mt-1 block">{errors.mensagem}</span>}
        </div>
      </div>
      <div className="pt-2 flex justify-center">
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
          disabled={loading}
        >
          {loading ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
          ) : (
            <>
              <Heart className="w-5 h-5" />
              Enviar Mensagem
            </>
          )}
        </button>
      </div>
    </form>
  )
}
  
