export function Faq({ eyebrow, title, children }) {
  return (
    <section className="section wrap">
      <div className="faq">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function FaqItem({ question, children }) {
  return (
    <details>
      <summary>{question}</summary>
      {children}
    </details>
  );
}
