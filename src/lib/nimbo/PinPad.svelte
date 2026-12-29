<script lang="ts">
	import { t } from "#lib/i18n/index.ts";

	let {
		title,
		message = "",
		disabled = false,
		onsubmit,
	}: {
		title: string;
		message?: string;
		disabled?: boolean;
		onsubmit: (code: string) => void;
	} = $props();

	let code = $state("");
</script>

<form
	class="flex flex-col items-center gap-4"
	onsubmit={(event) => {
		event.preventDefault();
		if (disabled || !/^\d{4,8}$/.test(code)) return;
		onsubmit(code);
		code = "";
	}}
>
	<h2 class="text-center text-lg font-semibold">{title}</h2>
	<input
		type="password"
		inputmode="numeric"
		autocomplete="off"
		maxlength="8"
		class="bg-muted w-40 rounded-2xl px-4 py-3 text-center text-2xl tracking-widest"
		aria-label={title}
		bind:value={code}
	/>
	<p role="status" class="text-muted-foreground min-h-5 text-sm">{message}</p>
	<button
		class="bg-primary text-primary-foreground rounded-full px-8 py-2 disabled:opacity-50"
		{disabled}
	>
		{t("browse.nimbo.confirm")}
	</button>
</form>
