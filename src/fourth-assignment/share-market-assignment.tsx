import { useState, useEffect, useRef } from 'react';
import type { Page, StockRecord, GraphPoint, SortField, SortDir } from './types';
import {
    STOCK1_NAME, STOCK2_NAME, STOCK_UPDATE_INTERVAL,
    MAX_HISTORY_RECORDS, MAX_GRAPH_POINTS,
} from './constants';
import { randStock, fmtTimestamp, getTimeLabel } from './utils';
import { styles } from './styles';
import { NavBar } from './components/NavBar';
import { HomePage } from './components/HomePage';
import { DashboardPage } from './components/DashboardPage';
import { StockPage } from './components/StockPage';
import { DatagridPage } from './components/DatagridPage';

function ShareMarketAssignment() {
    const [currentPage, setCurrentPage] = useState<Page>('home');
    const [stock1, setStock1] = useState(randStock());
    const [stock2, setStock2] = useState(randStock());
    const [graphData, setGraphData] = useState<GraphPoint[]>([]);
    const [history, setHistory]     = useState<StockRecord[]>([]);
    const idRef = useRef(0);

    const [sortField, setSortField]     = useState<SortField>('timestamp');
    const [sortDir, setSortDir]         = useState<SortDir>('desc');
    const [filterStock, setFilterStock] = useState('');
    const [filterMinVal, setFilterMinVal] = useState('');
    const [filterMaxVal, setFilterMaxVal] = useState('');

    useEffect(() => {
        const tick = () => {
            const v1  = randStock();
            const v2  = randStock();
            const now = new Date();
            const ts  = fmtTimestamp(now);
            const lbl = getTimeLabel(now);

            setStock1(v1);
            setStock2(v2);
            setGraphData(prev => [...prev.slice(-(MAX_GRAPH_POINTS - 1)), { time: lbl, S1: v1, S2: v2 }]);
            setHistory(prev => {
                const entries: StockRecord[] = [
                    { id: idRef.current++, stock: 'S1', name: STOCK1_NAME, timestamp: ts, value: v1, rawTime: now.getTime() },
                    { id: idRef.current++, stock: 'S2', name: STOCK2_NAME, timestamp: ts, value: v2, rawTime: now.getTime() },
                ];
                return [...entries, ...prev].slice(0, MAX_HISTORY_RECORDS);
            });
        };

        tick();
        const id = setInterval(tick, STOCK_UPDATE_INTERVAL);
        return () => clearInterval(id);
    }, []);

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortField(field);
            setSortDir('asc');
        }
    };

    const filteredData = history
        .filter(r => {
            if (filterStock && r.stock !== filterStock) return false;
            if (filterMinVal !== '' && r.value < Number(filterMinVal)) return false;
            if (filterMaxVal !== '' && r.value > Number(filterMaxVal)) return false;
            return true;
        })
        .sort((a, b) => {
            let cmp = 0;
            if (sortField === 'stock')     cmp = a.stock.localeCompare(b.stock);
            if (sortField === 'timestamp') cmp = a.rawTime - b.rawTime;
            if (sortField === 'value')     cmp = a.value - b.value;
            return sortDir === 'asc' ? cmp : -cmp;
        });

    return (
        <div style={styles.container}>
            <h1 style={styles.pageTitle}>📊 Share Market App</h1>
            <NavBar currentPage={currentPage} setCurrentPage={setCurrentPage} />

            {currentPage === 'home' && (
                <HomePage setCurrentPage={setCurrentPage} />
            )}
            {currentPage === 'dashboard' && (
                <DashboardPage stock1={stock1} stock2={stock2} graphData={graphData} />
            )}
            {currentPage === 'stock1' && (
                <StockPage stockKey="S1" currentValue={stock1} history={history} />
            )}
            {currentPage === 'stock2' && (
                <StockPage stockKey="S2" currentValue={stock2} history={history} />
            )}
            {currentPage === 'datagrid' && (
                <DatagridPage
                    filteredData={filteredData}
                    totalCount={history.length}
                    sortField={sortField}
                    sortDir={sortDir}
                    filterStock={filterStock}
                    filterMinVal={filterMinVal}
                    filterMaxVal={filterMaxVal}
                    onSort={handleSort}
                    onFilterStock={setFilterStock}
                    onFilterMin={setFilterMinVal}
                    onFilterMax={setFilterMaxVal}
                    onClear={() => { setFilterStock(''); setFilterMinVal(''); setFilterMaxVal(''); }}
                />
            )}
        </div>
    );
}

export default ShareMarketAssignment;