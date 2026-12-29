<script lang="ts">
	import { page } from "$app/state";
	import CaretRightIcon from "phosphor-svelte/lib/CaretRightIcon";

	import * as Item from "#lib/components/ui/item/index.ts";
	import { t } from "#lib/i18n/index.ts";
	import PinSetup from "#lib/nimbo/PinSetup.svelte";
	import { disguiseAvailable } from "#lib/platform/disguise.svelte.ts";
	import { RovingFocusState } from "#lib/util/roving-focus-state.svelte.ts";

	const rows = new RovingFocusState({
		keys: () => (disguiseAvailable() ? ["discreetIcon", "pin"] : ["pin"]),
		orientation: "both",
		openerScope: page.url.pathname,
	});

	let settingPin = $state(false);
</script>

{#snippet rowContent({ title }: { title: string })}
	<Item.Content class="min-w-0">
		<Item.Title class="inline-block max-w-full min-w-0 truncate">
			{title}
		</Item.Title>
	</Item.Content>
	<Item.Actions class="min-w-0">
		<CaretRightIcon class="size-4 shrink-0" />
	</Item.Actions>
{/snippet}
<div class="contents" {@attach rows.container}>
	{#if disguiseAvailable()}
		<Item.Root variant="outline">
			{#snippet child({ props })}
				<a
					href="/settings/app/discreet-icon"
					{...props}
					{@attach rows.item("discreetIcon")}
				>
					{@render rowContent({
						title: t("settings.app.discreetAppIcon.title"),
					})}
				</a>
			{/snippet}
		</Item.Root>
	{/if}
	<Item.Root variant="outline">
		{#snippet child({ props })}
			<a
				href="#/"
				{...props}
				onclick={(event) => {
					event.preventDefault();
					settingPin = true;
				}}
				{@attach rows.item("pin")}
			>
				{@render rowContent({ title: t("settings.app.pin.title") })}
			</a>
		{/snippet}
	</Item.Root>
</div>
{#if settingPin}
	<PinSetup onclose={() => (settingPin = false)} />
{/if}
