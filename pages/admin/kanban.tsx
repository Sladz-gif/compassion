import { DragDropContext, Draggable, Droppable, DropResult } from 'react-beautiful-dnd';
import AdminLayout from '../../components/AdminLayout';
import styles from '../../styles/Kanban.module.css';
import { getAdminData, setKanbanState } from '../../utils/adminData';
import { useEffect, useState } from 'react';
import Modal from '../../components/Modal';
import Tooltip from '../../components/Tooltip';
import { KanbanCard } from '../../utils/sampleData';

type EditorState = Partial<KanbanCard> & { column?: string };

export default function KanbanPage() {
    const initial = getAdminData().kanban;
    const [columns, setColumns] = useState(initial.columns);
    const [cardsByColumn, setCardsByColumn] = useState(initial.cardsByColumn);
    const [editorOpen, setEditorOpen] = useState(false);
    const [editor, setEditor] = useState<EditorState>({});

    useEffect(() => {
        setKanbanState({ columns, cardsByColumn });
    }, [columns, cardsByColumn]);

    function onDragEnd(result: DropResult) {
        const { source, destination } = result;
        if (!destination) return;
        if (source.droppableId === destination.droppableId && source.index === destination.index) return;
        const srcArr = Array.from(cardsByColumn[source.droppableId]);
        const [moved] = srcArr.splice(source.index, 1);
        const dstArr = Array.from(cardsByColumn[destination.droppableId]);
        dstArr.splice(destination.index, 0, moved);
        setCardsByColumn({ ...cardsByColumn, [source.droppableId]: srcArr, [destination.droppableId]: dstArr });
    }

    function openNew(column: string) {
        setEditor({ id: `k_${Date.now()}`, title: '', description: '', assignee: '', priority: 'low', dueDate: '', labels: [], attachments: [], checklist: [], comments: [], column });
        setEditorOpen(true);
    }

    function openEdit(column: string, card: KanbanCard) {
        setEditor({ ...card, column });
        setEditorOpen(true);
    }

    function saveCard() {
        if (!editor.column || !editor.id || !editor.title) return;
        const col = editor.column;
        const list = cardsByColumn[col];
        const existingIdx = list.findIndex((c) => c.id === editor.id);
        const card: KanbanCard = {
            id: editor.id as string,
            title: editor.title as string,
            description: (editor.description as string) || '',
            assignee: editor.assignee as string | undefined,
            priority: (editor.priority as KanbanCard['priority']) || 'low',
            dueDate: editor.dueDate as string | undefined,
            labels: (editor.labels as string[]) || [],
            attachments: (editor.attachments as string[]) || [],
            checklist: (editor.checklist as any) || [],
            comments: (editor.comments as any) || [],
            archived: false
        };
        if (existingIdx >= 0) {
            const next = Array.from(list);
            next[existingIdx] = card;
            setCardsByColumn({ ...cardsByColumn, [col]: next });
        } else {
            setCardsByColumn({ ...cardsByColumn, [col]: [...list, card] });
        }
        setEditorOpen(false);
    }

    function deleteCard(column: string, id: string) {
        const list = cardsByColumn[column].filter((c) => c.id !== id);
        setCardsByColumn({ ...cardsByColumn, [column]: list });
    }

    function archiveCard(column: string, id: string) {
        const list = cardsByColumn[column].map((c) => (c.id === id ? { ...c, archived: true } : c));
        setCardsByColumn({ ...cardsByColumn, [column]: list });
    }

    return (
        <AdminLayout>
            <DragDropContext onDragEnd={onDragEnd}>
                <div className={styles.board}>
                    {columns.map((col) => (
                        <div key={col} className={styles.column}>
                            <div className={styles.colHead}>
                                <h4>{col}</h4>
                                <button className={styles.add} onClick={() => openNew(col)} aria-label={`Add card to ${col}`}>+ Add</button>
                            </div>
                            <Droppable droppableId={col}>
                                {(provided, snapshot) => (
                                    <div ref={provided.innerRef} {...provided.droppableProps} className={`${styles.droppable} ${snapshot.isDraggingOver ? styles.dragOver : ''}`}>
                                        {cardsByColumn[col].filter(c => !c.archived).map((card, idx) => (
                                            <Draggable key={card.id} draggableId={card.id} index={idx}>
                                                {(prov, snap) => (
                                                    <div ref={prov.innerRef} {...prov.draggableProps} {...prov.dragHandleProps} className={`${styles.card} ${snap.isDragging ? styles.dragging : ''}`}>
                                                        <div className={styles.cardRow}>
                                                            <strong>{card.title}</strong>
                                                            <div className={styles.actions}>
                                                                <button onClick={() => openEdit(col, card)} aria-label="Edit">✎</button>
                                                                <Tooltip label="Archive card"><button onClick={() => archiveCard(col, card.id)} aria-label="Archive">⧉</button></Tooltip>
                                                                <Tooltip label="Delete card"><button onClick={() => deleteCard(col, card.id)} aria-label="Delete">🗑</button></Tooltip>
                                                            </div>
                                                        </div>
                                                        <div className={styles.meta}><span className={`${styles.tag} ${styles[card.priority]}`}>{card.priority}</span>{card.assignee && <span className={styles.assignee}>{card.assignee}</span>}</div>
                                                        {card.description && <p className={styles.desc}>{card.description}</p>}
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>
                        </div>
                    ))}
                </div>
            </DragDropContext>

            <Modal isOpen={editorOpen} onClose={() => setEditorOpen(false)} title="Card Details">
                <div className={styles.formGrid}>
                    <label className={styles.block}><span>Title</span><input value={editor.title || ''} onChange={(e) => setEditor({ ...editor, title: e.target.value })} /></label>
                    <label className={styles.block}><span>Description</span><textarea rows={4} value={editor.description || ''} onChange={(e) => setEditor({ ...editor, description: e.target.value })} /></label>
                    <div className={styles.row}>
                        <label className={styles.block}><span>Assignee</span><input value={editor.assignee || ''} onChange={(e) => setEditor({ ...editor, assignee: e.target.value })} /></label>
                        <label className={styles.block}><span>Priority</span>
                            <select value={editor.priority || 'low'} onChange={(e) => setEditor({ ...editor, priority: e.target.value as any })}>
                                <option value="low">Low</option>
                                <option value="med">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </label>
                    </div>
                    <label className={styles.block}><span>Due date</span><input type="date" value={editor.dueDate || ''} onChange={(e) => setEditor({ ...editor, dueDate: e.target.value })} /></label>
                    <div className={styles.row}>
                        <button className={styles.primary} onClick={saveCard} aria-label="Save card">Save</button>
                        <button onClick={() => setEditorOpen(false)}>Close</button>
                    </div>
                </div>
            </Modal>
        </AdminLayout>
    );
}




