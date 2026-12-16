export default function Brand({ showAuthor = false, label }) {
  return (
    <a className="brand" href="index.html" aria-label={label}>
      Finanças de pais
      <br />
      para filhos
      {showAuthor && <small>por Maysa Lima</small>}
    </a>
  );
}
