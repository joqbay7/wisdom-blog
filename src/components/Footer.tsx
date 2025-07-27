import Link from 'next/link'
import { Heart, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full bg-surface text-text border-t border-border py-8 mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-wisdom-500 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Sabedoria Cristã</span>
            </Link>
            <p className="text-neutral-300 mb-4 max-w-md">
              Compartilhando princípios bíblicos para uma vida próspera e negócios éticos, 
              baseados na sabedoria eterna das Escrituras Sagradas.
            </p>
            <div className="flex items-center space-x-4">
              <a href="mailto:contato@sabedoriacrista.com" className="text-neutral-400 hover:text-wisdom-500 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="tel:+5511999999999" className="text-neutral-400 hover:text-wisdom-500 transition-colors">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="font-semibold mb-4 text-wisdom-500">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/vida" className="text-neutral-400 hover:text-white transition-colors">
                  Sabedoria para Vida
                </Link>
              </li>
              <li>
                <Link href="/negocios" className="text-neutral-400 hover:text-white transition-colors">
                  Sabedoria para Negócios
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-neutral-400 hover:text-white transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-neutral-400 hover:text-white transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Categorias */}
          <div>
            <h3 className="font-semibold mb-4 text-wisdom-500">Categorias</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/categoria/fe" className="text-neutral-400 hover:text-white transition-colors">
                  Fé e Espiritualidade
                </Link>
              </li>
              <li>
                <Link href="/categoria/lideranca" className="text-neutral-400 hover:text-white transition-colors">
                  Liderança Cristã
                </Link>
              </li>
              <li>
                <Link href="/categoria/financas" className="text-neutral-400 hover:text-white transition-colors">
                  Finanças Bíblicas
                </Link>
              </li>
              <li>
                <Link href="/categoria/etica" className="text-neutral-400 hover:text-white transition-colors">
                  Ética nos Negócios
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-400 text-sm">
            © 2025 Sabedoria Cristã. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacidade" className="text-neutral-400 hover:text-white text-sm transition-colors">
              Política de Privacidade
            </Link>
            <Link href="/termos" className="text-neutral-400 hover:text-white text-sm transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
