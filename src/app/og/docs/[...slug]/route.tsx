import path from "node:path";
import fs from "node:fs/promises";
import { notFound } from "next/navigation";
import { source } from "@/lib/fumadocs/source";
import { getDocPageImage } from "@/lib/seo/docs";

// Takumi
import { ImageResponse } from "takumi-js/response";

// Components & UI
import { OgImage } from "@/components/og-image";

// Constants & Variables
import { WEBSITE_NAME } from "@/lib/seo";
import { ICON_DARK_PATH } from "@/lib/seo/images";

// Static Params
export function generateStaticParams() {
	return source.getPages().map(page => ({
		lang: page.locale,
		slug: getDocPageImage(page).segments,
	}));
}

// Route Segment Config
export const revalidate = false;



export async function GET(
	_req: Request,
	{ params }: RouteContext<"/og/docs/[...slug]">
) {
	const { slug } = await params;
	const page = source.getPage(slug.slice(0, -1));
	if (!page) notFound();

	return new ImageResponse(
		<OgImage
			title={page.data.title}
			description={page.data.description}
			logoSrc={ICON_DARK_PATH}
			site={WEBSITE_NAME}
		/>,
		{
			width: 1200,
			height: 630,
			format: "webp",
			css: [
				`@import "tailwindcss";`,
				`:root { --color-background: oklch(0.21 0.009 62); --color-foreground: oklch(0.93 0.02 71); --color-muted-foreground: oklch(0.74 0.02 71); }`,
			],
			fonts: [
				{
					name: "Allo",
					data: () => fs.readFile(path.join(process.cwd(), "src/app/fonts/Allo.woff2")),
				},
			],
			images: [
				{
					src: ICON_DARK_PATH,
					data: () => fs.readFile(path.join(process.cwd(), "public", ICON_DARK_PATH)),
				}
			],
		}
	);
}