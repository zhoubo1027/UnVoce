import { currentEditorToken, editorIsSignedIn } from "@/lib/editor-auth";
import { isSameOrigin } from "@/lib/request-origin";
import { sanitizeSite } from "@/lib/site-content";
import { readPublicSite, writePublicSite } from "@/lib/site-store";

export async function GET() {
  const site = await readPublicSite();
  return Response.json(site);
}

export async function PUT(request: Request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: "Open the editor on this site and try again." }, { status: 403 });
  }

  const length = Number(request.headers.get("content-length") || 0);
  if (length > 500_000) {
    return Response.json({ error: "That update is too large." }, { status: 413 });
  }

  const signedIn = await editorIsSignedIn(await currentEditorToken());
  if (!signedIn) {
    return Response.json({ error: "Enter the editor password before saving." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The editor could not read that update." }, { status: 400 });
  }

  const parsed = sanitizeSite(body);
  if (!parsed.ok) return Response.json({ error: parsed.error }, { status: 400 });

  try {
    await writePublicSite(parsed.site);
  } catch {
    return Response.json(
      {
        error:
          "This copy of the site cannot store edits. Use Edit site on the computer where UnVoce is running.",
      },
      { status: 500 },
    );
  }

  return Response.json(parsed.site);
}
