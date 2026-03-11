import type { StockRecord } from '../types';
import { STOCK1_NAME, STOCK2_NAME } from '../constants';
import { styles } from '../styles';

interface StockPageProps {
    stockKey: 'S1' | 'S2';
    currentValue: number;
    history: StockRecord[];
}

export function StockPage({ stockKey, currentValue, history }: StockPageProps) {
    const label   = stockKey === 'S1' ? 'Stock 1' : 'Stock 2';
    const name    = stockKey === 'S1' ? STOCK1_NAME : STOCK2_NAME;
    const color   = stockKey === 'S1' ? '#4f46e5' : '#dc2626';
    const records = history.filter(r => r.stock === stockKey);
    const values  = records.map(r => r.value);
    const minVal  = values.length ? Math.min(...values) : null;
    const maxVal  = values.length ? Math.max(...values) : null;

    return (
        <div>
            <h2 style={{ marginBottom: '4px', color: '#1e1b4b' }}>{label} — {name}</h2>
            <p style={styles.subTitle}>Historical records with min/max highlights.</p>

            <div style={styles.statRow}>
                <div style={styles.statPill(color)}>Current: {currentValue}</div>
                {minVal !== null && <div style={styles.statPill('#059669')}>Min: {minVal}</div>}
                {maxVal !== null && <div style={styles.statPill('#ef4444')}>Max: {maxVal}</div>}
            </div>

            <div style={styles.tableWrap}>
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th()}>#</th>
                            <th style={styles.th()}>Stock Name</th>
                            <th style={styles.th()}>Timestamp</th>
                            <th style={styles.th()}>Value</th>
                        </tr>
                    </thead>
                    <tbody>
                        {records.length === 0 ? (
                            <tr><td colSpan={4} style={styles.emptyRow}>Waiting for data…</td></tr>
                        ) : records.map((r, i) => {
                            const isMin = r.value === minVal;
                            const isMax = r.value === maxVal;
                            const tdStyle = i % 2 === 0 ? styles.tdEven : styles.tdOdd;
                            return (
                                <tr key={r.id}>
                                    <td style={tdStyle}>{i + 1}</td>
                                    <td style={tdStyle}>{r.name}</td>
                                    <td style={{ ...tdStyle, whiteSpace: 'nowrap' }}>{r.timestamp}</td>
                                    <td style={tdStyle}>
                                        {r.value}
                                        {isMin && <span style={styles.badge('#059669')}>min</span>}
                                        {isMax && <span style={styles.badge('#ef4444')}>max</span>}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
