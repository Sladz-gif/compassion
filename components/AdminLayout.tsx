import Link from 'next/link';
import { ReactNode, useEffect, useState } from 'react';
import styles from '../styles/AdminLayout.module.css';
import { isAuthed, setAuth } from '../utils/adminData';
import { useRouter } from 'next/router';

type Props = { title?: string; children: ReactNode };

const links = [
    { href: '/admin/dashboard', label: 'Dashboard' },
    { href: '/admin/kanban', label: 'Projects (Kanban)' },
    { href: '/admin/donations', label: 'Donations' },
    { href: '/admin/sponsors', label: 'Sponsors' },
    { href: '/admin/settings', label: 'Settings' }
];

export default function AdminLayout({ children }: Props) {
    const router = useRouter();
    const [sideOpen, setSideOpen] = useState(false);
    useEffect(() => {
        if (!isAuthed()) router.replace('/admin');
    }, [router]);
    useEffect(() => { setSideOpen(false); }, [router.pathname]);

    return (
        <div className={styles.wrap}>
            <aside className={`${styles.sidebar} ${sideOpen ? styles.open : ''}`} aria-label="Admin sidebar">
                <div className={styles.brand}>Compassion Ghana</div>
                <nav className={styles.nav}>
                    {links.map((l) => (
                        <Link key={l.href} href={l.href} className={router.pathname === l.href ? styles.active : ''}>{l.label}</Link>
                    ))}
                </nav>
                <div className={styles.sidebarFoot}>
                    <button aria-label="Logout" className={styles.logout} onClick={() => { setAuth(false); router.replace('/admin'); }}>Logout</button>
                </div>
            </aside>
            <div className={styles.content}>
                <div className={styles.topbar}>
                    <button className={styles.aHamburger} aria-label="Toggle admin navigation" aria-expanded={sideOpen} onClick={() => setSideOpen(!sideOpen)}>
                        <span className={styles.aHamburgerBars} aria-hidden="true"></span>
                        Menu
                    </button>
                    <button className={styles.createBtn} onClick={() => router.push('/admin/kanban')}>+ Create Project</button>
                </div>
                <div className={styles.inner}>{children}</div>
            </div>
            <div className={`${styles.overlay} ${sideOpen ? styles.overlayOpen : ''}`} onClick={() => setSideOpen(false)} aria-hidden={!sideOpen}></div>
        </div>
    );
}

