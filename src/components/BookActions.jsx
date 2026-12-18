import { publisherUrl } from '../links';
import { ContactButton } from './ContactButton';

export default function BookActions() {
  return (
    <>
      <p className="book-note">
        Consulte pelo WhatsApp se há exemplar físico autografado disponível
        com Maysa. Para comprar pela Editora DSOP, confira preço, frete e
        prazo na loja.
      </p>
      <div className="book-actions">
        <ContactButton className="button" topic="livro">
          Comprar com a Autora
        </ContactButton>
        <a className="button" href={publisherUrl} target="_blank" rel="noopener noreferrer">
          Comprar na Editora
        </a>
      </div>
    </>
  );
}
