import { notFound } from "next/navigation";
import { docsLlms } from "@/lib/fumadocs/source";

// Static Params
export async function generateStaticParams() {
	const files = await docsLlms.files();

	// `/llms.txt` and `/llms-full.txt` have their own routes
	return files
		.filter(file => !/^\/llms(-full)?\.txt$/.test(file))
		.map(file => ({ path: decodeURI(file).slice(1).split("/") }));
}

// Route Segment Config
export const revalidate = false;
export const dynamicParams = false;



export async function GET(
	_req: Request,
	{ params }: RouteContext<"/llms.mdx/[...path]">
) {
	const { path } = await params;
	return (await docsLlms.serve(`/${path.join("/")}`)) ?? notFound();
}