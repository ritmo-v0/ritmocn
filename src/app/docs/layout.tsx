import { source } from "@/lib/fumadocs/source";

// Components & UI
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { JsonLd } from "@/components/json-ld";

// Constants & Variables
import { baseOptions } from "@/lib/fumadocs/layout.shared";
import { DOCS_JSON_LD } from "@/lib/seo/docs";



export default function Layout({ children }: LayoutProps<"/docs">) {
	return (
		<DocsLayout tree={source.getPageTree()} {...baseOptions()}>
			<JsonLd data={DOCS_JSON_LD} />
			{children}
		</DocsLayout>
	);
}