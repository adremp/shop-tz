import type { SessionUser } from '@/lib/types';

import styles from './Footer.module.scss';

type FooterProps = {
  user: SessionUser | null;
};

export default function Footer({ user }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <span>{year}</span>
        {user ? <span>Logged as {user.email}</span> : null}
      </div>
    </footer>
  );
}
