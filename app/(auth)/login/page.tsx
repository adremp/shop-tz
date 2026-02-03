import LoginForm from '@/components/LoginForm/LoginForm';

import styles from './page.module.scss';

export default function LoginPage() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.card}>
          <div className={styles.header}>
            <p className={styles.eyebrow}>Welcome back</p>
            <h1 className={styles.title}>Sign in to your account</h1>
            <p className={styles.subtitle}>
              Enter your DummyJSON credentials to access the catalog.
            </p>
          </div>
          <LoginForm />
        </div>
      </div>
    </section>
  );
}
