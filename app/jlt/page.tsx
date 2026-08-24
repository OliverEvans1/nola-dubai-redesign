import type { Metadata } from "next";
import { VenuePage } from "@/components/VenuePage";

export const metadata: Metadata = { title: "JLT — Nola Eatery & Social House", description: "Nola Eatery & Social House at Cluster P, JLT, Dubai." };
export default function Page(){ return <VenuePage venue="jlt" />; }
