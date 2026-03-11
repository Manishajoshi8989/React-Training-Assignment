import type { Page } from '../types';
import { styles } from '../styles';

interface HomePageProps {
    setCurrentPage: (p: Page) => void;
}

export function HomePage({ setCurrentPage }: HomePageProps) {
    const tiles = [
        { page: 'dashboard' as Page, label: 'Dashboard', icon: '📊', color: '#4f46e5' },
        { page: 'stock1'    as Page, label: 'Stock 1',   icon: '📈', color: '#059669' },
        { page: 'stock2'    as Page, label: 'Stock 2',   icon: '📉', color: '#dc2626' },
        { page: 'datagrid'  as Page, label: 'Datagrid',  icon: '🗂️', color: '#d97706' },
    ];

    return (
        <div>
            <h2 style={{ marginBottom: '8px', color: '#1e1b4b' }}>Welcome to Share Market App</h2>
            <p style={styles.subTitle}>Select a section below to get started.</p>
            <div style={styles.tileGrid}>
                {tiles.map(t => (
                    <div key={t.page} style={styles.tile(t.color)} onClick={() => setCurrentPage(t.page)}>
                        <div style={styles.tileIcon}>{t.icon}</div>
                        {t.label}
                    </div>
                ))}
            </div>
        </div>
    );
}
