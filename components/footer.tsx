import { site } from '@/content/site';
import styles from './footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`shell ${styles.inner}`}>
        <p className={styles.note}>
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
