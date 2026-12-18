import InstagramLink from '../../components/InstagramLink';
export default function AboutMaysa() {
  return (
    <section className="section wrap about" id="sobre">
      <p className="eyebrow">Quem está com você</p>
      <img src="assets/maysa-retrato.jpg" width="1080" height="1080"
        loading="lazy" alt="Maysa Lima sorrindo, de blazer vinho" />
      <div>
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
        <InstagramLink />
      </div>
    </section>
  );
}
