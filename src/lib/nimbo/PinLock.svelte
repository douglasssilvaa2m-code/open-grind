<script lang="ts">
	import { onMount } from "svelte";

	import { t } from "#lib/i18n/index.ts";
	import PinPad from "./PinPad.svelte";
	import { checkPin, pin } from "./store.svelte.ts";

	// Short trips to the photo picker or the browser must not lock the app.
	const GRACE_MS = 30_000;
	const MAX_TRIES = 5;
	const COOLDOWN_MS = 30_000;

	let locked = $state(pin.enabled);
	let failures = 0;
	let message = $state("");
	let cooling = $state(false);

	const open = (dialog: HTMLDialogElement) => dialog.showModal();

	onMount(() => {
		let hiddenAt: number | null = null;
		const onVisibility = () => {
			if (document.visibilityState === "hidden") hiddenAt = Date.now();
			else if (
				pin.enabled &&
				hiddenAt !== null &&
				Date.now() - hiddenAt > GRACE_MS
			)
				locked = true;
		};
		document.addEventListener("visibilitychange", onVisibility);
		return () =>
			document.removeEventListener("visibilitychange", onVisibility);
	});

	async function unlock(code: string) {
		if (await checkPin(code)) {
			failures = 0;
			message = "";
			locked = false;
			return;
		}
		message = t("browse.nimbo.wrongPin");
		if (++failures < MAX_TRIES) return;
		failures = 0;
		cooling = true;
		message = t("browse.nimbo.wait");
		setTimeout(() => {
			cooling = false;
			message = "";
		}, COOLDOWN_MS);
	}
</script>

{#if locked}
	<dialog
		{@attach open}
		oncancel={(event) => event.preventDefault()}
		onclose={(event) => {
			if (locked) event.currentTarget.showModal();
		}}
		class="bg-background text-foreground m-0 h-dvh max-h-none w-screen max-w-none place-content-center p-6 open:grid"
	>
		<PinPad
			title={t("browse.nimbo.enterPin")}
			{message}
			disabled={cooling}
			onsubmit={(code) => void unlock(code)}
		/>
	</dialog>
{/if}
