import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import type { GraphPoint } from '../types';
import { STOCK1_NAME, STOCK2_NAME, STOCK_MIN_VALUE, STOCK_MAX_VALUE } from '../constants';
import { styles } from '../styles';

interface DashboardPageProps {
    stock1: number;
    stock2: number;
    graphData: GraphPoint[];
}

export function DashboardPage({ stock1, stock2, graphData }: DashboardPageProps) {
    return (
        <div>
            <h2 style={{ marginBottom: '4px', color: '#1e1b4b' }}>Dashboard</h2>
            <p style={styles.subTitle}>Live prices update every 3 seconds.</p>

            <div style={styles.cardGrid}>
                <div style={styles.card('#4f46e5')}>
                    <div style={styles.cardLabel}>STOCK 1 — {STOCK1_NAME}</div>
                    <div style={styles.cardValue}>{stock1}</div>
                    <div style={styles.cardSub}>USD · live</div>
                </div>
                <div style={styles.card('#dc2626')}>
                    <div style={styles.cardLabel}>STOCK 2 — {STOCK2_NAME}</div>
                    <div style={styles.cardValue}>{stock2}</div>
                    <div style={styles.cardSub}>USD · live</div>
                </div>
            </div>

            <div style={styles.chartPanel}>
                <div style={styles.chartTitle}>Real-Time Price Chart (Recharts)</div>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={graphData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="time" tick={{ fontSize: 10 }} interval="preserveStartEnd" />
                        <YAxis domain={[STOCK_MIN_VALUE - 20, STOCK_MAX_VALUE + 20]} tick={{ fontSize: 11 }} width={45} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="S1" stroke="#4f46e5" strokeWidth={2} dot={false} name="Stock 1" />
                        <Line type="monotone" dataKey="S2" stroke="#dc2626" strokeWidth={2} dot={false} name="Stock 2" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
