import type { Page } from '../types';
import { styles } from '../styles';

interface NavBarProps {
    currentPage: Page;
    setCurrentPage: (p: Page) => void;
}

export function NavBar({ currentPage, setCurrentPage }: NavBarProps) {
    return (
        <nav style={styles.nav}>
            {(['home', 'dashboard', 'stock1', 'stock2', 'datagrid'] as Page[]).map(p => (
                <button key={p} style={styles.navBtn(currentPage === p)} onClick={() => setCurrentPage(p)}>
                    {p === 'stock1' ? 'Stock 1' : p === 'stock2' ? 'Stock 2' : p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
            ))}
        </nav>
    );
}
