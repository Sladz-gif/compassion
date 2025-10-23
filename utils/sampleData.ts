export type Donation = { id: string; donorName: string; amount: number; method: string; date: string; verified: boolean };
export type Sponsor = { id: string; name: string; tier: 'Bronze' | 'Silver' | 'Gold'; joinedAt: string; notes?: string };
export type Intern = { id: string; name: string; role: string; startDate: string };

export type ChecklistItem = { id: string; text: string; done: boolean };
export type Comment = { id: string; author: string; text: string; createdAt: string };
export type KanbanCard = {
    id: string;
    title: string;
    description: string;
    assignee?: string;
    priority: 'low' | 'med' | 'high';
    dueDate?: string;
    labels: string[];
    attachments: string[]; // image filenames
    checklist: ChecklistItem[];
    comments: Comment[];
    archived?: boolean;
};
export type KanbanState = {
    columns: string[];
    cardsByColumn: Record<string, KanbanCard[]>;
};

export const sampleDonations: Donation[] = [
    { id: 'd1', donorName: 'Ama K.', amount: 100, method: 'Simulated', date: new Date().toISOString(), verified: true },
    { id: 'd2', donorName: 'Kojo M.', amount: 50, method: 'Simulated', date: new Date().toISOString(), verified: false },
    { id: 'd3', donorName: 'Yaw A.', amount: 200, method: 'Simulated', date: new Date().toISOString(), verified: true }
];

export const sampleSponsors: Sponsor[] = [
    { id: 's1', name: 'Abena Adjei', tier: 'Gold', joinedAt: new Date().toISOString(), notes: 'Focus on education' },
    { id: 's2', name: 'Kofi Mensah', tier: 'Silver', joinedAt: new Date().toISOString() }
];

export const sampleInterns: Intern[] = [
    { id: 'i1', name: 'Efua O.', role: 'Program Assistant', startDate: new Date().toISOString() },
    { id: 'i2', name: 'Kwesi B.', role: 'Community Outreach', startDate: new Date().toISOString() }
];

export const sampleKanban: KanbanState = {
    columns: ['Backlog', 'To Do', 'In Progress', 'Review', 'Done'],
    cardsByColumn: {
        Backlog: [
            { id: 'k1', title: 'School supplies drive', description: 'Organize donations of books and stationery', assignee: 'Ama', priority: 'med', dueDate: '', labels: ['Education'], attachments: [], checklist: [], comments: [] }
        ],
        'To Do': [
            { id: 'k2', title: 'Health screening day', description: 'Partner clinic for check-ups', assignee: 'Kojo', priority: 'high', dueDate: '', labels: ['Health'], attachments: [], checklist: [], comments: [] }
        ],
        'In Progress': [],
        Review: [],
        Done: []
    }
};

export const defaultAdmin = { username: 'admin', password: '12345678' };

export type AdminData = {
    donations: Donation[];
    sponsors: Sponsor[];
    interns: Intern[];
    kanban: KanbanState;
    admin: { username: string; password: string };
};

export const initialAdminData: AdminData = {
    donations: sampleDonations,
    sponsors: sampleSponsors,
    interns: sampleInterns,
    kanban: sampleKanban,
    admin: defaultAdmin
};




