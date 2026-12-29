<script lang="ts">
	import { t } from "#lib/i18n/index.ts";
	import { addToList, lists, removeFromList } from "./store.svelte.ts";

	let {
		list,
		title,
		hint,
		onclose,
	}: {
		list: "quickReplies" | "hiddenWords";
		title: string;
		hint: string;
		onclose: () => void;
	} = $props();

	let draft = $state("");

	const open = (dialog: HTMLDialogElement) => dialog.showModal();
</script>

<dialog
	{@attach open}
	{onclose}
	class="bg-card text-foreground m-auto max-h-[80dvh] w-[min(22rem,calc(100vw-2rem))] rounded-3xl border p-5 backdrop:bg-black/50"
>
	<h2 class="text-lg font-semibold">{title}</h2>
	<p class="text-muted-foreground mt-1 text-sm">{hint}</p>
	<form
		class="mt-4 flex gap-2"
		onsubmit={(event) => {
			event.preventDefault();
			addToList(list, draft);
			draft = "";
		}}
	>
		<input
			class="bg-muted min-w-0 flex-1 rounded-full px-4 py-2"
			bind:value={draft}
			maxlength="200"
			aria-label={title}
		/>
		<button class="bg-primary text-primary-foreground rounded-full px-4">
			{t("browse.nimbo.add")}
		</button>
	</form>
	<ul class="mt-3 flex flex-col gap-2">
		{#each lists[list] as item (item)}
			<li class="flex items-center gap-2 rounded-2xl border px-3 py-2">
				<span class="min-w-0 flex-1 break-words">{item}</span>
				<button
					type="button"
					class="text-muted-foreground text-sm underline"
					onclick={() => removeFromList(list, item)}
				>
					{t("browse.nimbo.remove")}
				</button>
			</li>
		{/each}
	</ul>
	<form method="dialog" class="mt-4 text-end">
		<button class="text-primary font-medium">
			{t("browse.nimbo.done")}
		</button>
	</form>
</dialog>
