import { z } from "zod";
import { llms, loader } from "fumadocs-core/source";
import { defineDocs } from "fumadocs-mdx/macro";

// Constants & Variables
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { DOCS_PAGE_PATH } from "@/lib/seo/docs";

// See https://fumadocs.dev/docs/mdx/macro for more info
const docs = defineDocs({
	dir: "content/docs",
	docs: {
		schema: pageSchema.extend({
			publishedAt: z.iso.date().transform(date => new Date(date)),
		}),
		lastModified: true,
	},
	meta: {
		schema: metaSchema,
	},
});



// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader(docs.toFumadocsSource(), {
	baseUrl: DOCS_PAGE_PATH,
});

export const docsLlms = llms(source, {
	renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText("processed")}`,
});