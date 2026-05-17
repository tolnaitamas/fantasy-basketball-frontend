import { type ReactNode } from 'react';
import styles from './AdminGrid.module.css';

interface AdminGridProps<T> {
    items: T[];
    searchTerm: string;
    renderItem: (item: T) => ReactNode;
    emptyMessage?: string;
}

const AdminGrid = <T,>({ items, searchTerm, renderItem, emptyMessage }: AdminGridProps<T>) => {
    if (items.length === 0) {
        return (
            <div className={styles.noResults}>
                {emptyMessage || `Nincs találat a(z) "${searchTerm}" kifejezésre.`}
            </div>
        );
    }

    return <main className={styles.grid}>{items.map((item) => renderItem(item))}</main>;
};

export default AdminGrid;
