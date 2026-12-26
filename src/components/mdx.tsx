// Components & UI
import defaultMdxComponents from "fumadocs-ui/mdx";
import { ImageZoom } from "fumadocs-ui/components/image-zoom";

// Types & Interfaces
import type { MDXComponents } from "mdx/types";

declare global {
	type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}



export function getMDXComponents(components?: MDXComponents) {
	return {
		...defaultMdxComponents,
		// biome-ignore lint/suspicious/noExplicitAny: `src` is never Blob
		img: (props) => <ImageZoom {...(props as any)} />,
		...components,
	} satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;