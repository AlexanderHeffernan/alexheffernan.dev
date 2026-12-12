import { createContext } from 'svelte';

export const [getTheme, setTheme] = createContext<{
	readonly night: boolean;
	readonly automatic: boolean;
	readonly hour: number;
	readonly minute: string;
	readonly weekday: string;
	toggle(event: MouseEvent): void;
}>();
