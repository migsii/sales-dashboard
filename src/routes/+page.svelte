<script lang="ts">
	import type { PageData } from './$types';
</script>

<div class="flex min-h-screen flex-col bg-slate-50">
	<main class="flex grow items-center justify-center px-6 py-12">
		<div class="grid w-full max-w-300 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
			<div class="order-2 text-center lg:order-1 lg:text-left">
				<h1 class="mb-6 text-4xl leading-tight font-black text-slate-900 md:text-5xl lg:text-7xl">
					Sales Data <br />
					<span class="text-blue-600 underline decoration-blue-200 underline-offset-8"
						>Simplified.</span
					>
				</h1>

				<p class="mx-auto mb-10 max-w-md text-base text-slate-600 md:text-lg lg:mx-0">
					Your central hub for sales intelligence. Built with high-performance PostgreSQL for
					real-time decision making.
				</p>

				<div class="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
					<a
						href="/login"
						class="w-full rounded-xl bg-blue-600 px-8 py-4 text-center font-bold text-white shadow-xl shadow-blue-200 transition-all hover:translate-y-0.5 sm:w-auto"
					>
						Open Dashboard
					</a>
					<button
						class="w-full rounded-xl border border-slate-200 bg-white px-8 py-4 text-center font-bold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
					>
						Docs
					</button>
				</div>
			</div>

			<div class="order-1 lg:order-2">
				<div class="group relative">
					<div
						class="absolute -inset-1 rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 opacity-25 blur transition duration-1000 group-hover:opacity-40"
					></div>
					<div
						class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
					>
						<div class="flex gap-1.5 bg-slate-900 px-4 py-2">
							<div class="h-2.5 w-2.5 rounded-full bg-red-500/20"></div>
							<div class="h-2.5 w-2.5 rounded-full bg-amber-500/20"></div>
							<div class="h-2.5 w-2.5 rounded-full bg-emerald-500/20"></div>
						</div>
						<div class="space-y-4 p-4">
							<div class="h-6 w-1/3 rounded bg-slate-100"></div>
							<div class="grid grid-cols-2 gap-4">
								<div class="h-20 rounded-lg border border-blue-100 bg-blue-50"></div>
								<div class="h-20 rounded-lg bg-slate-50"></div>
							</div>
							<div class="h-32 rounded-lg bg-slate-50"></div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</main>

	<footer class="border-t border-slate-200 bg-white py-10">
		<div class="mx-auto max-w-300 px-6">
			<div class="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
				<div class="border-l-2 border-blue-600 pl-4">
					<p class="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Database</p>
					<p class="font-bold text-slate-800">Neon Postgres</p>
				</div>
				<div class="border-l-2 border-slate-200 pl-4">
					<p class="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Framework</p>
					<p class="font-bold text-slate-800">SvelteKit 5</p>
				</div>
				<div class="border-l-2 border-slate-200 pl-4">
					<p class="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Auth</p>
					<p class="font-bold text-slate-800">Lucia Security</p>
				</div>
				<div class="border-l-2 border-slate-200 pl-4">
					<p class="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Styling</p>
					<p class="font-bold text-slate-800">Tailwind CSS</p>
				</div>
			</div>
		</div>
	</footer>
</div>
