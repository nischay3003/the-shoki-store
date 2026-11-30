// Step 1 of the GitHub login used by the /admin content manager. See docs/SETUP-CMS.md.
import { randomBytes } from "node:crypto";

export async function GET(request: Request) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) {
    return new Response("GitHub login is not set up yet (missing GITHUB_OAUTH_CLIENT_ID).", { status: 500 });
  }

  const url = new URL(request.url);
  const state = randomBytes(16).toString("hex");
  const redirectUri = `${url.origin}/api/callback`;

  const target = new URL("https://github.com/login/oauth/authorize");
  target.searchParams.set("client_id", clientId);
  target.searchParams.set("redirect_uri", redirectUri);
  target.searchParams.set("scope", "repo,user");
  target.searchParams.set("state", state);

  const secure = url.protocol === "https:" ? "; Secure" : "";
  return new Response(null, {
    status: 302,
    headers: {
      Location: target.toString(),
      // Proves the login that comes back is the one we started.
      "Set-Cookie": `shoki_oauth_state=${state}; HttpOnly; SameSite=Lax; Path=/api; Max-Age=600${secure}`,
    },
  });
}
