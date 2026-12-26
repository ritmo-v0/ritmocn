import { notFound } from "next/navigation";
import { generateDocJsonLd, generateDocPageMetadata } from "@/lib/seo/docs";

// Fumadocs
import { createRelativeLink } from "fumadocs-ui/mdx";
import { source } from "@/lib/fumadocs/source";
import { getPageMarkdownUrl } from "@/lib/fumadocs/utils";

// Components & UI
import { JsonLd } from "@/components/json-ld";
import { Twemoji } from "@/components/twemoji";
import { getMDXComponents } from "@/components/mdx";
import {
	DocsBody,
	DocsDescription,
	DocsPage,
	DocsTitle,
	MarkdownCopyButton,
	ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import { GIT_CONFIG, WEBSITE_LOCALE } from "@/lib/seo";

// Metadata
export async function generateMetadata(
	{ params }: PageProps<"/docs/[[...slug]]">
): Promise<Metadata> {
	const { slug } = await params;
	const page = source.getPage(slug);
	if (!page) notFound();

	return generateDocPageMetadata(page);
}

// Static Params
export async function generateStaticParams() {
	return source.generateParams();
}



export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
	const params = await props.params;
	const page = source.getPage(params.slug);
	if (!page) notFound();

	const { body: MDX, toc } = await page.data.load();
	const { title, description, lastModified } = page.data;
	const markdownUrl = getPageMarkdownUrl(page);
	const githubUrl = `https://github.com/${GIT_CONFIG.user}/${GIT_CONFIG.repo}/blob/${GIT_CONFIG.branch}/content/docs/${encodeURI(page.path)}`;

	return (
		<DocsPage
			toc={toc.filter(t => t.depth <= 3)}
			full={page.data.full}
		>
			<JsonLd data={generateDocJsonLd(page)} />
			<DocsTitle>
				<Twemoji>{title}</Twemoji>
			</DocsTitle>
			<DocsDescription className="mb-0" data-description>
				<Twemoji>{description}</Twemoji>
			</DocsDescription>
			<div className="flex flex-row items-center gap-2 pb-6 border-b">
				<MarkdownCopyButton markdownUrl={markdownUrl} />
				<ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={githubUrl} />
			</div>
			<DocsBody>
				<MDX components={getMDXComponents({
					a: createRelativeLink(source, page),
				})} />
			</DocsBody>
			{lastModified && (
				<p className="text-sm text-fd-muted-foreground">
					Last updated on {lastModified.toLocaleDateString(WEBSITE_LOCALE, {
						year: "numeric",
						month: "short",
						day: "numeric",
						timeZone: "UTC",
					})}
				</p>
			)}
		</DocsPage>
	);
}