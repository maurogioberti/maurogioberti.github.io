import { AskMauroLauncher } from './ask-mauro/AskMauroLauncher';
import { Footer } from './Footer';
import { Header } from './Header';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-layout">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content" className="site-main">{children}</main>
      <Footer />
      <AskMauroLauncher />
    </div>
  );
}
