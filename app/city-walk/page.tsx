import type { Metadata } from "next";
import { VenuePage } from "@/components/VenuePage";

export const metadata: Metadata = { title: "City Walk — Nola Bijou Bistro & Bar", description: "Nola Bijou Bistro & Bar at C2 City Walk, Dubai." };
export default function Page(){ return <VenuePage venue="cityWalk" />; }
