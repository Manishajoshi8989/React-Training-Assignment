import { STOCK_MIN_VALUE, STOCK_MAX_VALUE } from './constants';

export function rand(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randStock(): number {
    return rand(STOCK_MIN_VALUE, STOCK_MAX_VALUE);
}

export function fmtTimestamp(d: Date): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    const mo = pad(d.getMonth() + 1);
    const dy = pad(d.getDate());
    const yr = d.getFullYear();
    let h = d.getHours();
    const m = pad(d.getMinutes());
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${mo}/${dy}/${yr} ${h}:${m}${ampm}`;
}

export function getTimeLabel(d: Date): string {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}
