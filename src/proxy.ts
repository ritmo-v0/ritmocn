import { type NextRequest, NextResponse } from "next/server";
import { isMarkdownPreferred, rewritePath } from "fumadocs-core/negotiation";

// Constants & Variables
import { DOCS_PAGE_PATH } from "@/lib/seo/docs";

const { rewrite: rewriteDocs } = rewritePath(
	`${DOCS_PAGE_PATH}{/*path}`,
	`/llms.mdx${DOCS_PAGE_PATH}{/*path}.md`,
);



export default function proxy(request: NextRequest) {
	const pathname = request.nextUrl.pathname;

	if (isMarkdownPreferred(request) && !/\.(md|txt)$/.test(pathname)) {
		const result = rewriteDocs(pathname);
		if (result) return NextResponse.rewrite(new URL(result, request.nextUrl), {
			headers: { Vary: "Accept" },
		});
	}

	return NextResponse.next();
}