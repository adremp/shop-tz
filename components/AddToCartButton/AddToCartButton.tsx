'use client';

import { useAuthStore } from '@/store/authStore';

import styles from './AddToCartButton.module.scss';

type AddToCartButtonProps = {
  show: boolean;
};

export default function AddToCartButton({ show }: AddToCartButtonProps) {
  const user = useAuthStore((state) => state.user);

  if (!show) {
    return null;
  }

  const title = user ? `Logged in as ${user.email}` : 'Login required';

  return (
    <button className={styles.button} title={title} type="button">
      Add to cart
    </button>
  );
}
