import AdminLayout from '../../components/AdminLayout';
import styles from '../../styles/AdminTables.module.css';
import { getAdminData, setAdminData } from '../../utils/adminData';

export default function DonationsPage() {
    const data = getAdminData();
    function toggleVerified(id: string) {
        const next = { ...data, donations: data.donations.map(d => d.id === id ? { ...d, verified: !d.verified } : d) };
        setAdminData(next);
    }
    return (
        <AdminLayout>
            <h2>Donations</h2>
            <div className={styles.tableWrap}>
                <table className={styles.table}>
                    <thead>
                        <tr><th>Donor</th><th>Amount</th><th>Method</th><th>Date</th><th>Verified</th></tr>
                    </thead>
                    <tbody>
                        {getAdminData().donations.map(d => (
                            <tr key={d.id}>
                                <td>{d.donorName}</td>
                                <td>GHS {d.amount}</td>
                                <td>{d.method}</td>
                                <td>{new Date(d.date).toLocaleString()}</td>
                                <td><input type="checkbox" aria-label="Toggle verified" checked={d.verified} onChange={() => toggleVerified(d.id)} /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}




