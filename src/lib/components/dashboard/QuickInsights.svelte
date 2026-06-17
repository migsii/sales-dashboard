<script lang="ts">
	let { allSales = [] } = $props();

	// Find the single largest sale
	let maxSale = $derived([...allSales].sort((a, b) => b.amount - a.amount)[0]);
</script>

<div class="h-full grow flex-col justify-between rounded-2xl bg-slate-900 p-6 text-white shadow-xl">
	<div>
		<h3 class="mb-6 text-xs font-bold tracking-widest text-slate-400 uppercase">System Insights</h3>

		<div class="space-y-6">
			<div>
				<p class="mb-1 text-[10px] font-bold text-blue-400 uppercase">Highest Transaction</p>
				<p class="text-xl font-black">{maxSale?.productName ?? 'N/A'}</p>
				<p class="font-mono text-2xl text-white">${maxSale?.amount?.toLocaleString() ?? '0'}</p>
			</div>

			<div class="border-t border-slate-800 pt-4">
				<p class="mb-1 text-[10px] font-bold text-emerald-400 uppercase">Data Source</p>
				<p class="text-sm font-medium">Neon PostgreSQL</p>
			</div>
		</div>
	</div>

	<div class="mt-8 rounded-xl border border-slate-700 bg-slate-800/50 p-3">
		<p class="text-[10px] leading-relaxed text-slate-400">
			All data is processed server-side via SvelteKit and validated through Drizzle ORM.
		</p>
	</div>
</div>
