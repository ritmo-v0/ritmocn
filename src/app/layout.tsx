import "@/app/globals.css";
import { cn } from "cn";
import { getBaseUrl } from "@/lib/utils";
import { generatePageTitle, generateSocialMetadata } from "@/lib/seo/utils";

// Components & UI
import { RootProvider } from "fumadocs-ui/provider/next";
import { JsonLd } from "@/components/json-ld";

// Fonts
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
const Allo = localFont({
	src: [
		{ path: "./fonts/Allo.woff2", weight: "100 900", style: "normal" },
		{ path: "./fonts/Allo-Oblique.woff2", weight: "400", style: "italic" },
		{ path: "./fonts/Allo-SemiBoldOblique.woff2", weight: "600", style: "italic" },
	],
	display: "swap",
	variable: "--font-allo",
	// adjustFontFallback: false,
	// declarations: [
	// 	{ prop: "size-adjust", value: "101%" },
	// 	{ prop: "ascent-override", value: "114.85%" },  // 116.0 ÷ 1.01
	// 	{ prop: "descent-override", value: "28.51%" },  //  28.8 ÷ 1.01
	// 	{ prop: "line-gap-override", value: "0%" },
	// ],
});
const JetBrainsMono = JetBrains_Mono({
	weight: "variable",
	style: ["normal"],
	display: "swap",
	subsets: ["latin"],
	variable: "--font-jetbrains-mono",
	preload: false,
});

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import {
	PERSON_JSON_LD,
	WEBSITE_DESCRIPTION,
	WEBSITE_LOCALE,
	WEBSITE_NAME,
	WEBSITE_JSON_LD,
} from "@/lib/seo";
import {
	ICON_APPLE_PATH,
	ICON_DARK_PATH,
	ICON_PATH,
} from "@/lib/seo/images";
const title = WEBSITE_NAME;
const description = WEBSITE_DESCRIPTION;
const url = "/";

// Metadata
export const metadata: Metadata = {
	metadataBase: getBaseUrl(),
	title: {
		default: title,
		template: generatePageTitle(),
	},
	description,
	...generateSocialMetadata({ title, description, url }),
	icons: {
		icon: [
			{ url: ICON_PATH },
			{ url: ICON_DARK_PATH, media: "(prefers-color-scheme: dark)" },
		],
		apple: [{ url: ICON_APPLE_PATH }],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};



export default async function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang={WEBSITE_LOCALE}
			data-scroll-behavior="smooth"
			className={cn(
				Allo.variable,
				JetBrainsMono.variable,
			)}
			suppressHydrationWarning
		>
			<head>
				<link rel="describedby" href="/llms.txt" />
				<JsonLd data={[PERSON_JSON_LD, WEBSITE_JSON_LD]} />
			</head>
			<body>
				<RootProvider theme={{ defaultTheme: "dark", enableSystem: false }}>
					<div className="flex flex-col min-h-svh isolate">
						{children}
					</div>
				</RootProvider>
			</body>
		</html>
	);
}