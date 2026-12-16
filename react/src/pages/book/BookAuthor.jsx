export default function BookAuthor() {
  return (
    <section className="section wrap book-author">
      <img
        src="assets/maysa-retrato.jpg"
        width="1080"
        height="1080"
        loading="lazy"
        alt="Retrato de Maysa Lima, coautora do livro"
      />
      <div>
        <p className="eyebrow">Conheça uma das coautoras</p>
        <h2>Maysa Lima</h2>
        <p>
          Mentora financeira, palestrante e criadora do Finanças de Pais para
          Filhos. Sua atuação aproxima educação financeira da realidade de
          pessoas e famílias.
        </p>
        <div className="chapter-note">
          <p>
            Na obra, Maysa aborda o papel dos sonhos na busca do equilíbrio
            financeiro.
          </p>
        </div>
        <a className="text-link" href="index.html#sobre">
          Conhecer sua trajetória →
        </a>
      </div>
    </section>
  );
}
