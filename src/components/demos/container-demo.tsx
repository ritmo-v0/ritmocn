"use client";
import "dialkit/styles.css";
import { useState } from "react";

// Components & UI
import { Slider } from "dialkit";
import { Container } from "@/components/ui/container";



export function ContainerDemo() {
	const [width, setWidth] = useState(320);
	const [padding, setPadding] = useState(16);

	return (
		<div className="not-prose flex flex-col gap-4">
			<div className="rounded-lg bg-fd-muted py-6">
				<Container
					width={width}
					className="bg-fd-primary/15"
					style={{ "--container-px": `${padding}px` } as React.CSSProperties}
				>
					<div className="bg-fd-background py-8 text-center text-sm tabular-nums">
						Content, up to {width}px
					</div>
				</Container>
			</div>
			<div className="dialkit-root grid gap-2 min-h-20 sm:grid-cols-2 sm:min-h-9">
				<Slider
					label="width"
					value={width}
					onChange={setWidth}
					min={160}
					max={640}
					step={10}
					unit="px"
				/>
				<Slider
					label="--container-px"
					value={padding}
					onChange={setPadding}
					min={0}
					max={64}
					step={4}
					unit="px"
				/>
			</div>
		</div>
	);
}