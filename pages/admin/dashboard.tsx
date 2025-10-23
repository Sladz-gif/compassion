import AdminLayout from '../../components/AdminLayout';
import styles from '../../styles/AdminDashboard.module.css';
import Link from 'next/link';
import { getAdminData } from '../../utils/adminData';

export default function AdminDashboard() {
    const data = getAdminData();
    return (
        <AdminLayout>
            <div className={styles.grid}>
                <div className={styles.card}>
                    <h3>Donations</h3>
                    <p><strong>{data.donations.length}</strong> total</p>
                    <Link href="/admin/donations">View →</Link>
                </div>
                <div className={styles.card}>
                    <h3>Sponsors</h3>
                    <p><strong>{data.sponsors.length}</strong> total</p>
                    <Link href="/admin/sponsors">View →</Link>
                </div>
                <div className={styles.card}>
                    <h3>Projects (Kanban)</h3>
                    <p><strong>{Object.values(data.kanban.cardsByColumn).reduce((a, b) => a + b.length, 0)}</strong> cards</p>
                    <Link href="/admin/kanban">Open board →</Link>
                </div>
            </div>
        </AdminLayout>
    );
}




