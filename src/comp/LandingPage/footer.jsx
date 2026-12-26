/* global __LAST_UPDATED__ */
import { Footer } from '../../assets/styles';

const links = [
  { label: 'Email', url: 'mailto:adebesinaramide@gmail.com' },
  { label: 'GitHub', url: 'https://github.com/Adebesin-Aramide' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/aramide-adebesin/' },
  { label: 'Twitter', url: 'https://x.com/hara__myde' },
  { label: 'CV', url: 'https://drive.google.com/file/d/1zfo1qMiF0SwVEHC4IYKH-d2EmVARPGu3/view?usp=sharing' },
];

const lastUpdated = new Date(__LAST_UPDATED__).toLocaleDateString('en-GB', {
  month: 'long',
  year: 'numeric',
});

const FooterComponent = () => {
  return (
    <Footer>
      <div className="footer-inner">
        <p className="footer-name">Aramide Adebesin</p>

        <nav className="footer-links" aria-label="Footer links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.url.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="footer-meta">
          &copy; {new Date().getFullYear()} Aramide Adebesin &middot; Last updated {lastUpdated}
        </p>
      </div>
    </Footer>
  );
};

export default FooterComponent;