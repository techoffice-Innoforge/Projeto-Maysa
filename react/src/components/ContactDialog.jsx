import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

const ContactContext = createContext(null);
const messages = {
  consultoria:
    'Olá, Maysa! Conheci seu trabalho pelo site Finanças de Pais para Filhos e gostaria de saber mais sobre seus serviços de consultoria financeira.',
  mentoria:
    'Olá, Maysa! Gostaria de conhecer a mentoria financeira pessoal e familiar.',
  palestra:
    'Olá, Maysa! Gostaria de solicitar uma proposta de palestra ou treinamento para minha organização.',
  escola:
    'Olá, Maysa! Gostaria de conversar sobre educação financeira para a nossa escola.',
  livro:
    'Olá, Maysa! Gostaria de saber sobre exemplares do livro Há Luz no Fim das Contas.',
  geral:
    'Olá, Maysa! Conheci o Finanças de Pais para Filhos e gostaria de conversar.',
};

export function ContactButton({ topic, children, ...props }) {
  const openContact = useContext(ContactContext);
  return (
    <button {...props} data-contact={topic} onClick={() => openContact(topic)}>
      {children}
    </button>
  );
}

export function ContactProvider({ children }) {
  const [contact, setContact] = useState(null);
  const openContact = (topic) =>
    setContact({ message: messages[topic] ?? messages.geral });
  return (
    <ContactContext.Provider value={openContact}>
      {children}
      <ContactDialog contact={contact} />
    </ContactContext.Provider>
  );
}

function ContactDialog({ contact }) {
  const dialogRef = useRef(null);
  const message = contact?.message;
  const whatsappUrl = message
    ? 'https://wa.me/5585988221375?text=' + encodeURIComponent(message)
    : undefined;

  useLayoutEffect(() => {
    if (contact) dialogRef.current.showModal();
  }, [contact]);

  function closeOnBackdrop(event) {
    const dialog = event.currentTarget;
    if (event.target !== dialog) return;

    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    const { clientX, clientY } = event;
    if (
      clientX < left ||
      clientX > right ||
      clientY < top ||
      clientY > bottom
    ) {
      dialog.close();
    }
  }

  return (
    <dialog
      id="contact-dialog"
      aria-labelledby="contact-title"
      ref={dialogRef}
      onClick={closeOnBackdrop}
    >
      <button
        className="dialog-close"
        aria-label="Fechar"
        onClick={() => dialogRef.current.close()}
      >
        ×
      </button>
      <p className="eyebrow">Fale com Maysa</p>
      <h2 id="contact-title">Vamos abrir o WhatsApp?</h2>
      <p id="contact-message">{message}</p>
      <p>Você poderá revisar a mensagem antes de enviar.</p>
      <div className="dialog-actions">
        <a
          className="button"
          id="whatsapp-link"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Continuar no WhatsApp ↗
        </a>
      </div>
    </dialog>
  );
}
