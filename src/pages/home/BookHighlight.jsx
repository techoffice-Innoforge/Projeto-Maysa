import { publisherUrl } from '../../links';
import BookPhoto from '../../components/BookPhoto';
import { ContactButton } from '../../components/ContactDialog';

export default function BookHighlight() {
  return (
    <section className="section book-band" id="livro">
      <div className="wrap book-grid">
        <BookPhoto
          loading="lazy"
          alt="Maysa no lançamento do livro, autografando um exemplar, com livros sobre a mesa"
          caption="Registro do lançamento compartilhado por Maysa."
        />
        <div className="book-copy">
          <p className="eyebrow">Maysa Lima · Coautora</p>
          <h2>
            Há luz no fim
            <br />
            das contas.
          </h2>
          <p className="sub">De Superendividado a Investidor</p>
          <p>
            Onze histórias reais sobre recomeços e transformação financeira. Uma
            obra sobre hábitos, escolhas e novas possibilidades na relação com o
            dinheiro.
          </p>
          <p>
            Lançada no 5º CONAPREF, a publicação integra o projeto Meu Primeiro
            Livro, da ABEFIN, com organização da Editora DSOP.
          </p>
          <div className="actions">
            <ContactButton className="button" topic="livro">
              Consultar exemplar autografado com Maysa
            </ContactButton>
            <a
              className="text-link"
              href={publisherUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Comprar na Editora DSOP <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="book-note">
            Compra, disponibilidade e entrega informadas pela loja da editora.
          </p>
        </div>
      </div>
    </section>
  );
}
