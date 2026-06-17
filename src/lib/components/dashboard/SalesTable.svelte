<script lang="ts">
	// 1. Keep the props exactly as they were!
	// The parent will now pass store.activeSales here.
	let { allSales = [] } = $props();

	let searchTerm = $state('');

	// 2. This remains reactive.
	// When the parent passes new data from the store, this re-calculates automatically.
	let filteredSales = $derived(
		allSales.filter((sale) => {
			const search = searchTerm.toLowerCase();
			return (
				sale.productName?.toLowerCase().includes(search) ||
				sale.category?.toLowerCase().includes(search)
			);
		})
	);

	const getBadgeColor = (category: string) => {
		const colors: Record<string, string> = {
			Electronics: 'bg-blue-50 text-blue-600 border-blue-100',
			Software: 'bg-purple-50 text-purple-600 border-purple-100',
			Service: 'bg-emerald-50 text-emerald-600 border-emerald-100',
			Hardware: 'bg-orange-50 text-orange-600 border-orange-100'
		};
		return colors[category] ?? 'bg-slate-50 text-slate-600 border-slate-100';
	};
</script>

<div class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
	<div
		class="flex flex-col items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/50 p-4 sm:flex-row"
	>
		<div>
			<h3 class="font-bold text-slate-800">Transaction Ledger</h3>
			<p class="text-xs text-slate-500">{filteredSales.length} records found</p>
		</div>

		<div class="relative w-full sm:w-72">
			<span class="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400">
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
						d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
					/>
				</svg>
			</span>
			<input
				type="text"
				placeholder="Search products or categories..."
				bind:value={searchTerm}
				class="w-full rounded-xl border border-slate-200 bg-white py-2 pr-4 pl-10 text-sm shadow-sm transition-all outline-none focus:ring-2 focus:ring-blue-500"
			/>
		</div>
	</div>

	<div class="overflow-x-auto">
		<table class="min-w-150border-collapse w-full text-left">
			<thead>
				<tr
					class="border-b border-slate-100 bg-white text-[10px] font-black tracking-widest text-slate-400 uppercase"
				>
					<th class="px-6 py-4">Product Name</th>
					<th class="px-6 py-4">Category</th>
					<th class="px-6 py-4 text-right">Amount</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-slate-50">
				{#each filteredSales as sale}
					<tr class="group transition-colors hover:bg-slate-50/80">
						<td class="px-6 py-4">
							<span class="block font-bold text-slate-700">{sale.productName}</span>
							<span class="text-[10px] font-medium text-slate-400">ID: #{sale.id}</span>
						</td>
						<td class="px-6 py-4">
							<span
								class="rounded-full border px-2.5 py-1 text-[10px] font-black uppercase {getBadgeColor(
									sale.category
								)}"
							>
								{sale.category}
							</span>
						</td>
						<td class="px-6 py-4 text-right">
							<span
								class="font-mono font-bold text-slate-900 transition-colors group-hover:text-blue-600"
							>
								${sale.amount?.toLocaleString(undefined, {
									minimumFractionDigits: 2,
									maximumFractionDigits: 2
								})}
							</span>
						</td>
					</tr>
				{:else}
					<tr>
						<td colspan="3" class="px-6 py-20 text-center">
							<p class="text-slate-400 text-sm italic">No matching transactions found.</p>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>
