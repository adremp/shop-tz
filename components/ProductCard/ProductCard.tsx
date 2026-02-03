import Image from 'next/image';

import AddToCartButton from '@/components/AddToCartButton/AddToCartButton';
import type { Product } from '@/lib/types';

import styles from './ProductCard.module.scss';

type ProductCardProps = {
  product: Product;
  showAddToCart: boolean;
};

export default function ProductCard({ product, showAddToCart }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
          className={styles.image}
        />
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.category}>{product.category}</span>
          <span className={styles.price}>${product.price}</span>
        </div>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.description}>{product.description}</p>
        <AddToCartButton show={showAddToCart} />
      </div>
    </article>
  );
}
