<script lang="ts">
	import { t } from "#lib/i18n/index.ts";
	import ListEditor from "./ListEditor.svelte";
	import { lists } from "./store.svelte.ts";

	let { onpick }: { onpick: (text: string) => void } = $props();

	let open = $state(false);
	let editing = $state(false);
</script>

<div class="flex items-center gap-2 overflow-x-auto" data-scroll-intent="x">
	<button
		type="button"
		aria-expanded={open}
		class="bg-card shrink-0 rounded-full border px-3 py-1 text-sm"
		onclick={() => (open = !open)}
	>
		⚡ {t("browse.nimbo.quickReplies")}
	</button>
	{#if open}
		{#each lists.quickReplies as reply (reply)}
			<button
				type="button"
				class="bg-card max-w-48 shrink-0 truncate rounded-full border px-3 py-1 text-sm"
				onclick={() => {
					open = false;
					onpick(reply);
				}}
			>
				{reply}
			</button>
		{/each}
		<button
			type="button"
			class="text-primary shrink-0 px-2 text-sm font-medium"
			onclick={() => (editing = true)}
		>
			{t("browse.nimbo.edit")}
		</button>
	{/if}
</div>
{#if editing}
	<ListEditor
		list="quickReplies"
		title={t("browse.nimbo.quickReplies")}
		hint={t("browse.nimbo.quickRepliesHint")}
		onclose={() => (editing = false)}
	/>
{/if}
