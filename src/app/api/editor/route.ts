import { cookies } from "next/headers";
import {
  currentEditorToken,
  editorCookie,
  loginEditor,
  readEditorStatus,
  revokeEditor,
  setupEditor,
} from "@/lib/editor-auth";
import { isSameOrigin } from "@/lib/request-origin";

async function setEditorCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(editorCookie.name, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: editorCookie.maxAge,
  });
}

export async function GET() {
  const token = await currentEditorToken();
  const status = await readEditorStatus(token);
  return Response.json(status);
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: "Open the editor on this site and try again." }, { status: 403 });
  }

  let body: { action?: string; password?: string; confirm?: string };
  try {
    body = (await request.json()) as { action?: string; password?: string; confirm?: string };
  } catch {
    return Response.json({ error: "The editor could not read that request." }, { status: 400 });
  }

  const password = String(body.password || "");
  const result =
    body.action === "setup"
      ? await setupEditor(password, String(body.confirm || ""))
      : await loginEditor(password);

  if (!result.ok) return Response.json({ error: result.error }, { status: 400 });
  await setEditorCookie(result.token);
  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: "Open the editor on this site and try again." }, { status: 403 });
  }
  const token = await currentEditorToken();
  await revokeEditor(token);
  const cookieStore = await cookies();
  cookieStore.delete(editorCookie.name);
  return Response.json({ ok: true });
}
