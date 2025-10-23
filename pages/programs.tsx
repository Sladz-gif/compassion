import Layout from '../components/Layout';
import styles from '../styles/Programs.module.css';
import Link from 'next/link';

const items = [
    { title: 'Education', desc: 'Tutoring, school fees, books, and mentorship.' },
    { title: 'Health & Nutrition', desc: 'Screenings, meals, vitamins, and hygiene.' },
    { title: 'Youth Development', desc: 'Leadership, vocational skills, and internships.' },
    { title: 'Child Protection', desc: 'Safe spaces, awareness, and advocacy.' }
];

export default function ProgramsPage() {
    return (
        <Layout title="Programs">
            <section className="container">
                <h1>Our Programs</h1>
                <p>Designed with local churches to address the holistic needs of children and youth.</p>
                <div className={styles.grid}>
                    {items.map((i) => (
                        <article key={i.title} className={styles.card}>
                            <h3>{i.title}</h3>
                            <p>{i.desc}</p>
                            <Link href="/donate" className={styles.readMore}>Support this program →</Link>
                        </article>
                    ))}
                </div>
            </section>
        </Layout>
    );
}




