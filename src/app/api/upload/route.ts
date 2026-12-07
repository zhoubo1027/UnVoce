import { currentEditorToken, editorIsSignedIn } from "@/lib/editor-auth";
import { MAX_IMAGE_BYTES, detectImageExtension, saveImage } from "@/lib/media-store";
import { isSameOrigin } from "@/lib/request-origin";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: "Open the editor on this site and try again." }, { status: 403 });
  }

  if (!(await editorIsSignedIn(await currentEditorToken()))) {
    return Response.json({ error: "Enter the editor password before adding a picture." }, { status: 401 });
  }

  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_IMAGE_BYTES) {
    return Response.json({ error: "That picture is too large. Try one under 4 MB." }, { status: 413 });
  }

  const bytes = new Uint8Array(await request.arrayBuffer());
  if (bytes.length === 0 || bytes.length > MAX_IMAGE_BYTES) {
    return Response.json({ error: "That picture is too large. Try one under 4 MB." }, { status: 413 });
  }

  const extension = detectImageExtension(bytes);
  if (!extension) {
    return Response.json({ error: "Use a JPG, PNG, WebP, or GIF picture." }, { status: 415 });
  }

  try {
    const name = await saveImage(bytes, extension);
    return Response.json({ url: `/api/media/${name}` });
  } catch {
    return Response.json(
      {
        error:
          "This copy of the site cannot store pictures. Use Edit site on the computer where UnVoce is running.",
      },
      { status: 500 },
    );
  }
}
