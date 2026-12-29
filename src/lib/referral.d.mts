export function readCode(search: string): string;
export function remember(code: string, store?: Storage, now?: number): void;
export function remembered(store?: Storage, now?: number): string;
export function forget(store?: Storage): void;
