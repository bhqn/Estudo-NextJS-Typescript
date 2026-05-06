import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-gray-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <div className="text-xl font-bold tracking-wide">MyApp</div>

        {/* Navegação */}
        <nav className="hidden md:flex gap-6 text-sm">
          <Link href="/" className="hover:text-blue-400 transition">
            Home
          </Link>

          <Link href="/posts" className="hover:text-blue-400 transition">
            posts
          </Link>

          <Link href="/dashboard" className="hover:text-blue-400 transition">
            dashboard
          </Link>

          <Link href="/contatos" className="hover:text-blue-400 transition">
            Contato
          </Link>
        </nav>

        {/* Ações */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-400 hidden sm:block">
            Status: Online
          </span>

          <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition">
            Login
          </button>
        </div>
      </div>
    </header>
  );
}