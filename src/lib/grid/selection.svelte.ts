import { SvelteSet } from "svelte/reactivity";

import { registerAccountCache } from "#lib/api/account-caches.ts";
import { blockUser } from "#lib/api/browse/blocks.ts";

export const MAX_SELECTION = 30;
const PAUSE_MS = 1500;

class Selection {
	active = $state(false);
	ids = new SvelteSet<number>();
	running = $state(false);
	done = $state(0);
	total = $state(0);
	failed = $state(false);
	#stopped = false;

	start() {
		this.active = true;
		this.failed = false;
	}

	cancel() {
		this.#stopped = true;
		this.active = false;
		this.ids.clear();
	}

	toggle(id: number) {
		if (this.running) return;
		if (this.ids.has(id)) this.ids.delete(id);
		else if (this.ids.size < MAX_SELECTION) this.ids.add(id);
	}

	/** Blocks one at a time, with a pause, and stops at the first error. */
	async blockSelected() {
		if (this.running) return;
		const queue = [...this.ids];
		this.running = true;
		this.failed = false;
		this.#stopped = false;
		this.done = 0;
		this.total = queue.length;
		try {
			for (const profileId of queue) {
				if (this.#stopped) break;
				await blockUser({ profileId });
				this.ids.delete(profileId);
				this.done += 1;
				if (this.done < this.total)
					await new Promise((resolve) => setTimeout(resolve, PAUSE_MS));
			}
			if (this.ids.size === 0) this.active = false;
		} catch (error) {
			console.error(error);
			this.failed = true;
		} finally {
			this.running = false;
		}
	}
}

export const selection = new Selection();
registerAccountCache({ reset: () => selection.cancel() });
