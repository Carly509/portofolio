import Link from 'next/link';

import Portrait from '@/components/portrait';
import { site } from '@/content/site';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={`shell ${styles.page}`}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroContent}>
          <p className={`label ${styles.eyebrow}`}>
            Carly Tesnor · Software engineer · <b>7+ years</b>
          </p>

          {/* Two channels, converging into register. The thesis of the site. */}
          <h1
            id="home-title"
            className={`glitch ${styles.name}`}
            data-cursor="Home"
          >
            <span>I build <em>useful</em></span>
            <span>software for</span>
            <span>complicated problems.</span>
          </h1>

          <div className={styles.intro}>
            <p>
              From web, mobile and AI products to healthcare data pipelines, I
              turn <strong>complex systems and product constraints</strong> into
              things people can use.
            </p>
          </div>

          <div className={styles.actions}>
            <Link
              href="/work"
              className={styles.primary}
              data-cursor="See all"
            >
              <span>View selected work</span>
            </Link>
            <a
              href={`mailto:${site.email}`}
              className={styles.emailLink}
              data-cursor="Write to me"
            >
              {site.email} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className={styles.portraitSlot}>
          <Portrait />
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <p className={`label ${styles.contactLabel}`}>
          Have a complicated problem?
        </p>
        <h2 id="contact-title" className={styles.contactTitle}>
          <a
            href={`mailto:${site.email}`}
            className={styles.contactLink}
            data-cursor="Write to me"
          >
            <span>
              Let’s build
              <br />
              <em>what’s next.</em>
            </span>
            <span className={styles.contactArrow} aria-hidden="true">
              ↗
            </span>
          </a>
        </h2>
      </section>
    </div>
  );
}
