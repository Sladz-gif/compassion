import { ReactNode, useState } from 'react';
import styles from '../styles/Tooltip.module.css';

type Props = { label: string; children: ReactNode };

export default function Tooltip({ label, children }: Props) {
    const [open, setOpen] = useState(false);
    return (
        <span className={styles.wrap} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
            {children}
            {open && <span role="tooltip" className={styles.tip}>{label}</span>}
        </span>
    );
}




