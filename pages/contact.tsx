import { useState } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/Contact.module.css';
import Toast from '../components/Toast';

export default function ContactPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [open, setOpen] = useState(false);

    function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!name || !email || !message) return alert('Please fill all fields');
        setOpen(true);
        setName(''); setEmail(''); setMessage('');
    }

    return (
        <Layout title="Contact">
            <section className="container">
                <h1>Contact Us</h1>
                <p>We would love to hear from you. Our team will get back within 2-3 days.</p>
                <form className={styles.form} onSubmit={onSubmit} aria-label="Contact form">
                    <label className={styles.block}><span>Name</span><input value={name} onChange={(e) => setName(e.target.value)} required /></label>
                    <label className={styles.block}><span>Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
                    <label className={styles.block}><span>Message</span><textarea value={message} onChange={(e) => setMessage(e.target.value)} required rows={5} /></label>
                    <button className={styles.submit}>Send message</button>
                </form>
            </section>
            <Toast message="Message sent! We'll reply soon." open={open} onClose={() => setOpen(false)} />
        </Layout>
    );
}




