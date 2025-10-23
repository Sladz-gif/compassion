import AdminLayout from '../../components/AdminLayout';
import styles from '../../styles/AdminSettings.module.css';
import { AdminData } from '../../utils/sampleData';
import { ADMIN_KEY, getAdminData, resetAdminData, setAdminData, setKanbanColumns } from '../../utils/adminData';
import { downloadJSON, uploadJSON } from '../../utils/storage';
import { useState } from 'react';

export default function SettingsPage() {
    const data = getAdminData();
    const [password, setPassword] = useState(data.admin.password);
    const [columnsStr, setColumnsStr] = useState(data.kanban.columns.join(', '));

    function savePassword() {
        const next = { ...data, admin: { ...data.admin, password } } as AdminData;
        setAdminData(next);
        alert('Password updated (demo only).');
    }

    function saveColumns() {
        const cols = columnsStr.split(',').map(c => c.trim()).filter(Boolean);
        if (!cols.length) return alert('Please enter at least one column');
        setKanbanColumns(cols);
        alert('Columns updated.');
    }

    function exportData() {
        downloadJSON('compassion-ghana-backup.json', getAdminData());
    }

    async function importData(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const incoming = await uploadJSON<AdminData>(file);
            setAdminData(incoming);
            alert('Data imported.');
        } catch (e) {
            alert('Invalid JSON.');
        } finally {
            e.currentTarget.value = '';
        }
    }

    function downloadSnapshot() {
        try {
            const raw: Record<string, unknown> = {};
            for (let i = 0; i < window.localStorage.length; i++) {
                const k = window.localStorage.key(i);
                if (!k) continue;
                raw[k] = JSON.parse(window.localStorage.getItem(k) || 'null');
            }
            downloadJSON('compassion-ghana-backup.json', raw);
        } catch (e) {
            alert('Could not snapshot localStorage');
        }
    }

    function resetDemo() {
        resetAdminData();
        alert('Demo data reset.');
    }

    return (
        <AdminLayout>
            <div className={styles.grid}>
                <section className={styles.card}>
                    <h3>Change Demo Admin Password</h3>
                    <div className={styles.row}>
                        <input value={password} onChange={(e) => setPassword(e.target.value)} aria-label="New password" />
                        <button className={styles.primary} onClick={savePassword}>Save</button>
                    </div>
                </section>

                <section className={styles.card}>
                    <h3>Kanban Columns</h3>
                    <p>Comma separated, order preserved.</p>
                    <div className={styles.row}>
                        <input value={columnsStr} onChange={(e) => setColumnsStr(e.target.value)} aria-label="Columns" />
                        <button onClick={saveColumns}>Save</button>
                    </div>
                </section>

                <section className={styles.card}>
                    <h3>Export / Import JSON</h3>
                    <div className={styles.row}>
                        <button onClick={exportData}>Export admin data</button>
                        <label className={styles.uploadBtn}>
                            Import
                            <input type="file" accept="application/json" onChange={importData} />
                        </label>
                    </div>
                </section>

                <section className={styles.card}>
                    <h3>Project Snapshot</h3>
                    <button onClick={downloadSnapshot}>Download Project Snapshot</button>
                </section>

                <section className={styles.card}>
                    <h3>Reset Demo Data</h3>
                    <button className={styles.danger} onClick={resetDemo}>Reset</button>
                </section>
            </div>
        </AdminLayout>
    );
}




