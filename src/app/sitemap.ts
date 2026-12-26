import { source } from "@/lib/fumadocs/source";
import { getBaseUrl } from "@/lib/utils";

// Types & Interfaces
import type { MetadataRoute } from "next";



export default function sitemap(): MetadataRoute.Sitemap {
	const origin = getBaseUrl().origin;

	return [
		{ url: origin },
		...source.getPages().map(page => ({
			url: `${origin}${page.url}`,
			lastModified: page.data.lastModified,
		})),
	];
}