import { useEffect } from 'react';
import styles from '../styles/Toast.module.css';

type Props = { message: string; open: boolean; onClose: () => void };

export default function Toast({ message, open, onClose }: Props) {
    useEffect(() => {
        if (!open) return;
        const t = setTimeout(onClose, 2500);
        return () => clearTimeout(t);
    }, [open, onClose]);
    if (!open) return null;
    return (
        <div role="status" className={styles.toast} aria-live="polite">{message}</div>
    );
}




