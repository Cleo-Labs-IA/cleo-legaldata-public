import type { Metadata } from "next";
import Dashboard from "../components/Dashboard";
import { loadDashboardData } from "@/lib/data";
import fs from "node:fs";
import path from "node:path";
import type { AtlasData } from "@/lib/atlas-types";

export const dynamic = "force-static";

// Standalone Legal Atlas: same content as /general, without the site
// navigation (Products / Playground / Docs) or the API sales callout.
export const metadata: Metadata = {
  title: "Legal Atlas | Cleo Legal Data",
  robots: { index: false, follow: false },
};

export default function AtlasPage() {
  const data = loadDashboardData();
  const atlas = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "public", "data", "atlas-countries.json"), "utf8")
  ) as AtlasData;
  return <Dashboard data={data} isolated atlas={atlas} />;
}
