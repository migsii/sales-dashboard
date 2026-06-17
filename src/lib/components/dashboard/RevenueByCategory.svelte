<script lang="ts">
	import type { Sale } from '$lib/state/dashboardState.svelte';

	// 1. Receive the data as a prop (passed from the parent's store)
	let { allSales = [] }: { allSales: Sale[] } = $props();

	// 2. Derived State: Group data by category
	let chartData = $derived.by(() => {
		const categories: Record<string, number> = {};

		// Use 'allSales' directly here
		allSales.forEach((sale) => {
			categories[sale.category] = (categories[sale.category] || 0) + sale.amount;
		});

		const total = Object.values(categories).reduce((a, b) => a + b, 0);

		return Object.entries(categories)
			.map(([name, value]) => ({
				name,
				value,
				percentage: total > 0 ? (value / total) * 100 : 0
			}))
			.sort((a, b) => b.value - a.value);
	});
</script>

<div class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
	<div class="mb-6 flex items-center justify-between">
		<h3 class="font-bold text-slate-800">Revenue by Category</h3>
		<span
			class="rounded bg-blue-50 px-2 py-1 text-[10px] font-bold tracking-wider text-blue-600 uppercase"
			>Live View</span
		>
	</div>

	{#if chartData.length > 0}
		<div class="flex grow flex-col justify-end gap-6">
			{#each chartData as item}
				<div class="space-y-2">
					<div class="flex justify-between text-xs font-bold">
						<span class="tracking-tight text-slate-600 uppercase">{item.name}</span>
						<span class="text-slate-900">${item.value.toLocaleString()}</span>
					</div>
					<div class="h-3 w-full overflow-hidden rounded-full bg-slate-100">
						<div
							class="h-full rounded-full bg-blue-600 shadow-[0_0_12px_rgba(37,99,235,0.3)] transition-all duration-1000"
							style="width: {item.percentage}%"
						></div>
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<div class="flex grow items-center justify-center text-sm text-slate-400 italic">
			Insufficient data for visualization
		</div>
	{/if}
</div>
