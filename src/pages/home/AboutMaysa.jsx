import { instagramUrl } from '../../links';
export default function AboutMaysa() {
  return (
    <section className="section wrap about" id="sobre">
      <div>
        <p className="eyebrow">Quem está com você</p>
        <h2>Prazer, Maysa.</h2>
        <p>
          Sou a criadora do Finanças de Pais para Filhos, mentora financeira e
          palestrante de finanças pessoais e familiares.
        </p>
        <p>
          Também sou engenheira de produção, especialista, mestre e mãe. Meu
          trabalho aproxima educação financeira da vida cotidiana, com atenção
          aos sonhos e às escolhas de cada pessoa e de cada família.
        </p>
        <div className="credentials">
          <span>Mentora financeira</span>
          <span>Palestrante</span>
          <span>Coautora</span>
        </div>
        <p className="quote">
          Cuidar da nossa relação com o dinheiro também é ensinar pelo exemplo.
        </p>
        <a
          className="text-link"
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginTop: 28 }}
        >
          Acompanhe meu trabalho ↗
        </a>
      </div>
      <figure className="event">
        <div className="event-crop">
          <img
            src="assets/maysa-palestra.webp"
            width="1440"
            height="1440"
            loading="lazy"
            alt="Registro publicado por Maysa da palestra Finanças Pessoal e Empresarial na Symphonie"
          />
        </div>
        <figcaption>
          Conhecimento compartilhado.
          <br />
          Palestra Finanças Pessoal e Empresarial · Symphonie.
        </figcaption>
      </figure>
    </section>
  );
}
