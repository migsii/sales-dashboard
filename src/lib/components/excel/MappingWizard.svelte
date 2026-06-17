<script lang="ts">
	import { sanitizeAmount, sanitizeDate } from '$lib/utils/sanitizer';

	// 1. Define the specific shape of the mapping object
	interface SalesMapping {
		productName: string;
		category: string;
		amount: string;
		date: string;
	}

	let { headers = [], onCancel, onConfirm } = $props();

	// 2. Explicitly type the state
	let mapping = $state<SalesMapping>({
		productName: '',
		category: '',
		amount: '',
		date: ''
	});

	// 3. Type the fields array so 'id' matches the keys of SalesMapping
	const fields: { id: keyof SalesMapping; label: string; icon: string }[] = [
		{ id: 'productName', label: 'Product Name', icon: '📦' },
		{ id: 'amount', label: 'Sale Amount', icon: '💰' },
		{ id: 'category', label: 'Category', icon: '🏷️' },
		{ id: 'date', label: 'Date of Sale', icon: '📅' }
	];

	let isReady = $derived(mapping.productName && mapping.category && mapping.amount && mapping.date);
</script>

<div
	class="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
>
	<div class="border-b border-slate-100 bg-slate-50/50 p-8">
		<h2 class="text-xl font-black text-slate-900">Map Your Columns</h2>
		<p class="mt-1 text-sm text-slate-500">
			Tell us which column in your Excel matches our dashboard data.
		</p>
	</div>

	<div class="space-y-6 p-8">
		{#each fields as field}
			<div class="flex items-center justify-between gap-8">
				<div class="flex w-1/3 items-center gap-3">
					<span class="text-xl">{field.icon}</span>
					<span class="text-sm font-bold text-slate-700">{field.label}</span>
				</div>

				<select
					bind:value={mapping[field.id]}
					class="grow cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium transition-all outline-none hover:border-slate-300 focus:ring-2 focus:ring-blue-500"
				>
					<option value="">-- Select Excel Column --</option>
					{#each headers as header}
						<option value={header}>{header}</option>
					{/each}
				</select>
			</div>
		{/each}
	</div>

	<div class="flex justify-end gap-4 border-t border-slate-100 bg-slate-50 p-8">
		<button
			onclick={onCancel}
			class="px-6 py-3 text-sm font-bold text-slate-500 transition-colors hover:text-slate-700"
		>
			Cancel
		</button>
		<button
			disabled={!isReady}
			onclick={() => onConfirm(mapping)}
			class="rounded-xl bg-blue-600 px-8 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
		>
			Process & Preview
		</button>
	</div>
</div>
