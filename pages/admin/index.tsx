import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import styles from '../../styles/AdminLogin.module.css';
import { getAdminData, setAuth } from '../../utils/adminData';

export default function AdminLogin() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        const { admin } = getAdminData();
        if (username === admin.username && password === admin.password) {
            setAuth(true);
            router.replace('/admin/dashboard');
        } else {
            setError('Invalid credentials');
        }
    }

    return (
        <Layout title="Admin Login">
            <section className="container">
                <h1>Admin Login</h1>
                <p><strong>Username:</strong> admin <strong>Password:</strong> 12345678</p>
                <form className={styles.form} onSubmit={handleLogin} aria-label="Admin login form">
                    <label className={styles.block}><span>Username</span><input value={username} onChange={(e) => setUsername(e.target.value)} required /></label>
                    <label className={styles.block}><span>Password</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
                    {error && <div className={styles.error} role="alert">{error}</div>}
                    <button className={styles.loginBtn}>Login</button>
                </form>
            </section>
        </Layout>
    );
}




