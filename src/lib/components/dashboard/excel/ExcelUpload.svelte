<script lang="ts">
	import * as XLSX from 'xlsx';
	import { getExcelHeaders } from '$lib/utils/excel';
	import MappingWizard from '../../excel/MappingWizard.svelte';
	import { sanitizeAmount, sanitizeDate } from '$lib/utils/sanitizer';
	import { invalidateAll } from '$app/navigation';
	import { useDashboard } from '$lib/state/dashboardState.svelte';
	const store = useDashboard();

	// State Management
	let step = $state<'idle' | 'mapping' | 'processing'>('idle');
	let rawFile = $state<File | null>(null);
	let excelHeaders = $state<string[]>([]);
	let errorMessage = $state('');
	let { onUploadSuccess } = $props();

	// 1. Initial File Selection
	async function handleFileSelect(e: Event) {
		const target = e.target as HTMLInputElement;
		const file = target.files?.[0];
		if (!file) return;

		try {
			rawFile = file;
			excelHeaders = await getExcelHeaders(file);
			step = 'mapping'; // Move to the wizard
		} catch (err) {
			errorMessage = 'Could not read headers. Is the file password protected?';
		}
	}

	// 2. Final Data Processing (The Sanitization Loop)
	async function handleConfirmMapping(mapping: any) {
		if (!rawFile) return;
		step = 'processing';

		try {
			const data = await rawFile.arrayBuffer();
			const workbook = XLSX.read(data, { cellDates: true });
			const worksheet = workbook.Sheets[workbook.SheetNames[0]];
			const jsonData = XLSX.utils.sheet_to_json(worksheet) as Record<string, unknown>[];

			// Apply the Sanitizers
			const cleanedData = jsonData.map((row) => ({
				productName: String(row[mapping.productName] ?? 'Unknown'),
				category: String(row[mapping.category] ?? 'General'),
				amount: sanitizeAmount(row[mapping.amount]),
				createdAt: sanitizeDate(row[mapping.date])
			}));

			// 1. OVERWRITE THE CONTEXT TEMPORARILY
			// This makes the data show up in charts/tables immediately
			store.setPreviewData(cleanedData);
			onUploadSuccess?.();

			// 2. Reset the local UI state
			step = 'idle';
			rawFile = null;
			errorMessage = '';

			// Optional: You could trigger a custom event here to tell
			// the parent to switch to the 'performance' tab!
		} catch (err) {
			errorMessage = 'Error during data processing.';
			step = 'idle';
		}
	}
	function downloadTemplate() {
		// Create sample data
		const templateData = [
			{ Product: 'Premium Subscription', Category: 'Software', Amount: 1200.5, Date: '2026-01-05' },
			{ Product: 'Consulting Session', Category: 'Service', Amount: 500.0, Date: '2026-01-07' },
			{ Product: 'Hardware Kit V2', Category: 'Hardware', Amount: 850.25, Date: '2026-01-08' },
			{ Product: 'Legacy License', Category: 'Software', Amount: 150.0, Date: '2026-01-09' }
		];

		// Create a new workbook and worksheet
		const worksheet = XLSX.utils.json_to_sheet(templateData);
		const workbook = XLSX.utils.book_new();
		XLSX.utils.book_append_sheet(workbook, worksheet, 'Sales_Data');

		// Generate the file and trigger download
		XLSX.writeFile(workbook, 'Dashboard_Template.xlsx');
	}
</script>

<div class="w-full">
	{#if step === 'idle'}
		<div
			class="flex flex-col items-center gap-6 rounded-3xl border-2 border-dashed border-slate-200 bg-white p-12 text-center transition-all hover:border-blue-400"
		>
			<div
				class="flex h-20 w-20 rotate-3 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 shadow-sm"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-10 w-10"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						d="M12 4v16m8-8H4"
					/>
				</svg>
			</div>

			<div>
				<h3 class="text-xl font-black text-slate-900">Import New Dataset</h3>
				<p class="mt-2 max-w-xs text-sm text-slate-500">
					Upload your daily spreadsheet. We'll help you map the columns to your dashboard.
				</p>
			</div>
			<div
				class="flex flex-col items-center gap-6 rounded-3xl border-2 border-dashed border-slate-200 bg-white p-12 text-center"
			>
				<div class="flex flex-col gap-3">
					<label
						class="cursor-pointer rounded-xl bg-slate-900 px-8 py-3 font-bold text-white shadow-xl transition-all hover:scale-105"
					>
						Choose Excel File
						<input type="file" accept=".xlsx, .xls" class="hidden" onchange={handleFileSelect} />
					</label>

					<button
						onclick={downloadTemplate}
						class="flex items-center justify-center gap-2 text-sm font-bold text-blue-600 transition-colors hover:text-blue-800"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-4 w-4"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
							/>
						</svg>
						Download Sample Template
					</button>
				</div>
			</div>

			<label
				class="cursor-pointer rounded-xl bg-slate-900 px-8 py-3 font-bold text-white shadow-xl transition-all hover:scale-105"
			>
				Choose Excel File
				<input type="file" accept=".xlsx, .xls" class="hidden" onchange={handleFileSelect} />
			</label>

			{#if errorMessage}
				<p class="text-xs font-bold tracking-widest text-red-500 uppercase">{errorMessage}</p>
			{/if}
		</div>
	{:else if step === 'mapping'}
		<div class="animate-in fade-in slide-in-from-bottom-4 duration-500">
			<MappingWizard
				headers={excelHeaders}
				onCancel={() => (step = 'idle')}
				onConfirm={handleConfirmMapping}
			/>
		</div>
	{:else if step === 'processing'}
		<div class="flex flex-col items-center justify-center gap-4 p-20">
			<div
				class="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"
			></div>
			<p class="animate-pulse font-black text-slate-900">Syncing with Neon Database...</p>
		</div>
	{/if}
</div>
