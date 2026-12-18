import BookActions from '../../components/BookActions';
import BookPhoto from '../../components/BookPhoto';

export default function BookHighlight() {
  return (
    <section className="section book-band" id="livro">
      <div className="wrap book-grid">
        <p className="eyebrow">Maysa Lima · Coautora</p>
        <BookPhoto
          loading="lazy"
          alt="Maysa no lançamento do livro, autografando um exemplar, com livros sobre a mesa"
          caption="Registro do lançamento compartilhado por Maysa."
        />
        <div className="book-copy">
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
          <BookActions />
        </div>
      </div>
    </section>
  );
}
