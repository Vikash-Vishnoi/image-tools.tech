export const dynamic = "force-static";

const VERIFICATION_HTML = `<!doctype html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    </head>
    <body>Verification: d55c0c2c8697174a</body>
</html>`;

export function GET() {
  return new Response(VERIFICATION_HTML, {
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}