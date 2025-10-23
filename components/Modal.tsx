import { ReactNode, useEffect, useRef } from 'react';
import styles from '../styles/Modal.module.css';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
};

export default function Modal({ isOpen, onClose, title, children }: Props) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (e.key === 'Escape') onClose();
        }
        if (isOpen) {
            document.addEventListener('keydown', onKey);
            setTimeout(() => ref.current?.focus(), 0);
        }
        return () => document.removeEventListener('keydown', onKey);
    }, [isOpen, onClose]);

    if (!isOpen) return null;
    return (
        <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label={title || 'Modal'}>
            <div className={styles.modal} tabIndex={-1} ref={ref}>
                <div className={styles.header}>
                    {title && <h3 className={styles.title}>{title}</h3>}
                    <button aria-label="Close modal" className={styles.close} onClick={onClose}>×</button>
                </div>
                <div className={styles.content}>{children}</div>
            </div>
        </div>
    );
}




