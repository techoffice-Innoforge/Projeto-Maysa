import { Faq, FaqItem } from '../../components/Faq';

export default function HomeFaq() {
  return (
    <Faq eyebrow="Antes de conversar" title="Algumas dúvidas comuns.">
      <FaqItem question="A mentoria é individual ou em família?">
        <p>
          Pode ser realizada individualmente ou com a família. O formato é
          alinhado com Maysa conforme o seu momento e os seus objetivos.
        </p>
      </FaqItem>
      <FaqItem question="Os encontros são online?">
        <p>
          A mentoria divulgada por Maysa acontece online. Para palestras e
          treinamentos, converse sobre formato, local, agenda e necessidades do
          público.
        </p>
      </FaqItem>
      <FaqItem question="Como posso comprar o livro?">
        <p>
          Na seção do livro, você pode perguntar à Maysa pelo WhatsApp se há um
          exemplar físico autografado disponível. Também pode comprar diretamente
          na loja da Editora DSOP, onde estão as condições de compra e entrega.
        </p>
      </FaqItem>
      <FaqItem question="Como solicito uma palestra ou treinamento?">
        <p>
          Use a opção de contato para palestras e informe seu público, objetivo,
          data e local. A proposta será alinhada diretamente com Maysa.
        </p>
      </FaqItem>
    </Faq>
  );
}
