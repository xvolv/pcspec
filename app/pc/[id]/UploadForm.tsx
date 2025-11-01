"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadForm({ id }: { id: string }) {
  const [files, setFiles] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!files || files.length === 0) {
      setError("Please select at least one image to upload");
      return;
    }

    const form = new FormData();
    // append multiple files under the 'images' field
    Array.from(files).forEach((f) => form.append("images", f));

    setLoading(true);
    try {
      const res = await fetch(
        `/api/upload-images?pc_id=${encodeURIComponent(id)}`,
        {
          method: "POST",
          body: form,
        }
      );

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Upload failed: ${res.status} ${text}`);
      }

      const data = await res.json();
      if (data.status !== "ok") throw new Error(JSON.stringify(data));

      // refresh the page to show newly uploaded images
      router.refresh();
    } catch (err: any) {
      setError(err?.message ?? String(err));
    } finally {
      setLoading(false);
      setFiles(null);
      // reset file input by refreshing router or letting user re-select
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ marginTop: 16 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setFiles(e.target.files)}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ padding: "8px 12px" }}
        >
          {loading ? "Uploading..." : "Upload Images"}
        </button>
      </div>
      {error && <div style={{ color: "#ff6666", marginTop: 8 }}>{error}</div>}
    </form>
  );
}
