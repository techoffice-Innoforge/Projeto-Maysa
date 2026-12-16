import { ContactButton } from '../../components/ContactDialog';

export default function ContactSection() {
  return (
    <section className="contact-section" id="contato">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow">O próximo passo começa aqui</p>
          <h2>
            Sobre o que
            <br />
            vamos conversar?
          </h2>
          <p>Escolha seu interesse e fale diretamente comigo pelo WhatsApp.</p>
        </div>
        <div className="contact-options">
          <ContactButton className="contact-option" topic="mentoria">
            <span>
              Quero conhecer a mentoria
              <small>Para mim ou para minha família</small>
            </span>
            <span aria-hidden="true">↗</span>
          </ContactButton>
          <ContactButton className="contact-option" topic="palestra">
            <span>
              Quero contratar uma palestra
              <small>Empresas, escolas e eventos</small>
            </span>
            <span aria-hidden="true">↗</span>
          </ContactButton>
          <ContactButton className="contact-option" topic="livro">
            <span>
              Quero conversar sobre o livro
              <small>Exemplares e informações</small>
            </span>
            <span aria-hidden="true">↗</span>
          </ContactButton>
        </div>
      </div>
    </section>
  );
}
