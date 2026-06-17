<script lang="ts">
	let { form } = $props();
</script>

<div class="flex min-h-screen items-center justify-center bg-slate-50 px-4">
	<div class="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-8 shadow-xl">
		<div class="mb-8 text-center">
			<h2 class="text-2xl font-bold text-slate-900">Sign In</h2>
			<p class="mt-2 text-sm text-slate-500">Enter credentials to access the BI Dashboard</p>
		</div>

		{#if form?.message}
			<div
				class="mb-6 rounded-lg border border-red-100 bg-red-50 p-3 text-center text-sm font-medium text-red-600"
			>
				{form.message}
			</div>
		{/if}

		<form method="POST" action="?/login" class="space-y-4">
			<div>
				<label for="username" class="mb-1 block px-1 text-xs font-bold text-slate-500 uppercase"
					>Username</label
				>
				<input
					type="text"
					name="username"
					class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
					required
				/>
			</div>

			<div>
				<label for="password" class="mb-1 block px-1 text-xs font-bold text-slate-500 uppercase"
					>Password</label
				>
				<input
					type="password"
					name="password"
					class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
					required
				/>
			</div>

			<button
				type="submit"
				class="mt-4 w-full rounded-xl bg-blue-600 py-3 font-bold text-white shadow-md transition-all hover:bg-blue-700"
			>
				Access Dashboard
			</button>
		</form>
	</div>
</div>
