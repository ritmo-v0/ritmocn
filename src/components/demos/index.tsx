"use client";
import dynamic from "next/dynamic";



export const ContainerDemo = dynamic(() =>
	import("./container-demo").then(m => m.ContainerDemo)
);