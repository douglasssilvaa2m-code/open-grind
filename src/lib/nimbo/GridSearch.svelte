<script lang="ts">
	import { gridState } from "#lib/grid/grid-state.svelte.ts";
	import { t } from "#lib/i18n/index.ts";
	import ListEditor from "./ListEditor.svelte";
	import { lists, search } from "./store.svelte.ts";

	let editing = $state(false);
	const filters = $derived(gridState.filters.current);
	const chips = $derived([
		{
			label: t("browse.nimbo.all"),
			active: !filters.isOnline && !filters.isFresh,
			select: { isOnline: false, isFresh: false },
		},
		{
			label: t("common.filters.online"),
			active: filters.isOnline,
			select: { isOnline: true, isFresh: false },
		},
		{
			label: t("browse.nimbo.new"),
			active: filters.isFresh,
			select: { isOnline: false, isFresh: true },
		},
	]);
</script>

<div class="flex flex-col gap-2">
	<input
		type="search"
		class="bg-card w-full rounded-full border px-4 py-2.5 shadow-sm"
		placeholder={t("browse.nimbo.search")}
		aria-label={t("browse.nimbo.search")}
		bind:value={search.query}
	/>
	<div class="flex flex-wrap gap-2">
		{#each chips as chip (chip.label)}
			<button
				type="button"
				aria-pressed={chip.active}
				class="bg-card aria-pressed:bg-primary aria-pressed:text-primary-foreground rounded-full border px-4 py-1.5 text-sm"
				onclick={() => gridState.filters.set(chip.select)}
			>
				{chip.label}
			</button>
		{/each}
		<button
			type="button"
			class="text-muted-foreground ms-auto text-sm underline"
			onclick={() => (editing = true)}
		>
			{t("browse.nimbo.hiddenWords")}
			{#if lists.hiddenWords.length > 0}({lists.hiddenWords.length}){/if}
		</button>
	</div>
</div>
{#if editing}
	<ListEditor
		list="hiddenWords"
		title={t("browse.nimbo.hiddenWords")}
		hint={t("browse.nimbo.hiddenWordsHint")}
		onclose={() => (editing = false)}
	/>
{/if}
