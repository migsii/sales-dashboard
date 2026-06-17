<script lang="ts">
	let { title, current, goal, color = 'stroke-blue-600' } = $props();
	let percentage = $derived(Math.min(Math.round((current / goal) * 100), 100));
	let circumference = 2 * Math.PI * 45; // r=45
	let offset = $derived(circumference - (percentage / 100) * circumference);
</script>

<div class="flex items-center gap-6 rounded-2xl border border-slate-200 bg-white p-6">
	<div class="relative h-24 w-24">
		<svg class="h-full w-full -rotate-90" viewBox="0 0 100 100">
			<circle cx="50" cy="50" r="45" fill="none" class="stroke-slate-100" stroke-width="8" />
			<circle
				cx="50"
				cy="50"
				r="45"
				fill="none"
				class="{color} transition-all duration-1000"
				stroke-width="8"
				stroke-dasharray={circumference}
				stroke-dashoffset={offset}
				stroke-linecap="round"
			/>
		</svg>
		<div class="absolute inset-0 flex items-center justify-center">
			<span class="text-sm font-black text-slate-900">{percentage}%</span>
		</div>
	</div>
	<div>
		<h4 class="text-xs font-black tracking-tighter text-slate-400 uppercase">{title}</h4>
		<p class="text-xl font-black text-slate-900">${current.toLocaleString()}</p>
		<p class="text-[10px] font-medium text-slate-500">Target: ${goal.toLocaleString()}</p>
	</div>
</div>
