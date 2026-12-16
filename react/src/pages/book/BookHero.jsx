import BookPhoto from '../../components/BookPhoto';

export default function BookHero() {
  return (
    <section className="section book-hero wrap">
      <div className="book-grid">
        <div className="book-copy">
          <p className="eyebrow">Um livro. Onze histórias reais.</p>
          <h1>
            Há luz no fim
            <br />
            das contas.
          </h1>
          <p className="sub">De Superendividado a Investidor</p>
          <p>
            Recomeçar a vida financeira também passa por conhecer outras
            histórias. Descubra relatos de quem enfrentou o endividamento e
            transformou sua relação com o dinheiro.
          </p>
          <p className="author-credit">
            Com participação de <strong>Maysa Lima</strong>, coautora.
          </p>
          <div className="actions">
            <a className="button" href="#comprar-livro">
              Quero conhecer e comprar <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href="#sobre-a-obra">
              Sobre a obra ↓
            </a>
          </div>
          <p className="book-note">
            Uma publicação da Editora DSOP, no projeto Meu Primeiro Livro da
            ABEFIN.
          </p>
        </div>
        <BookPhoto
          fetchPriority="high"
          alt="Maysa Lima autografando Há Luz no Fim das Contas no lançamento, com exemplares sobre a mesa"
          caption="Maysa no lançamento da obra · 5º CONAPREF, São Paulo."
        />
      </div>
    </section>
  );
}
