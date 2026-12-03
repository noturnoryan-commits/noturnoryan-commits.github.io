/* Ofertas da home e de Últimas ofertas.
   Uma entrada por loja. Use o mesmo productKey somente para variante idêntica.
   expires = último dia em Brasília; ends = hora exata opcional.
   Ofertas sem prazo público recebem uma data editorial curta de reconferência.
   Só cadastrar lojas com afiliação aprovada e link validado.
   O site não publica valores numéricos. */
const AFFILIATE_TAG = "techaprovad0b-20";
const AWIN_AFFILIATE_ID = "3148451";
const AWIN_KABUM_ID = "17729";
const DEALS_CHECKED = "03/12/2026";
const DEALS = [
  // Revisão de 03/12/2026 (pós-Black Friday): só entram ofertas no menor preço recente ou abaixo dele,
  // comparadas com o histórico do Pelando; conferidas uma a uma na loja (Amazon, KaBuM, Mercado Livre, Shopee).
  {"store":  "amazon", "asin":  "B0CZ9M6X8Q", "productKey":  "amazon-B0CZ9M6X8Q", "title":  "Anker Power Bank 10.000 mAh 30 W", "img":  "https://m.media-amazon.com/images/I/51L-bHMWmKL._AC_UL480_.jpg", "guide":  "powerbank-2026.html#produto-3", "guideName":  "Power bank", "expires":  "2026-12-07"},
  {"store":  "amazon", "asin":  "B0CGBR6QFC", "productKey":  "amazon-B0CGBR6QFC", "title":  "Robô aspirador WAP Robot W400", "img":  "https://m.media-amazon.com/images/I/61wz3x3JVBL._AC_UL480_.jpg", "guide":  "roboaspirador-2026.html#produto-3", "guideName":  "Robô aspirador", "expires":  "2026-12-07"},
  {"store":  "amazon", "asin":  "B09B15RDJ6", "productKey":  "amazon-B09B15RDJ6", "title":  "Ventilador Mondial Super Power 40 cm", "img":  "https://m.media-amazon.com/images/I/81r2JL+Ru5L._AC_UL480_.jpg", "guide":  "ventilador-2026.html#produto-2", "guideName":  "Ventilador", "expires":  "2026-12-07"},
  {"store":  "amazon", "asin":  "B0BGT1VQGJ", "productKey":  "amazon-B0BGT1VQGJ", "title":  "Webcam Logitech Brio 500", "img":  "https://m.media-amazon.com/images/I/51WUh26fLBL._AC_UL480_.jpg", "guide":  "webcam-2026.html#produto-8", "guideName":  "Webcam", "expires":  "2026-12-07"},
  {"store":  "kabum", "kabumId":  "399007", "productKey":  "amazon-B0BGT1VQGJ", "title":  "Webcam Logitech Brio 500", "img":  "https://m.media-amazon.com/images/I/51WUh26fLBL._AC_UL480_.jpg", "guide":  "webcam-2026.html#produto-8", "guideName":  "Webcam", "expires":  "2026-12-07"},
  {"store":  "amazon", "asin":  "B0FN4BK3V7", "productKey":  "amazon-B0FN4BK3V7", "title":  "Tablet Lenovo Idea Tab 11\" (128 GB)", "img":  "https://m.media-amazon.com/images/I/61tVQTdW0nL._AC_UL480_.jpg", "guide":  "tablet-2026.html", "guideName":  "Tablet", "expires":  "2026-12-07"},
  {"store":  "mercadolivre", "affiliate":  true, "url":  "https://meli.la/14iepuJ", "productKey":  "amazon-B07SD5K7LR", "title":  "Mixer Arno TurboMix Pro MX31", "img":  "https://m.media-amazon.com/images/I/41+S1bh7dyL._AC_UL480_.jpg", "guide":  "liquidificador-2026.html#produto-8", "guideName":  "Liquidificador e mixer", "expires":  "2026-12-07"},
  {"store":  "mercadolivre", "affiliate":  true, "url":  "https://meli.la/1aTELdE", "productKey":  "ml-MLB43419989", "title":  "Air Fryer Oven Philco PAF16A 16 L", "img":  "https://http2.mlstatic.com/D_NQ_NP_682420-MLA99957851351_112025-F.jpg", "guide":  "airfryer-2026.html", "guideName":  "Air Fryer", "expires":  "2026-12-07"},
  {"store":  "mercadolivre", "affiliate":  true, "url":  "https://meli.la/33m8Saj", "productKey":  "amazon-B0D7DKJ75M", "title":  "Anker MagGo 10.000 mAh (Qi2)", "img":  "https://m.media-amazon.com/images/I/61+Bg3hLIWL._AC_UL480_.jpg", "guide":  "powerbank-2026.html#produto-7", "guideName":  "Power bank", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/8KrZE8myHm", "productKey":  "shopee-ex141", "title":  "Roteador TP-Link EX141 Wi-Fi 6 AX1500", "img":  "https://cf.shopee.com.br/file/br-11134207-820mg-mt8lquduu4g2d3", "guide":  "roteador-2026.html", "guideName":  "Roteador", "expires":  "2026-12-07"},
  {"store":  "kabum", "kabumId":  "610298", "productKey":  "kabum-610298", "title":  "Mouse gamer sem fio Redragon Invader Pro", "img":  "https://images.kabum.com.br/produtos/fotos/610298/mouse-gamer-sem-fio-redragon-invader-pro-rgb-10000-dpi-9-botoes-wireless-e-bluetooth-preto-m719rgb-pro_1723134442_m.jpg", "guide":  "mouse-2026.html", "guideName":  "Mouse", "expires":  "2026-12-07"}
];

const DEAL_STORES = Object.freeze({
  amazon: { name: "Amazon", affiliate: true, url: d => /^[A-Z0-9]{10}$/.test(d.asin) ? 'https://www.amazon.com.br/dp/' + d.asin + '?tag=' + AFFILIATE_TAG : null },
  kabum: { name: "KaBuM!", affiliate: true, url: d => /^\d+$/.test(d.kabumId) ? 'https://www.awin1.com/cread.php?awinmid=' + AWIN_KABUM_ID + '&awinaffid=' + AWIN_AFFILIATE_ID + '&ued=' + encodeURIComponent('https://www.kabum.com.br/produto/' + d.kabumId) : null },
  shopee: { name: "Shopee", url: d => dealStoreUrl(d.url, ['shopee.com.br','www.shopee.com.br','s.shopee.com.br']) },
  mercadolivre: { name: "Mercado Livre", short: "M. Livre", url: d => dealStoreUrl(d.url, ['meli.la']) },
  aliexpress: { name: "AliExpress", short: "AliExpress", url: d => dealStoreUrl(d.url, ['s.click.aliexpress.com']) }
});
function dealStoreUrl(value, hosts) {
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password && !url.port && hosts.includes(url.hostname) ? url.href : null; } catch { return null; }
}
function activeDeals(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const date = Object.fromEntries(parts.map(({type,value}) => [type,value]));
  const today = [date.year,date.month,date.day].join('-');
  const cards = new Map();
  for (const d of DEALS) {
    const key = d.store || 'amazon';
    if (!Object.hasOwn(DEAL_STORES,key) || d.expires < today || (d.ends && !(Date.parse(d.ends) > +now))) continue;
    const store = DEAL_STORES[key], url = store.url(d);
    if (!url || !(store.affiliate || d.affiliate === true)) continue;
    const product = d.productKey || key + ':' + (d.asin || d.kabumId || url);
    if (!cards.has(product)) cards.set(product, {...d, offers: []});
    const {offers} = cards.get(product);
    if (!offers.some(o => o.key === key)) offers.push({key, name:store.name, short:store.short, url, affiliate:store.affiliate || d.affiliate === true});
  }
  return [...cards.values()];
}
function dealCardHtml(d) {
  const e = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
  const relation = o => o.affiliate ? 'noopener sponsored' : 'noopener';
  // Dev 19/11: lojas em 2 colunas; com número ímpar, o último botão de loja ocupa a linha toda;
  // "Ver guia" sempre embaixo, na linha toda. Texto do botão sempre em uma linha.
  const odd = d.offers.length % 2 === 1;
  const buttons = d.offers.map((o, i) => { const full = odd && i === d.offers.length - 1; return `<a class="deal-btn deal-btn-buy deal-btn-${o.key}${full ? ' deal-btn-full' : ''}" href="${e(o.url)}" target="_blank" rel="${relation(o)}" aria-label="${e(d.title)}: ver preço ${/^(Mercado Livre|AliExpress)$/.test(o.name) ? "no" : "na"} ${e(o.name)}"><span class="deal-btn-long">Ver ${/^(Mercado Livre|AliExpress)$/.test(o.name) ? "no" : "na"} </span><span class="deal-name-long">${e(o.name)}</span><span class="deal-name-short">${e(o.short || o.name)}</span> <span aria-hidden="true">↗</span></a>`; }).join("");
  const first = d.offers[0];
  return `<article class="deal-card">
    <a class="deal-buy" href="${e(first.url)}" target="_blank" rel="${relation(first)}" tabindex="-1" aria-hidden="true">
      <img class="deal-img" src="${e(d.img)}" alt="" width="480" height="480" loading="lazy" decoding="async">
      <span class="deal-info"><span class="deal-cat">${e(d.guideName)}</span><span class="deal-title">${e(d.title)}</span></span>
    </a>
    <div class="deal-actions">
      ${buttons}<a class="deal-btn deal-btn-guide deal-btn-full" href="${e(d.guide)}" aria-label="Ver o guia de ${e(d.guideName)}">Ver guia</a>
    </div></article>`;
}
