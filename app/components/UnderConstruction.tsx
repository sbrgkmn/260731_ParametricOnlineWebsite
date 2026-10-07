import { GenerativeBackground } from "./GenerativeBackground";
import { siteConfig } from "../lib/site";

const socialLinks = [
  { label: "YouTube", href: siteConfig.youtubeUrl },
  { label: "Discord", href: siteConfig.discordUrl },
  { label: "Instagram", href: siteConfig.instagramUrl },
] as const;

export function UnderConstruction() {
  const messageHref = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    "Message from Parametric Online",
  )}`;

  return (
    <main className="construction-page" id="main-content">
      <div className="construction-grid" aria-hidden="true" />
      <div className="construction-art" aria-hidden="true">
        <GenerativeBackground />
      </div>

      <header className="construction-header">
        <a className="construction-wordmark" href="/" aria-label="Parametric Online home">
          <img
            className="construction-logo"
            src="/parametric-youtube-logo.jpg"
            alt=""
            width="900"
            height="900"
          />
          <span>
            PARAMETRIC
            <br />
            ONLINE
          </span>
        </a>
        <span className="construction-status">
          <i aria-hidden="true" /> Site update in progress
        </span>
      </header>

      <section className="construction-content" aria-labelledby="construction-title">
        <p className="construction-kicker">A new platform is taking shape</p>
        <h1 id="construction-title">
          Under
          <br />
          construction<span>.</span>
        </h1>
        <p className="construction-copy">
          We’re rebuilding Parametric Online into a sharper home for computational
          design tutorials, tools, and working files. Follow along while we prepare
          the next release.
        </p>

        <div className="construction-actions">
          <a className="construction-message" href={messageHref}>
            Send a message <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="construction-footer">
        <nav aria-label="Social links">
          {socialLinks.map((link, index) => (
            <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
              <span>0{index + 1}</span>
              {link.label}
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </nav>
        <p>© {new Date().getFullYear()} Parametric Online</p>
      </footer>
    </main>
  );
}
