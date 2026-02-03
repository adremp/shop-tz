import Link from 'next/link';

import { logoutAction } from '@/app/actions/auth';
import type { SessionUser } from '@/lib/types';

import styles from './Header.module.scss';

type HeaderProps = {
  user: SessionUser | null;
};

export default function Header({ user }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={`${styles.inner} container`}>
        <Link className={styles.brand} href="/">
          ShopTZ
        </Link>
        <nav className={styles.nav}>
          {user ? (
            <div className={styles.userBlock}>
              <span className={styles.userName}>
                {user.firstName} {user.lastName}
              </span>
              <form action={logoutAction}>
                <button className={styles.logout} type="submit">
                  Logout
                </button>
              </form>
            </div>
          ) : (
            <Link className={styles.login} href="/login">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
