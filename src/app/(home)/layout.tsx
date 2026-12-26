// Components & UI
import { HomeLayout } from "fumadocs-ui/layouts/home";

// Constants & Variables
import { baseOptions } from "@/lib/fumadocs/layout.shared";



export default function Layout({ children }: LayoutProps<"/">) {
	const options = baseOptions();

	return (
		<HomeLayout
			{...options}
			links={[
				...(options.links ?? []),
				{
					text: "Docs",
					url: "/docs",
				},
			]}
		>
			{children}
		</HomeLayout>
	);
}