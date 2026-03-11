import type { StockRecord, SortField, SortDir } from '../types';
import { styles } from '../styles';

interface DatagridPageProps {
    filteredData: StockRecord[];
    totalCount: number;
    sortField: SortField;
    sortDir: SortDir;
    filterStock: string;
    filterMinVal: string;
    filterMaxVal: string;
    onSort: (f: SortField) => void;
    onFilterStock: (v: string) => void;
    onFilterMin: (v: string) => void;
    onFilterMax: (v: string) => void;
    onClear: () => void;
}

export function DatagridPage({
    filteredData, totalCount, sortField, sortDir,
    filterStock, filterMinVal, filterMaxVal,
    onSort, onFilterStock, onFilterMin, onFilterMax, onClear,
}: DatagridPageProps) {
    const sortIcon = (f: SortField) =>
        sortField !== f ? ' ↕' : sortDir === 'asc' ? ' ↑' : ' ↓';
    const hasFilter = filterStock || filterMinVal || filterMaxVal;

    return (
        <div>
            <h2 style={{ marginBottom: '4px', color: '#1e1b4b' }}>Datagrid</h2>
            <p style={styles.subTitle}>Combined Stock 1 &amp; Stock 2 data — sortable &amp; filterable.</p>

            <div style={styles.filterBar}>
                <div style={styles.filterGroup}>
                    <label style={styles.filterLabel}>Filter by Stock</label>
                    <select style={styles.selectField} value={filterStock} onChange={e => onFilterStock(e.target.value)}>
                        <option value="">All Stocks</option>
                        <option value="S1">Stock 1 (S1)</option>
                        <option value="S2">Stock 2 (S2)</option>
                    </select>
                </div>
                <div style={styles.filterGroup}>
                    <label style={styles.filterLabel}>Min Value</label>
                    <input
                        type="number"
                        style={styles.inputField}
                        placeholder="e.g. 100"
                        value={filterMinVal}
                        onChange={e => onFilterMin(e.target.value)}
                    />
                </div>
                <div style={styles.filterGroup}>
                    <label style={styles.filterLabel}>Max Value</label>
                    <input
                        type="number"
                        style={styles.inputField}
                        placeholder="e.g. 300"
                        value={filterMaxVal}
                        onChange={e => onFilterMax(e.target.value)}
                    />
                </div>
                {hasFilter && (
                    <button style={styles.clearBtn} onClick={onClear}>✕ Clear</button>
                )}
            </div>

            <div style={styles.tableWrap}>
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th(true)} onClick={() => onSort('stock')}>
                                Stock{sortIcon('stock')}
                            </th>
                            <th style={styles.th(true)} onClick={() => onSort('timestamp')}>
                                Timestamp{sortIcon('timestamp')}
                            </th>
                            <th style={styles.th(true)} onClick={() => onSort('value')}>
                                Value{sortIcon('value')}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.length === 0 ? (
                            <tr><td colSpan={3} style={styles.emptyRow}>No records match the current filter.</td></tr>
                        ) : filteredData.map((r, i) => {
                            const tdStyle = i % 2 === 0 ? styles.tdEven : styles.tdOdd;
                            return (
                                <tr key={r.id}>
                                    <td style={tdStyle}>
                                        <span style={{
                                            background: r.stock === 'S1' ? '#4f46e5' : '#dc2626',
                                            color: '#fff', padding: '2px 8px', borderRadius: '4px',
                                            fontSize: '12px', fontWeight: 700,
                                        }}>
                                            {r.stock}
                                        </span>
                                    </td>
                                    <td style={{ ...tdStyle, whiteSpace: 'nowrap' }}>{r.timestamp}</td>
                                    <td style={tdStyle}>{r.value}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <div style={styles.recordCount}>
                Showing {filteredData.length} of {totalCount} records
            </div>
        </div>
    );
}
