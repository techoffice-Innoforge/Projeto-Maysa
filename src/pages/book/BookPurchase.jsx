import BookActions from '../../components/BookActions';

export default function BookPurchase() {
  return (
    <section className="book-purchase" id="comprar-livro">
      <div className="wrap purchase-grid">
        <div>
          <p className="eyebrow">Leve estas histórias com você</p>
          <h2>
            Seu próximo capítulo
            <br />
            pode começar aqui.
          </h2>
          <p>
            Conheça o livro completo e consulte as condições atuais para
            adquirir seu exemplar.
          </p>
        </div>
        <div className="purchase-card">
          <p className="eyebrow">Há Luz no Fim das Contas</p>
          <h3>
            De Superendividado
            <br />a Investidor
          </h3>
          <BookActions />
        </div>
      </div>
    </section>
  );
}
