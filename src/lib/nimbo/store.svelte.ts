type ListKey = "quickReplies" | "hiddenWords";

function read(key: string): string | null {
	try {
		return localStorage.getItem(`nimbo.${key}`);
	} catch {
		return null;
	}
}

function write(key: string, value: string | null) {
	try {
		if (value === null) localStorage.removeItem(`nimbo.${key}`);
		else localStorage.setItem(`nimbo.${key}`, value);
	} catch (error) {
		console.error(error);
	}
}

function readList(key: ListKey): string[] {
	try {
		const value: unknown = JSON.parse(read(key) ?? "[]");
		return Array.isArray(value)
			? value.filter((item) => typeof item === "string")
			: [];
	} catch {
		return [];
	}
}

export const lists = $state({
	quickReplies: readList("quickReplies"),
	hiddenWords: readList("hiddenWords"),
});

export function addToList(key: ListKey, value: string) {
	const item = value.trim();
	if (item === "" || lists[key].includes(item)) return;
	lists[key] = [...lists[key], item];
	write(key, JSON.stringify(lists[key]));
}

export function removeFromList(key: ListKey, item: string) {
	lists[key] = lists[key].filter((other) => other !== item);
	write(key, JSON.stringify(lists[key]));
}

export const search = $state({ query: "" });

const plain = (text: string) =>
	text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Profiles not loaded yet have no name, so they stay until they resolve. */
export function matchesNames(name: string | null | undefined): boolean {
	if (name === undefined) return true;
	const text = plain(name ?? "");
	if (lists.hiddenWords.some((word) => text.includes(plain(word))))
		return false;
	return text.includes(plain(search.query.trim()));
}

export const pin = $state({ enabled: read("pin") !== null });

async function digest(salt: string, code: string) {
	const bytes = await crypto.subtle.digest(
		"SHA-256",
		new TextEncoder().encode(`${salt}:${code}`),
	);
	return Array.from(new Uint8Array(bytes), (byte) =>
		byte.toString(16).padStart(2, "0"),
	).join("");
}

export async function setPin(code: string) {
	const salt = crypto.randomUUID();
	write("pin", `${salt}:${await digest(salt, code)}`);
	pin.enabled = true;
}

export async function checkPin(code: string) {
	const [salt = "", hash = ""] = (read("pin") ?? "").split(":");
	return (await digest(salt, code)) === hash;
}

export function removePin() {
	write("pin", null);
	pin.enabled = false;
}
