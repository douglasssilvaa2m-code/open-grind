<script lang="ts">
	import { t } from "#lib/i18n/index.ts";
	import PinPad from "./PinPad.svelte";
	import { checkPin, pin, removePin, setPin } from "./store.svelte.ts";

	let { onclose }: { onclose: () => void } = $props();

	let step = $state<"current" | "new" | "repeat">(
		pin.enabled ? "current" : "new",
	);
	let first = "";
	let message = $state("");

	const open = (dialog: HTMLDialogElement) => dialog.showModal();

	async function submit(code: string) {
		message = "";
		if (step === "current") {
			if (await checkPin(code)) {
				removePin();
				onclose();
			} else message = t("browse.nimbo.wrongPin");
		} else if (step === "new") {
			first = code;
			step = "repeat";
		} else if (code === first) {
			await setPin(code);
			onclose();
		} else {
			step = "new";
			message = t("browse.nimbo.pinMismatch");
		}
	}
</script>

<dialog
	{@attach open}
	{onclose}
	class="bg-card text-foreground m-auto w-[min(20rem,calc(100vw-2rem))] rounded-3xl border p-6 backdrop:bg-black/50"
>
	<PinPad
		title={step === "current"
			? t("browse.nimbo.removePin")
			: step === "new"
				? t("browse.nimbo.newPin")
				: t("browse.nimbo.repeatPin")}
		{message}
		onsubmit={(code) => void submit(code)}
	/>
	<form method="dialog" class="mt-3 text-center">
		<button class="text-muted-foreground text-sm underline">
			{t("browse.nimbo.cancel")}
		</button>
	</form>
</dialog>
