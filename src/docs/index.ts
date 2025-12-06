export async function DocsPage(request: Request, env: any) {
	const url = new URL(request.url);
	const assetUrl = `${url.origin}/scalar.html`;

	const res = await env.ASSETS.fetch(assetUrl);

	const csp =
		"default-src 'self'; " +
		"script-src 'self' https://cdn.jsdelivr.net https://cdn.jsdelivr.net/npm/ https://cdnjs.cloudflare.com; " +
		"style-src 'self' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com 'unsafe-inline'; " +
		"connect-src 'self' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com;";

	return new Response(res.body, {
		headers: {
			'Content-Type': 'text/html; charset=UTF-8',
			'Content-Security-Policy': "",
		},
	});
}