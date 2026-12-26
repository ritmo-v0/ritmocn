// `next.config.ts` cannot resolve `@/`
import { getBaseUrl } from "../utils";

// Types & Interfaces
import type { Person, WebSite } from "schema-dts";

// Constants & Variables
const ORIGIN = getBaseUrl().origin;

export const PERSON_ID = `${ORIGIN}/#person`;
export const PERSON_JSON_LD: Person = {
	"@type": "Person",
	"@id": PERSON_ID,
	name: "ritmo_v0",
	url: "https://ritmo.dev",
	sameAs: [
		"https://ritmo.dev/#person",
		"https://github.com/ritmo-v0",
	],
};

export const WEBSITE_ID = `${ORIGIN}/#website` as const;
export const WEBSITE_NAME = "ritmocn";
export const WEBSITE_DESCRIPTION = "An opinionated collection of components and patterns built by Ritmo.";
export const WEBSITE_LOCALE = "en-US";
export const WEBSITE_JSON_LD: WebSite = {
	"@type": "WebSite",
	"@id": WEBSITE_ID,
	name: WEBSITE_NAME,
	description: WEBSITE_DESCRIPTION,
	url: ORIGIN,
	inLanguage: WEBSITE_LOCALE,
	author: { "@id": PERSON_ID },
	publisher: { "@id": PERSON_ID },
};

export const GIT_CONFIG = {
	user: "ritmo-v0",
	repo: WEBSITE_NAME,
	branch: "main",
} as const;