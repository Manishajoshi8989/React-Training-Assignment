export type Page = 'home' | 'dashboard' | 'stock1' | 'stock2' | 'datagrid';
export type SortField = 'stock' | 'timestamp' | 'value';
export type SortDir = 'asc' | 'desc';

export interface StockRecord {
    id: number;
    stock: 'S1' | 'S2';
    name: string;
    timestamp: string;
    value: number;
    rawTime: number;
}

export interface GraphPoint {
    time: string;
    S1: number;
    S2: number;
}
