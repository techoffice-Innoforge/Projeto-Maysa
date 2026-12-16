import { publisherUrl } from '../../links';
import { ContactButton } from '../../components/ContactDialog';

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
          <p>Compra pela loja da Editora DSOP, canal divulgado pela Maysa.</p>
          <a
            className="button"
            href={publisherUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Comprar na editora ↗
          </a>
          <p className="purchase-conditions">
            Consulte preço, disponibilidade, frete, prazo e formas de pagamento
            diretamente na loja.
          </p>
          <ContactButton className="text-link purchase-question" topic="livro">
            Prefiro falar com a Maysa ↗
          </ContactButton>
        </div>
      </div>
    </section>
  );
}
