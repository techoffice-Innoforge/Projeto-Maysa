import { ContactButton } from '../../components/ContactDialog';
import { Faq, FaqItem } from '../../components/Faq';

export default function BookFaq() {
  return (
    <Faq
      eyebrow="Antes de escolher seu exemplar"
      title="Dúvidas sobre o livro."
    >
      <FaqItem question="Qual é a proposta da obra?">
        <p>
          Reunir onze histórias reais de transformação financeira, com reflexões
          sobre endividamento, comportamentos, planejamento e novas escolhas na
          relação com o dinheiro.
        </p>
      </FaqItem>
      <FaqItem question="Qual é a participação da Maysa?">
        <p>
          Maysa é uma das coautoras. Sua contribuição aborda o papel dos sonhos
          na busca do equilíbrio financeiro.
        </p>
      </FaqItem>
      <FaqItem question="Onde concluo minha compra?">
        <p>
          O botão de compra direciona à loja da Editora DSOP. Lá você consulta
          as condições atuais e conclui o pedido com a editora.
        </p>
      </FaqItem>
      <FaqItem question="Posso comprar diretamente com Maysa?">
        <p>
          Converse com ela para verificar se há exemplares disponíveis para
          venda direta e combinar pagamento, entrega ou retirada.
        </p>
        <ContactButton
          className="button light"
          style={{ marginTop: 20 }}
          topic="livro"
        >
          Consultar exemplares com Maysa ↗
        </ContactButton>
      </FaqItem>
      <FaqItem question="Quando o livro foi lançado?">
        <p>
          O lançamento ocorreu em 5 de novembro de 2026, no Teatro CIEE, em São
          Paulo, durante o 5º CONAPREF. Nos dias 24 e 25 de novembro de 2026,
          Maysa apresentou o livro no Fórum de Inovação da Cagece, realizado na
          FIEC. A obra integra a 6ª edição do projeto Meu Primeiro Livro, da
          ABEFIN, com organização da Editora DSOP.
        </p>
      </FaqItem>
    </Faq>
  );
}
