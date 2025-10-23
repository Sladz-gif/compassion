import AdminLayout from '../../components/AdminLayout';
import styles from '../../styles/AdminTables.module.css';
import { getAdminData } from '../../utils/adminData';

export default function SponsorsPage() {
    const data = getAdminData();
    return (
        <AdminLayout>
            <h2>Sponsors</h2>
            <div className={styles.tableWrap}>
                <table className={styles.table}>
                    <thead>
                        <tr><th>Name</th><th>Tier</th><th>Joined</th><th>Notes</th></tr>
                    </thead>
                    <tbody>
                        {data.sponsors.map(s => (
                            <tr key={s.id}>
                                <td>{s.name}</td>
                                <td>{s.tier}</td>
                                <td>{new Date(s.joinedAt).toLocaleDateString()}</td>
                                <td>{s.notes || '-'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}




