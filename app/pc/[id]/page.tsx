import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";

interface Specs {
  Brand: string;
  Model: string;
  CPU: string;
  Cores: string;
  Threads: string;
  BaseSpeed_MHz: string;
  RAM_GB: string;
  RAM_Speed_MHz: string;
  RAM_Type: string;
  Storage: { Model: string; Size_GB: number; Type: string }[];
  GPU: string;
  Display_Resolution: string;
  Screen_Size_inch: number | string;
  OS: string;
}

export async function generateStaticParams() {
  // This is optional if you want to pre-render all saved PCs
  return [];
}

export default async function PCPage({ params }: { params: any }) {
  // In newer Next versions `params` may be a Promise; unwrap it.
  const { id } = await params;

  const dataDir = path.join(process.cwd(), "data");
  const filePath = path.join(dataDir, `${id}.json`);
  if (!fs.existsSync(filePath)) return notFound();

  const specs: Specs = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  return (
    <div
      style={{
        fontFamily: "Segoe UI",
        padding: "2rem",
        background: "#1a1a1a",
        color: "#fff",
        minHeight: "100vh",
      }}
    >
      <h1>
        {specs.Brand} {specs.Model}
      </h1>
      <h2>Specs Overview</h2>
      <ul>
        <li>
          <strong>CPU:</strong> {specs.CPU} ({specs.Cores}C/{specs.Threads}T @{" "}
          {specs.BaseSpeed_MHz} MHz)
        </li>
        <li>
          <strong>RAM:</strong> {specs.RAM_GB} GB {specs.RAM_Type} @{" "}
          {specs.RAM_Speed_MHz} MHz
        </li>
        <li>
          <strong>Storage:</strong>{" "}
          {specs.Storage.map(
            (s) => `${s.Size_GB}GB ${s.Type} (${s.Model})`
          ).join(", ")}
        </li>
        <li>
          <strong>GPU:</strong> {specs.GPU}
        </li>
        <li>
          <strong>Display:</strong> {specs.Display_Resolution} (
          {specs.Screen_Size_inch} inch)
        </li>
        <li>
          <strong>OS:</strong> {specs.OS}
        </li>
      </ul>
    </div>
  );
}
