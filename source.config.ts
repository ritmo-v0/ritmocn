import { defineConfig } from "fumadocs-mdx/config";

// Markdown
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

// See https://fumadocs.dev/docs/mdx/global for more info
export default defineConfig({
	mdxOptions: {
		remarkPlugins: [
			remarkBreaks,
			[remarkGfm, { singleTilde: false }],
		],
		rehypeCodeOptions: {
			themes: {
				light: "everforest-light",
				dark: "everforest-dark",
			},
		},
		remarkImageOptions: {
			placeholder: "blur",
		},
	},
});