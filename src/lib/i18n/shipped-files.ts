import type { CatalogJson } from "./catalog-files";

export const shippedFiles = import.meta.glob<CatalogJson>(
	[
		"./locales/pt-BR/*.json",
	],
	{ import: "default" },
);
