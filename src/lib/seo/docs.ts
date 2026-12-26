// `next.config.ts` cannot resolve `@/`
import { getPageImage } from "../fumadocs/utils";
import { generatePageTitle, generateSocialMetadata } from "./utils";
import { getBaseUrl } from "../utils";

// Types & Interfaces
import type { Metadata } from "next";
import type { CreativeWork, TechArticle } from "schema-dts";
import type { InferPageType } from "fumadocs-core/source";
import type { source } from "@/lib/fumadocs/source";
type DocPage = InferPageType<typeof source>;

// Constants & Variables
import { PERSON_ID, WEBSITE_ID, WEBSITE_LOCALE, WEBSITE_NAME } from ".";
const ORIGIN = getBaseUrl().origin;

export const DOCS_ID = `${ORIGIN}/#docs` as const;
export const DOCS_PAGE_PATH = "/docs" as const;
export const DOCS_JSON_LD: CreativeWork = {
	"@type": "CreativeWork",
	"@id": DOCS_ID,
	name: `${WEBSITE_NAME} Docs`,
	url: `${ORIGIN}${DOCS_PAGE_PATH}`,
	inLanguage: WEBSITE_LOCALE,
	author: { "@id": PERSON_ID },
	publisher: { "@id": PERSON_ID },
	isPartOf: { "@id": WEBSITE_ID },
};



export function generateDocPageMetadata(page: DocPage): Metadata {
	const { title, description, publishedAt, lastModified } = page.data;
	const url = getDocPageUrl(page);

	return {
		title,
		description,
		...generateSocialMetadata({
			type: "article",
			title: generatePageTitle({ title }),
			description,
			url,
			images: getDocPageImage(page).url,
			publishedTime: publishedAt.toISOString(),
			modifiedTime: lastModified?.toISOString(),
			alternates: {
				types: { "text/markdown": `${url}.md` },
			},
		}),
	};
}

export function generateDocJsonLd(page: DocPage): TechArticle {
	const { title, description, publishedAt, lastModified } = page.data;
	const url = getDocPageUrl(page);

	return {
		"@type": "TechArticle",
		"@id": getDocJsonLdId(page),
		headline: title,
		description,
		image: `${ORIGIN}${getDocPageImage(page).url}`,
		author: { "@id": PERSON_ID },
		publisher: { "@id": PERSON_ID },
		datePublished: publishedAt.toISOString(),
		dateModified: lastModified?.toISOString(),
		url,
		inLanguage: WEBSITE_LOCALE,
		isPartOf: { "@id": DOCS_ID },
		mainEntityOfPage: url,
		speakable: {
			"@type": "SpeakableSpecification",
			cssSelector: ["h1", "[data-description]"],
		},
	};
}

export function getDocPageUrl(page: DocPage) {
	return `${ORIGIN}${page.url}` as const;
}

export function getDocPageImage(page: DocPage) {
	return getPageImage(page, DOCS_PAGE_PATH);
}

function getDocJsonLdId(page: DocPage) {
	return `${getDocPageUrl(page)}#article` as const;
}