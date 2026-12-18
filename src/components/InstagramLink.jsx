import { instagramUrl } from '../links';

export default function InstagramLink() {
  return (
    <a className="social" href={instagramUrl} target="_blank" rel="noopener noreferrer"
      aria-label="Instagram de Finanças de Pais para Filhos">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="6" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
      </svg>
    </a>
  );
}
