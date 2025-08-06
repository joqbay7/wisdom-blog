import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-main text-text text-center p-8">
      <h1 className="text-6xl font-bold text-gold mb-6">404</h1>
      <h2 className="text-2xl font-semibold mb-4">Página não encontrada</h2>
      <p className="mb-8 text-text-subtle">A página que você procura não existe ou foi movida.</p>
      <Link href="/" className="btn">Voltar para a Home</Link>
    </div>
  );
}
