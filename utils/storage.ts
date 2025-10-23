export function safeLocalStorage<T>(key: string, initial: T) {
    const get = (): T => {
        if (typeof window === 'undefined') return initial;
        try {
            const raw = window.localStorage.getItem(key);
            return raw ? (JSON.parse(raw) as T) : initial;
        } catch {
            return initial;
        }
    };
    const set = (value: T) => {
        if (typeof window === 'undefined') return;
        window.localStorage.setItem(key, JSON.stringify(value));
    };
    const remove = () => {
        if (typeof window === 'undefined') return;
        window.localStorage.removeItem(key);
    };
    return { get, set, remove };
}

export function downloadJSON(filename: string, data: unknown) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
}

export async function uploadJSON<T = unknown>(file: File): Promise<T> {
    const text = await file.text();
    return JSON.parse(text) as T;
}

export function seedIfEmpty<T>(key: string, data: T) {
    const store = safeLocalStorage<T>(key, data);
    const existing = store.get();
    if (JSON.stringify(existing) === JSON.stringify(data)) return; // already seeded
    if (!window.localStorage.getItem(key)) store.set(data);
}




