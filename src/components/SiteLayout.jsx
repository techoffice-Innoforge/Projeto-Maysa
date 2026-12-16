import { useLayoutEffect } from 'react';
import { ContactProvider } from './ContactDialog';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

export default function SiteLayout({ children, bookPage = false }) {
  useLayoutEffect(() => {
    // The target of an incoming fragment is available after React mounts.
    const id = window.location.hash.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <ContactProvider>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div className="demo">
        Demonstração navegável · Innoforge Tech · Conteúdo sujeito à aprovação
        da Maysa
      </div>
      <SiteHeader bookPage={bookPage} />
      <main id="conteudo">{children}</main>
      <SiteFooter bookPage={bookPage} />
    </ContactProvider>
  );
}
