<script lang="ts">
	let { dataCount } = $props();
</script>

<div class="w-full rounded-3xl border border-slate-800 bg-slate-900 p-8 text-white">
	<div class="mb-10 flex items-start justify-between">
		<div>
			<h3 class="text-xl font-bold">Infrastructure Health</h3>
			<p class="text-sm text-slate-500">Neon Serverless PostgreSQL (us-east-1)</p>
		</div>
		<div
			class="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-emerald-400"
		>
			<span class="h-2 w-2 animate-pulse rounded-full bg-emerald-400"></span>
			<span class="text-[10px] font-black tracking-widest uppercase">Operational</span>
		</div>
	</div>

	<div class="grid grid-cols-1 gap-8 md:grid-cols-3">
		<div class="space-y-1">
			<p class="text-[10px] font-bold text-slate-500 uppercase">Table Records</p>
			<p class="font-mono text-2xl text-blue-400">{dataCount}</p>
		</div>
		<div class="space-y-1">
			<p class="text-[10px] font-bold text-slate-500 uppercase">ORM Layer</p>
			<p class="font-mono text-2xl text-purple-400">Drizzle 0.3x</p>
		</div>
		<div class="space-y-1">
			<p class="text-[10px] font-bold text-slate-500 uppercase">Latency</p>
			<p class="font-mono text-2xl text-emerald-400">~24ms</p>
		</div>
	</div>
</div>
