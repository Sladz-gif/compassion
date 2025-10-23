import { safeLocalStorage } from './storage';
import { AdminData, initialAdminData } from './sampleData';

const ADMIN_KEY = 'cg_admin_data_v1';
const AUTH_KEY = 'cg_admin_auth_v1';

export function getAdminData(): AdminData {
    const store = safeLocalStorage<AdminData>(ADMIN_KEY, initialAdminData);
    const data = store.get();
    if (!data || !data.kanban || !data.donations) {
        store.set(initialAdminData);
        return initialAdminData;
    }
    return data;
}

export function setAdminData(data: AdminData) {
    const store = safeLocalStorage<AdminData>(ADMIN_KEY, initialAdminData);
    store.set(data);
}

export function resetAdminData() {
    setAdminData(initialAdminData);
}

export function isAuthed(): boolean {
    if (typeof window === 'undefined') return false;
    try {
        return window.localStorage.getItem(AUTH_KEY) === 'true';
    } catch {
        return false;
    }
}

export function setAuth(value: boolean) {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(AUTH_KEY, value ? 'true' : 'false');
}

export function updatePassword(newPassword: string) {
    const data = getAdminData();
    data.admin.password = newPassword;
    setAdminData(data);
}

export function addDonation(donorName: string, amount: number, method: string) {
    const data = getAdminData();
    const id = `d_${Date.now()}`;
    data.donations.unshift({ id, donorName, amount, method, date: new Date().toISOString(), verified: false });
    setAdminData(data);
}

export function addSponsor(name: string, tier: 'Bronze' | 'Silver' | 'Gold', notes?: string) {
    const data = getAdminData();
    const id = `s_${Date.now()}`;
    data.sponsors.unshift({ id, name, tier, joinedAt: new Date().toISOString(), notes });
    setAdminData(data);
}

export function setKanbanColumns(columns: string[]) {
    const data = getAdminData();
    // Ensure existing cardsByColumn maintains cards; add missing columns and keep order
    const next: Record<string, typeof data.kanban.cardsByColumn[string]> = {};
    columns.forEach((c) => {
        next[c] = data.kanban.cardsByColumn[c] || [];
    });
    data.kanban.columns = columns;
    data.kanban.cardsByColumn = next;
    setAdminData(data);
}

export function setKanbanState(kanban: AdminData['kanban']) {
    const data = getAdminData();
    data.kanban = kanban;
    setAdminData(data);
}

export { ADMIN_KEY, AUTH_KEY };




