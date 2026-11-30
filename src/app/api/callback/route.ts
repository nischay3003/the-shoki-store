// Step 2 of the GitHub login used by the /admin content manager. See docs/SETUP-CMS.md.

function page(message: string, content: unknown, status: "success" | "error") {
  // JSON inside <script>: escape "<" so the data can never close the tag.
  const payload = JSON.stringify(`authorization:github:${status}:${JSON.stringify(content)}`).replace(/</g, "\\u003c");
  const html = `<!doctype html><html><body><p>${message}</p><script>
(function () {
  var msg = ${payload};
  function receive(e) {
    if (e.origin !== window.location.origin) return;
    window.opener.postMessage(msg, e.origin);
    window.removeEventListener("message", receive);
    window.close();
  }
  window.addEventListener("message", receive, false);
  window.opener && window.opener.postMessage("authorizing:github", window.location.origin);
})();
</script></body></html>`;
  return new Response(html, {
    status: status === "success" ? 200 : 400,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function GET(request: Request) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return page("GitHub login is not set up yet.", { message: "Missing GitHub OAuth settings" }, "error");
  }

  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = request.headers.get("cookie") ?? "";
  const saved = /(?:^|;\s*)shoki_oauth_state=([a-f0-9]+)/.exec(cookie)?.[1];

  if (!code || !state || !saved || state !== saved) {
    return page("Login could not be verified. Please close this window and try again.", { message: "Invalid state" }, "error");
  }

  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
  });
  const data = (await res.json()) as { access_token?: string; error_description?: string };

  if (!data.access_token) {
    return page("GitHub did not approve the login.", { message: data.error_description ?? "Login failed" }, "error");
  }
  return page("Logged in. You can close this window.", { token: data.access_token, provider: "github" }, "success");
}
