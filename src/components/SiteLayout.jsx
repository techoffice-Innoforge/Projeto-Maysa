import { useLayoutEffect } from 'react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

export default function SiteLayout({ children, bookPage = false }) {
  useLayoutEffect(() => {
    const header = document.querySelector('header');
    const measure = () => document.documentElement.style.setProperty(
      '--header-height', header.offsetHeight + 'px'
    );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);

    // The target of an incoming fragment is available after React mounts.
    const id = window.location.hash.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    return () => observer.disconnect();
  }, []);

  return (
    <>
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
    </>
  );
}
