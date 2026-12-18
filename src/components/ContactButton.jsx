import { getWhatsAppContact } from '../contact';

export function ContactButton({ topic, children, ...props }) {
  return (
    <a
      {...props}
      href={getWhatsAppContact(topic).url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
