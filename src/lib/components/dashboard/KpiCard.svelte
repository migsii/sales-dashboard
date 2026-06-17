<script lang="ts">
	// Add 'subtitle' to the list here:
	let { title, value, iconColor = 'bg-blue-500', subtitle = 'Current Period' } = $props();
</script>

<div
	class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md"
>
	<div
		class="h-12 w-12 {iconColor} flex shrink-0 items-center justify-center rounded-xl text-white shadow-lg"
	>
		<svg
			xmlns="http://www.w3.org/2000/svg"
			class="h-6 w-6"
			fill="none"
			viewBox="0 0 24 24"
			stroke="currentColor"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
			/>
		</svg>
	</div>
	<div class="overflow-hidden">
		<p class="text-[10px] font-bold tracking-widest text-slate-400 uppercase">{title}</p>
		<p class="truncate text-2xl leading-tight font-black text-slate-900">{value}</p>
		<p class="mt-0.5 text-[10px] font-medium text-slate-400">{subtitle}</p>
	</div>
</div>
