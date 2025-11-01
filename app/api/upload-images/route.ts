import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const url = new URL(req.url);
  const pc_id = url.searchParams.get("pc_id");
  if (!pc_id)
    return NextResponse.json({ error: "Missing pc_id" }, { status: 400 });

  const uploadDir = path.join(process.cwd(), "public", "uploads", pc_id);
  fs.mkdirSync(uploadDir, { recursive: true });

  try {
    // Use the Web Request formData() API available in Next.js app routes
    const formData = await req.formData();
    const files = formData.getAll("images");
    if (!files || files.length === 0)
      return NextResponse.json(
        { error: "No images uploaded" },
        { status: 400 }
      );

    const uploadedFiles: string[] = [];
    for (const f of files) {
      // f is a File (web File/Blob)
      // Try to get original filename if available
      // @ts-ignore
      const originalName = (f as any).name || "unknown";
      const safeName = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}-${originalName}`;

      // convert to buffer and write to disk
      // @ts-ignore
      const arrayBuffer = await (f as any).arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(path.join(uploadDir, safeName), buffer);
      uploadedFiles.push(safeName);
    }

    return NextResponse.json({ status: "ok", uploadedFiles });
  } catch (err: any) {
    return NextResponse.json(
      { error: String(err?.message || err) },
      { status: 500 }
    );
  }
}
