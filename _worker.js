// Cloudflare Pages (quieneselmasvacan.pages.dev): la app de siempre, más el multijugador en línea en /jugar/.
// /jugar/ pasa por un proxy al servidor del multijugador en Render (repo vacan-multijugador), incluida la conexión
// en vivo (Socket.io por WebSocket). Todo lo demás son los archivos estáticos de este repo.
// _routes.json hace que solo esas rutas pasen por aquí. Para probar con otro servidor, define la variable ORIGEN.
const ORIGEN = 'https://vacan-multijugador-1.onrender.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p === '/jugar') return Response.redirect(`${url.origin}/jugar/${url.search}`, 301);
    let ruta = null;
    if (p.startsWith('/jugar/')) ruta = p.slice('/jugar'.length);
    else if (p.startsWith('/socket.io/') || p === '/qr.svg') ruta = p;
    if (ruta === null) return env.ASSETS.fetch(request);
    return proxy(request, (env.ORIGEN || ORIGEN) + ruta + url.search, url.origin + '/jugar/', (loc) => '/jugar' + loc);
  },
};

async function proxy(request, destino, sitio, rehacerLocation) {
  const h = new Headers(request.headers);
  h.set('x-sitio', sitio); // el servidor arma el QR de la sala con esta dirección
  const ip = request.headers.get('cf-connecting-ip');
  if (ip) h.set('x-forwarded-for', ip);
  const init = { method: request.method, headers: h, redirect: 'manual' };
  if (request.method !== 'GET' && request.method !== 'HEAD') init.body = request.body;
  const r = await fetch(destino, init);
  if (r.status === 101) return r; // WebSocket: se devuelve tal cual
  const loc = r.headers.get('location');
  if (!loc || !loc.startsWith('/')) return r;
  const res = new Response(r.body, r);
  res.headers.set('location', rehacerLocation(loc));
  return res;
}
