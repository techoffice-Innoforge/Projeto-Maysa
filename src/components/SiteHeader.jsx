import { useState } from 'react';
import Brand from './Brand';
import { ContactButton } from './ContactDialog';

export default function SiteHeader({ bookPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const home = bookPage ? 'index.html' : '';
  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <div className="wrap header">
        <Brand
          showAuthor
          label={bookPage ? undefined : 'Finanças de Pais para Filhos início'}
        />
        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Fechar' : 'Menu'}
        </button>
        <nav
          id="main-nav"
          className={menuOpen ? 'open' : undefined}
          aria-label="Navegação principal"
        >
          <a href={home + '#caminhos'} onClick={closeMenu}>
            Como posso ajudar
          </a>
          <a href={home + '#sobre'} onClick={closeMenu}>
            Sobre Maysa
          </a>
          <a
            href="livro.html"
            aria-current={bookPage ? 'page' : undefined}
            onClick={closeMenu}
          >
            Comprar o livro
          </a>
          <a href={home + '#contato'} onClick={closeMenu}>
            Contato
          </a>
        </nav>
        {bookPage ? (
          <a className="button" href="#comprar-livro">
            Quero meu exemplar ↗
          </a>
        ) : (
          <ContactButton className="button" topic="geral">
            Vamos conversar <span aria-hidden="true">↗</span>
          </ContactButton>
        )}
      </div>
    </header>
  );
}
