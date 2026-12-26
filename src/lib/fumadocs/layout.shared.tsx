// Icons & Images
import { IconBrandX } from "@tabler/icons-react";

// Types & Interfaces
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

// Constants & Variables
import { WEBSITE_NAME, GIT_CONFIG } from "@/lib/seo";



export function baseOptions(): BaseLayoutProps {
	return {
		nav: {
			title: (
				<>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 96 96"
						className="size-6"
						aria-hidden="true"
					>
						<rect
							className="fill-fd-primary/10"
							x="0" y="0"
							width="96" height="96"
							rx="24" ry="24"
						/>
						<g
							className="fill-none stroke-fd-primary stroke-6"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="M27 69 69 27V69" />
							<path d="m55,27h-15.75c-6.765,0-12.25,5.485-12.25,12.25h0c0,6.766,5.485,12.25,12.25,12.25h19.25" />
						</g>
					</svg>
					<span>{WEBSITE_NAME}</span>
				</>
			),
		},
		links: [
			{
				type: "icon",
				icon: <IconBrandX />,
				text: "X",
				label: "X (@ritmo_v0)",
				url: "https://x.com/ritmo_v0",
				external: true,
			}
		],
		githubUrl: `https://github.com/${GIT_CONFIG.user}/${GIT_CONFIG.repo}`,
	};
}