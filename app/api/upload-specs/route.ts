import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';

// In-memory storage (for simplicity; replace with DB in production)
const DATA_DIR = path.join(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

export async function POST(req: NextRequest) {
  try {
    const specs = await req.json();
    const pcId = uuidv4(); // unique ID for this PC

    // Save JSON to file (optional)
    fs.writeFileSync(path.join(DATA_DIR, `${pcId}.json`), JSON.stringify(specs, null, 2));

    // Return success with the ID
    return NextResponse.json({ status: 'ok', pc_id: pcId });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ status: 'error', message: 'Failed to save specs' }, { status: 500 });
  }
}
