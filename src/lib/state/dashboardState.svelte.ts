// src/lib/state/dashboardState.svelte.ts
import { setContext, getContext } from 'svelte';

// Define the shape of a Sale record
export interface Sale {
	id?: number;
	productName: string;
	category: string;
	amount: number;
	createdAt: Date;
}

class DashboardStore {
	// 1. We'll store the "source" function
	#source: () => Sale[];

	// 2. We'll store the "override" data for Excel previews
	#previewData = $state<Sale[] | null>(null);
	isPreviewMode = $state(false);

	constructor(source: () => Sale[]) {
		this.#source = source;
	}

	// 3. This is the "Magic" part.
	// It dynamically chooses between the Preview or the Live Prop.
	get activeSales() {
		if (this.isPreviewMode && this.#previewData) {
			return this.#previewData;
		}
		return this.#source();
	}

	setPreviewData(data: Sale[]) {
		this.#previewData = data;
		this.isPreviewMode = true;
	}

	resetToDatabase() {
		this.#previewData = null;
		this.isPreviewMode = false;
	}
}

const DASHBOARD_KEY = Symbol('DASHBOARD_CTX');

export function setDashboardContext(source: () => Sale[]) {
	return setContext(DASHBOARD_KEY, new DashboardStore(source));
}
export function useDashboard() {
	const context = getContext<DashboardStore>(DASHBOARD_KEY);
	if (!context) {
		throw new Error('useDashboard must be used within a DashboardProvider');
	}
	return context;
}
