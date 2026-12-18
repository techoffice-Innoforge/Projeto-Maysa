import SiteLayout from '../../components/SiteLayout';
import BookAuthor from './BookAuthor';
import BookFaq from './BookFaq';
import BookHero from './BookHero';
import BookOverview from './BookOverview';
import BookPurchase from './BookPurchase';

export default function BookPage() {
  return (
    <SiteLayout bookPage>
      <div className="wrap breadcrumb">
        <a href="index.html">← Finanças de Pais para Filhos</a>
      </div>
      <BookHero />
      <BookOverview />
      <BookAuthor />
      <BookPurchase />
      <BookFaq />
      <div className="wrap book-final-cta">
        <p>Pronto para conhecer estas histórias?</p>
        <a className="button" href="#comprar-livro">
          Ver como comprar →
        </a>
      </div>
    </SiteLayout>
  );
}
