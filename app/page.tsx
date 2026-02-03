import ProductCard from '@/components/ProductCard/ProductCard';
import Notification from '@/components/Notification/Notification';
import { getSession } from '@/lib/auth';
import { getProducts } from '@/lib/products';

import styles from './page.module.scss';

export default async function HomePage() {
  const session = await getSession();
  const { products, error } = await getProducts(12);

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>DummyJSON storefront</p>
            <h1 className={styles.title}>Explore the newest arrivals.</h1>
            <p className={styles.subtitle}>Explore products powered by DummyJSON.</p>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Status</span>
            <span className={styles.statValue}>{session ? 'Logged in' : 'Guest mode'}</span>
          </div>
        </div>

        {error ? <Notification variant="error" message={error} /> : null}

        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} showAddToCart={!!session} />
          ))}
        </div>
      </div>
    </section>
  );
}
