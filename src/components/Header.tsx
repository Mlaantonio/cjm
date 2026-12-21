import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="navbar">
      <Link href="/" className="logo-container">
        <Image src="/logo.png" alt="CJM Infocell Logo" className="logo" width={155} height={85} priority />
      </Link>
      <nav className="nav-links">
        <Link href="/#home">Home</Link>
        <Link href="/#servicos">Serviços</Link>
        <Link href="/#quem-somos">Quem Somos</Link>
        <Link href="/#contato">Contato</Link>
        <Link href="/cliente" className="nav-destaque">Área do Cliente</Link>
      </nav>
    </header>
  );
}
