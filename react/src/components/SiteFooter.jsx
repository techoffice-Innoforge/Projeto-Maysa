import Brand from './Brand';
import { instagramUrl } from '../links';

export default function SiteFooter({ bookPage }) {
  return (
    <footer>
      <div className="wrap footer">
        <Brand />
        {bookPage ? (
          <>
            <p>Maysa Lima · Mentora financeira e coautora</p>
            <a href="index.html#contato">Vamos conversar ↗</a>
          </>
        ) : (
          <>
            <p>
              Maysa Lima · Educação financeira
              <br />
              Fortaleza, Ceará · Atendimento online
            </p>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram ↗
            </a>
          </>
        )}
      </div>
    </footer>
  );
}
