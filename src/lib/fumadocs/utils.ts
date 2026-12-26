import { createGetUrl } from "fumadocs-core/source";



export function getPageImage(
	page: { slugs: string[]; locale?: string },
	route: string
) {
	const segments = [...page.slugs, "image.webp"];
	const getImageUrl = createGetUrl(`/og${route}`);

	return {
		segments,
		url: getImageUrl(segments, page.locale),
	};
}

export function getPageMarkdownUrl(page: { url: string }) {
	return `${page.url}.md`;
}