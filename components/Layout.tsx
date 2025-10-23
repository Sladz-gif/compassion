import Head from 'next/head';
import Link from 'next/link';
import { ReactNode, useEffect, useState } from 'react';
import styles from '../styles/Layout.module.css';
import { useRouter } from 'next/router';

type Props = { children: ReactNode; title?: string };

export default function Layout({ children, title }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const router = useRouter();
    useEffect(() => { setMenuOpen(false); }, [router.pathname]);
    return (
        <div className={styles.shell}>
            <Head>
                <title>{title ? `${title} | Compassion Ghana` : 'Compassion Ghana'}</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content="Compassion Ghana — Empowering children through local church partnerships" />
            </Head>
            <header className={styles.header}>
                <div className="container">
                    <div className={styles.navBar}>
                        <Link href="/"><span className={styles.logo} aria-label="Compassion Ghana home">Compassion Ghana</span></Link>
                        <button
                            className={styles.hamburger}
                            aria-label="Toggle menu"
                            aria-expanded={menuOpen}
                            aria-controls="main-nav"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <span className={styles.hamburgerBars} aria-hidden="true"></span>
                            Menu
                        </button>
                        <nav id="main-nav" className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="Main navigation">
                            <Link href="/programs">Programs</Link>
                            <Link href="/donate">Donate</Link>
                            <Link href="/contact">Contact</Link>
                            <Link href="/admin" className={styles.adminLink}>Admin</Link>
                        </nav>
                    </div>
                </div>
            </header>
            <main className={styles.main}>{children}</main>
            <footer className={styles.footer}>
                <div className="container">
                    <div className={styles.footerGrid}>
                        <div>
                            <div className={styles.logoFoot}>Compassion Ghana</div>
                            <p>Empowering children through local church partnerships.</p>
                        </div>
                        <div>
                            <h4>Contact</h4>
                            <p>No 8 Avocado Street, Papao Junction</p>
                            <p>Phone: 020 264 2506</p>
                            <p>Email: hello@compassionghana.org</p>
                        </div>
                        <div>
                            <h4>Follow</h4>
                            <div className={styles.socials}>
                                <a href="#" aria-label="Facebook">Fb</a>
                                <a href="#" aria-label="Twitter">Tw</a>
                                <a href="#" aria-label="Instagram">Ig</a>
                            </div>
                        </div>
                    </div>
                    <div className={styles.copy}>© {new Date().getFullYear()} Compassion Ghana. All rights reserved.</div>
                </div>
            </footer>
        </div>
    );
}

