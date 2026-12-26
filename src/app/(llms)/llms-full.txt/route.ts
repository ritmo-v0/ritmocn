import { notFound } from "next/navigation";
import { docsLlms } from "@/lib/fumadocs/source";

// Route Segment Config
export const revalidate = false;



export async function GET() {
	return (await docsLlms.serve("/llms-full.txt")) ?? notFound();
}