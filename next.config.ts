import { createMDX } from "fumadocs-mdx/next";

// Types & Interfaces
import type { NextConfig } from "next";

// Constants & Variables
import { CSP_HEADER_VALUE } from "@/lib/csp";
import { DOCS_PAGE_PATH } from "@/lib/seo/docs";

// Config
const config: NextConfig = {
	headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{
						key: "Strict-Transport-Security",
						value: "max-age=63072000; includeSubDomains; preload"
					},
					{
						key: "X-Content-Type-Options",
						value: "nosniff",
					},
					{
						key: "Content-Security-Policy",
						value: CSP_HEADER_VALUE,
					},
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
				],
			},
		];
	},
	rewrites() {
		return [
			// @vercel/routing-utils
			{
				source: `${DOCS_PAGE_PATH}.md`,
				destination: `/llms.mdx${DOCS_PAGE_PATH}.md`,
			},
			...["md", "txt"].map(ext => ({
				source: `${DOCS_PAGE_PATH}/:path*.${ext}`,
				destination: `/llms.mdx${DOCS_PAGE_PATH}/:path*.${ext}`,
			})),
		];
	},
	devIndicators: false,
	serverExternalPackages: ["@takumi-rs/core"],
	typedRoutes: true,
	agentRules: false,
	experimental: {
		agentUpgrade: false,
	},
};

const withMDX = createMDX();
export default withMDX(config);