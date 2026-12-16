import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { getWhatsAppContact } from '../contact';

const ContactContext = createContext(null);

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
  const openContact = (topic) => setContact(getWhatsAppContact(topic));
  return (
    <ContactContext.Provider value={openContact}>
      {children}
      <ContactDialog contact={contact} />
    </ContactContext.Provider>
  );
}

function ContactDialog({ contact }) {
  const dialogRef = useRef(null);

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
      <p id="contact-message">{contact?.message}</p>
      <p>Você poderá revisar a mensagem antes de enviar.</p>
      <div className="dialog-actions">
        <a
          className="button"
          id="whatsapp-link"
          href={contact?.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Continuar no WhatsApp ↗
        </a>
      </div>
    </dialog>
  );
}
