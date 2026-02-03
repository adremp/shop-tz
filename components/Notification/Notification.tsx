import styles from './Notification.module.scss';

type NotificationProps = {
  message: string;
  variant?: 'error' | 'info' | 'success';
};

export default function Notification({ message, variant = 'info' }: NotificationProps) {
  return (
    <div className={`${styles.notification} ${styles[variant]}`} role="status">
      {message}
    </div>
  );
}
