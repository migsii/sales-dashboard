<script lang="ts">
	// Import all your "Lego Bricks"
	import KpiCard from '$lib/components/dashboard/KpiCard.svelte';
	import SalesTable from '$lib/components/dashboard/SalesTable.svelte';
	import RevenueByCategory from '$lib/components/dashboard/RevenueByCategory.svelte'; // Your bar chart
	import RevenueTrend from '$lib/components/dashboard/RevenueTrend.svelte'; // New weekly chart
	import GoalProgress from '$lib/components/dashboard/GoalProgress.svelte'; // New rings
	import DatabaseHealth from '$lib/components/dashboard/DatabaseHealth.svelte'; // New system info
	import ExcelUpload from '$lib/components/dashboard/excel/ExcelUpload.svelte';

	import { setDashboardContext, type Sale } from '$lib/state/dashboardState.svelte';

	let { data } = $props();

	const store = setDashboardContext(() => data.allSales ?? []);
	let activeTab = $state('performance');
	console.log('store', store);
	const tabs = [
		{ id: 'performance', label: 'Performance', icon: '📈' },
		{ id: 'analytics', label: 'Analytics', icon: '📊' },
		{ id: 'ledger', label: 'Sales Ledger', icon: '📋' },
		{ id: 'import', label: 'Import Data', icon: '📥' },
		{ id: 'system', label: 'System Health', icon: '🛠️' }
	];

	let stats = $derived.by(() => {
		const sales = store.activeSales;
		const totalRevenue = sales.reduce((sum, s) => sum + s.amount, 0);
		const count = sales.length;
		const avgSale = count > 0 ? totalRevenue / count : 0;

		// Find top category
		const cats = sales.reduce((acc: Record<string, number>, s) => {
			acc[s.category] = (acc[s.category] || 0) + s.amount;
			return acc;
		}, {});
		const topCategory = Object.entries(cats).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

		return { totalRevenue, count, avgSale, topCategory };
	});
</script>

<div class="flex min-h-screen w-full flex-col bg-slate-50">
	<header class="sticky top-0 z-30 w-full border-b border-slate-200 bg-white px-12">
		<div class="flex items-center justify-between">
			<nav class="flex gap-10">
				{#each tabs as tab}
					<button
						onclick={() => (activeTab = tab.id)}
						class="flex items-center gap-2 border-b-2 px-2 py-6 text-sm font-black transition-all
                        {activeTab === tab.id
							? 'border-blue-600 text-blue-600'
							: 'border-transparent text-slate-400 hover:text-slate-600'}"
					>
						<span class="text-xl">{tab.icon}</span>
						{tab.label}
					</button>
				{/each}
			</nav>

			<div class="flex items-center gap-4 border-l border-slate-100 pl-8">
				<span class="text-[10px] font-black tracking-widest text-slate-400 uppercase">Operator</span
				>
				<span class="text-sm font-bold text-slate-900">{data.user?.username ?? 'Admin'}</span>
			</div>
		</div>
	</header>

	<main class="w-full grow px-12 py-10">
		{#if store.isPreviewMode}
			<div
				class="animate-in slide-in-from-top-4 mb-6 flex items-center justify-between rounded-2xl bg-blue-600 p-4 text-white shadow-lg"
			>
				<div class="flex items-center gap-3">
					<span class="text-2xl">🧪</span>
					<div>
						<p class="font-black">Preview Mode</p>
						<p class="text-xs opacity-80">Showing unsaved data from Excel</p>
					</div>
				</div>
				<button
					onclick={() => store.resetToDatabase()}
					class="rounded-lg bg-white/20 px-4 py-2 text-xs font-bold transition-colors hover:bg-white/30"
				>
					Discard & Exit Preview
				</button>
			</div>
		{/if}

		{#if activeTab === 'performance'}
			<div class="animate-in fade-in space-y-10 duration-500">
				<div class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
					<KpiCard
						title="Revenue"
						value={stats.totalRevenue}
						iconColor="bg-blue-600"
						subtitle="Total sales value"
					/>
					<KpiCard
						title="Avg Sale"
						value={stats.avgSale}
						iconColor="bg-indigo-600"
						subtitle="Per transaction"
					/>
					<KpiCard
						title="Volume"
						value={stats.count.toString()}
						iconColor="bg-emerald-600"
						subtitle="Total orders"
					/>
					<KpiCard
						title="Core Sector"
						value={stats.topCategory}
						iconColor="bg-purple-600"
						subtitle="Top category"
					/>
				</div>
			</div>
		{:else if activeTab === 'analytics'}
			<div
				class="animate-in slide-in-from-right-4 grid grid-cols-1 gap-10 duration-500 xl:grid-cols-2"
			>
				<RevenueByCategory allSales={store.activeSales} />
				<RevenueTrend allSales={store.activeSales} />
			</div>
		{:else if activeTab === 'ledger'}
			<div class="animate-in zoom-in-95 w-full duration-300">
				<SalesTable allSales={store.activeSales} />
			</div>
		{:else if activeTab === 'import'}
			<div class="animate-in fade-in max-w-4xl duration-500">
				<ExcelUpload onUploadSuccess={() => (activeTab = 'performance')} />
			</div>
		{:else if activeTab === 'system'}
			<div class="animate-in fade-in max-w-5xl duration-700">
				<DatabaseHealth dataCount={store.activeSales.length} />
			</div>
		{/if}
	</main>
</div>
