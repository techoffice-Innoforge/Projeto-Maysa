export default function HomeHero({ onSelectService }) {
  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <p className="eyebrow">Educação financeira para a vida</p>
          <h1>
            Uma nova relação
            <br />
            com o dinheiro.
            <br />
            <em>
              Um futuro construído
              <br />
              em família.
            </em>
          </h1>
          <p className="intro">
            Orientação para transformar escolhas financeiras em mais
            tranquilidade, planos possíveis e aprendizado entre gerações.
          </p>
          <div className="actions">
            <a
              className="button"
              data-service-tab=""
              href="#tab-familias"
              onClick={onSelectService}
            >
              Conhecer a mentoria <span aria-hidden="true">↓</span>
            </a>
            <a
              className="text-link"
              data-service-tab=""
              href="#tab-empresas"
              onClick={onSelectService}
            >
              Palestras e treinamentos ↓
            </a>
          </div>
        </div>
        <figure className="portrait">
          <img
            src="assets/maysa-retrato.jpg"
            alt="Maysa Lima sorrindo, em retrato profissional com blazer vinho"
            width="1080"
            height="1080"
            fetchPriority="high"
          />
          <figcaption>
            <strong>Maysa Lima</strong>
            <span>Mentora financeira · Palestrante · Escritora</span>
          </figcaption>
        </figure>
      </section>
      <div className="topics" aria-label="Frentes de atuação">
        <span>Pessoas e famílias</span>
        <span>Escolas</span>
        <span>Empresas</span>
        <span>Livros e conhecimento</span>
      </div>
    </div>
  );
}
