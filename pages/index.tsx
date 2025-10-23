import Link from 'next/link';
import Layout from '../components/Layout';
import styles from '../styles/Home.module.css';
import { useEffect, useState } from 'react';

function Counter({ end, label }: { end: number; label: string }) {
    const [val, setVal] = useState(0);
    useEffect(() => {
        let start = 0;
        const duration = 1200;
        const t0 = performance.now();
        const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const v = Math.round(start + (end - start) * eased);
            setVal(v);
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, [end]);
    return (
        <div className={styles.counterBox}>
            <div className={styles.counterVal}>{val.toLocaleString()}</div>
            <div className={styles.counterLabel}>{label}</div>
        </div>
    );
}

export default function HomePage() {
    return (
        <Layout>
            <section className={styles.hero}>
                <div className={styles.heroImgWrap}>
                    {/* Using standard img to avoid Next image optimization errors with placeholder assets */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/assets/hero_pic.jpg" alt="Smiling children in Ghana" className={styles.heroImg} />
                </div>
                <div className={styles.heroContent}>
                    <h1>Compassion Ghana — Empowering children through local church partnerships</h1>
                    <p>Together with local churches, we invest in education, health, and protection so every child can thrive.</p>
                    <div className={styles.heroActions}>
                        <Link href="/donate" className={styles.primaryBtn} aria-label="Donate now">Donate</Link>
                        <Link href="#mission" className={styles.secondaryBtn} aria-label="Learn more">Learn More</Link>
                    </div>
                </div>
            </section>

            <section id="mission" className="container">
                <div className={styles.sectionHead}>
                    <h2>Our Mission</h2>
                    <p>We partner with churches and communities to release children from poverty in Jesus’ name, supporting their education, health, and whole-person development.</p>
                </div>
            </section>

            <section className={`container ${styles.programs}`}>
                <h3>Programs</h3>
                <div className={styles.gridCards}>
                    {[
                        { t: 'Education', d: 'Tutoring, school supplies, and mentorship' },
                        { t: 'Health & Nutrition', d: 'Check-ups, vitamins, and meals' },
                        { t: 'Youth Development', d: 'Leadership, skills, and career guidance' },
                        { t: 'Child Protection', d: 'Safe spaces and advocacy' }
                    ].map((c) => (
                        <article key={c.t} className={styles.card}>
                            <h4>{c.t}</h4>
                            <p>{c.d}</p>
                            <Link className={styles.readMore} href="/programs" aria-label={`Read more about ${c.t}`}>Read more →</Link>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.impact}>
                <div className="container">
                    <h3>Our Impact</h3>
                    <div className={styles.counters}>
                        <Counter end={1200} label="Children supported" />
                        <Counter end={75} label="Church partners" />
                        <Counter end={43} label="Communities served" />
                    </div>
                </div>
            </section>

            <section className={`container ${styles.stories}`}>
                <h3>Stories of Hope</h3>
                <div className={styles.gridStories}>
                    {[
                        { img: '/assets/ama.jpg', title: 'Ama pursues her dream to be a nurse' },
                        { img: '/assets/kofi.jpg', title: 'Kofi excels in school with tutoring' },
                        { img: '/assets/hero_pic.jpg', title: 'Community health day saves lives' }
                    ].map((s) => (
                        <article key={s.title} className={styles.storyCard}>
                            <div className={styles.storyImgWrap}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={s.img} alt={s.title} className={styles.storyImg} />
                            </div>
                            <h4>{s.title}</h4>
                            <Link href="/donate" aria-label="Donate from story">Support a child →</Link>
                        </article>
                    ))}
                </div>
            </section>
        </Layout>
    );
}

