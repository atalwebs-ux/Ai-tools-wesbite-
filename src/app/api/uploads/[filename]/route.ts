import fs from "node:fs";
import path from "node:path";
import type { RowDataPacket } from "mysql2";
import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  const safeName = path.basename(filename);

  try {
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT mime_type, data FROM atn_uploads WHERE filename = ? LIMIT 1",
      [safeName]
    );
    if (rows.length > 0 && rows[0].data) {
      const buf = Buffer.isBuffer(rows[0].data)
        ? rows[0].data
        : Buffer.from(rows[0].data as Uint8Array);
      return new NextResponse(new Uint8Array(buf), {
        headers: {
          "Content-Type": String(rows[0].mime_type || "image/png"),
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }
  } catch {
    // Fallback to disk
  }

  const diskPath = path.join(process.cwd(), "public", "uploads", safeName);
  if (fs.existsSync(diskPath)) {
    const buf = fs.readFileSync(diskPath);
    const ext = path.extname(safeName).toLowerCase();
    return new NextResponse(new Uint8Array(buf), {
      headers: {
        "Content-Type": MIME_BY_EXT[ext] || "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  return NextResponse.json({ error: "Not found" }, { status: 404 });
}
