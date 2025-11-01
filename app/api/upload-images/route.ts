import formidable from "formidable";
import { IncomingMessage } from "http";
import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export const config = { api: { bodyParser: false } };

export async function POST(req: Request) {
  const url = new URL(req.url);
  const pc_id = url.searchParams.get("pc_id");
  if (!pc_id)
    return NextResponse.json({ error: "Missing pc_id" }, { status: 400 });

  const uploadDir = path.join(process.cwd(), "public", "uploads", pc_id);
  fs.mkdirSync(uploadDir, { recursive: true });

  const form = new formidable.IncomingForm({ multiples: true, uploadDir });

  return new Promise((resolve) => {
    form.parse(
      req as unknown as IncomingMessage,
      (err: any, _fields: formidable.Fields, files: formidable.Files) => {
        if (err)
          return resolve(
            NextResponse.json({ error: err.message }, { status: 500 })
          );

        const imgs = files?.images;
        if (!imgs)
          return resolve(
            NextResponse.json({ error: "No images uploaded" }, { status: 400 })
          );

        const uploadedFiles = Array.isArray(imgs)
          ? imgs.map((f: any) => f.newFilename)
          : [(imgs as any).newFilename];

        resolve(NextResponse.json({ status: "ok", uploadedFiles }));
      }
    );
  });
}
