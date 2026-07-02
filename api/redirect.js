export const config = { runtime: 'edge' };

const destinations = {
  spot01: "https://観光地サイトA.com",
  spot02: "https://観光地サイトB.com",
};

export default async function handler(request) {
  const url = new URL(request.url);
  const id = url.searchParams.get('id');

  const dest = destinations[id];
  if (!dest) return new Response('not found', { status: 404 });

  fetch(`https://script.google.com/macros/s/xxxxxxxx/exec?id=${id}`).catch(() => {});

  return Response.redirect(dest, 302);
}
