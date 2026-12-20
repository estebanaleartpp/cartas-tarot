import ChatGPTButton from '@/components/ChatGPTButton'
import ConsentButton from '@/components/consent/ConsentButton'
import Icon from '@/components/icons/Icon'
import { deployLabel } from '@/lib/deploy'
import { POWERED_BY, SISTER_SITE } from '@/lib/site'

const COLUMNS = [
  { title: 'Tarot online', links: [['/#tirada', 'Tirada de tarot gratis'], ['/tarot-del-amor', 'Tarot del amor'], ['/tarot-del-trabajo', 'Tarot del trabajo'], ['/tarot-si-o-no', 'Tarot sí o no']] },
  { title: 'Descubre más', links: [['/lectura-de-tarot-online', 'Lectura de tarot online'], ['/#cartas', 'Significado de las cartas'], ['/#baraja', 'Baraja española'], ['/#guias', 'Aprender tarot']] },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="brand" href="/">
              <span className="brand-mark"><Icon name="spark" /></span>
              <span className="brand-name">Cartas Tarot<small>El lenguaje de los símbolos</small></span>
            </a>
            <p>Un espacio para explorar el tarot, comprender sus símbolos y encontrar nuevas perspectivas.</p>
            <ChatGPTButton origin="footer" className="btn-ghost footer-chatgpt" />
          </div>
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h4>{column.title}</h4>
              {column.links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            </div>
          ))}
        </div>
        <p className="footer-sister">
          Más tiradas de tarot y baraja española en <a href={SISTER_SITE.url}>{SISTER_SITE.name}</a>
        </p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} cartas-tarot.com · Actualizado el {deployLabel}</span>
          <span>Lecturas simbólicas para reflexión y entretenimiento. No sustituyen asesoramiento profesional.</span>
          <nav className="footer-legal" aria-label="Información legal">
            <a href="/aviso-legal">Aviso legal</a>
            <a href="/politica-de-privacidad">Privacidad</a>
            <a href="/politica-de-cookies">Cookies</a>
            <ConsentButton />
          </nav>
        </div>
        <p className="footer-powered">
          Potenciado por{' '}
          {POWERED_BY.map((site, i) => (
            <span key={site.url}>
              {i > 0 && ' y '}
              <a href={site.url} target="_blank" rel="noopener noreferrer">{site.name}</a>
            </span>
          ))}
        </p>
      </div>
    </footer>
  )
}
