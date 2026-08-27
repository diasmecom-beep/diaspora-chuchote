// Upload du visuel publicitaire vers Vercel Blob (jeton client).
// Sans BLOB_READ_WRITE_TOKEN, l'annonceur fournit une URL de visuel à la place.

export const runtime = "nodejs";

import { handleUpload } from "@vercel/blob/client";

export async function POST(request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return Response.json({ error: "stockage des visuels non configuré" }, { status: 503 });
  }
  const body = await request.json();
  try {
    const json = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
        maximumSizeInBytes: 5 * 1024 * 1024,
        addRandomSuffix: true,
      }),
      onUploadCompleted: async () => {},
    });
    return Response.json(json);
  } catch (e) {
    return Response.json({ error: e.message }, { status: 400 });
  }
}
