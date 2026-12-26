// Types & Interfaces
export type OgImageProps = {
	title: string;
	description?: string;
	logoSrc?: string;
	site?: React.ReactNode;
};



export function OgImage({
	title,
	description,
	logoSrc,
	site
}: OgImageProps) {
	return (
		<div tw="flex flex-col gap-8 size-full p-20 bg-background text-foreground">
			{/* Site */}
			<div tw="flex items-center gap-5 text-4xl">
				{logoSrc && (
					<div
						tw="size-12 bg-contain"
						style={{ backgroundImage: `url(${logoSrc})` }}
					/>
				)}
				<span tw="font-semibold">{site}</span>
			</div>

			{/* Metadata */}
			<div tw="grow flex flex-col justify-end gap-6">
				<h1
					tw="font-bold text-6xl/tight tracking-tight text-balance text-ellipsis"
					style={{ lineClamp: 2 }}
				>
					{title}
				</h1>
				{description && (
					<p tw="text-4xl/normal text-muted-foreground text-pretty text-ellipsis">
						{description}
					</p>
				)}
			</div>
		</div>
	);
}