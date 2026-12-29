<script lang="ts">
	import { Button } from "#lib/components/ui/button/index.ts";
	import { MAX_SELECTION, selection } from "#lib/grid/selection.svelte.ts";
	import { t } from "#lib/i18n/index.ts";

	let confirming = $state(false);
</script>

<div class="bottom-nav-clear fixed inset-x-4 z-20 flex justify-start">
	{#if !selection.active}
		<Button class="h-11 rounded-full shadow-lg" onclick={() => selection.start()}>
			{t("browse.select.start")}
		</Button>
	{:else}
		<div class="bg-card flex w-full flex-col gap-2 rounded-3xl border p-3 shadow-lg">
			<p role="status" class="text-sm font-medium">
				{#if selection.running}
					{t("browse.select.progress", { done: String(selection.done), total: String(selection.total) })}
				{:else if selection.failed}
					{t("browse.select.failed")}
				{:else if confirming}
					{t("browse.select.confirm", { count: selection.ids.size })}
				{:else if selection.ids.size >= MAX_SELECTION}
					{t("browse.select.limit", { count: MAX_SELECTION })}
				{:else}
					{t("browse.select.count", { count: selection.ids.size })}
				{/if}
			</p>
			<div class="flex gap-2">
				<Button
					variant="secondary"
					class="h-11 flex-1 rounded-full"
					onclick={() => {
						confirming = false;
						selection.cancel();
					}}
				>
					{t(selection.running ? "browse.select.stop" : "browse.select.cancel")}
				</Button>
				<Button
					class="h-11 flex-1 rounded-full"
					disabled={selection.running || selection.ids.size === 0}
					onclick={() => {
						if (!confirming) {
							confirming = true;
							return;
						}
						confirming = false;
						void selection.blockSelected();
					}}
				>
					{t(confirming ? "browse.select.yes" : "browse.select.block")}
				</Button>
			</div>
		</div>
	{/if}
</div>
