<script lang="ts">
	import type { Sale } from '$lib/state/dashboardState.svelte';
	let { allSales = [] }: { allSales: Sale[] } = $props();

	// 1. Group real data by day
	let trendData = $derived.by(() => {
		const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

		// Initialize totals for each day
		const dailyTotals = [0, 0, 0, 0, 0, 0, 0];

		allSales.forEach((sale) => {
			// 1. Convert the DB timestamp to a JS Date object
			const saleDate = new Date(sale.createdAt);

			// 2. Get the index (0 for Sunday, 1 for Monday, etc.)
			const dayIndex = saleDate.getDay();

			// 3. Add the amount to that specific day's bucket
			dailyTotals[dayIndex] += Number(sale.amount);
		});

		// 2. FIND THE PEAK (Normalization)
		// We find the max value to ensure the tallest bar always hits near the top
		const maxVal = Math.max(...dailyTotals, 100); // 100 is a fallback floor

		return days.map((day, i) => {
			const value = dailyTotals[i];
			return {
				day,
				value,
				// Calculate percentage relative to the highest performing day
				displayHeight: (value / maxVal) * 100
			};
		});
	});
</script>

<div class="flex h-full w-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
	<div class="mb-8 flex items-end justify-between">
		<div>
			<h3 class="text-xl font-black tracking-tight text-slate-900">Revenue Trend</h3>
			<p class="text-xs font-bold tracking-widest text-slate-400 uppercase">Daily Performance</p>
		</div>
		<div class="text-right">
			<span class="text-2xl font-black text-blue-600">7D</span>
			<p class="text-[10px] font-bold text-slate-400 uppercase">Window</p>
		</div>
	</div>

	<div class="flex h-64 items-end justify-between gap-4 px-2">
		{#each trendData as item}
			<div class="group flex h-full flex-1 flex-col items-center justify-end gap-4">
				<div class="relative flex h-full w-full flex-col justify-end">
					<div
						class="absolute -top-8 left-1/2 z-10 -translate-x-1/2 rounded bg-slate-900 px-2 py-1 text-[10px] whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100"
					>
						${item.value.toLocaleString()}
					</div>

					<div
						class="w-full rounded-t-xl bg-slate-100 transition-all duration-700 ease-out group-hover:bg-blue-600 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.3)]"
						style="height: {Math.max(item.displayHeight, 5)}%"
					>
						<div
							class="h-full w-full rounded-t-xl bg-linear-to-t from-black/5 to-transparent"
						></div>
					</div>
				</div>

				<span class="text-[10px] font-black tracking-tighter text-slate-400 uppercase"
					>{item.day}</span
				>
			</div>
		{/each}
	</div>
</div>
