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
  // Revisão de 03/12/2026 (pós-Black Friday). Regra do João (03/12): manter 30 a 50 ofertas, aceitando preço
  // um pouco acima da mínima da Black Friday. Primeiro bloco: no menor preço recente (histórico do Pelando).
  // Segundo bloco: Shopee (API oficial, lojas oficiais, 03/12) e Amazon conferida uma a uma, até ~20% acima da mínima.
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
  {"store":  "kabum", "kabumId":  "610298", "productKey":  "kabum-610298", "title":  "Mouse gamer sem fio Redragon Invader Pro", "img":  "https://images.kabum.com.br/produtos/fotos/610298/mouse-gamer-sem-fio-redragon-invader-pro-rgb-10000-dpi-9-botoes-wireless-e-bluetooth-preto-m719rgb-pro_1723134442_m.jpg", "guide":  "mouse-2026.html", "guideName":  "Mouse", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/7pv6XNQ4FM", "productKey":  "amazon-B0CM6FSPY3", "title":  "Mouse vertical UGREEN sem fio", "img":  "https://m.media-amazon.com/images/I/61CldfoU16L._AC_UL480_.jpg", "guide":  "mouse-2026.html#produto-20", "guideName":  "Mouse", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/AAJ1OokEaT", "productKey":  "amazon-B093SXW93B", "title":  "Roteador HUAWEI WiFi BE3 (Wi-Fi 7)", "img":  "https://m.media-amazon.com/images/I/61r0venYwmL._AC_UL480_.jpg", "guide":  "roteador-2026.html#produto-4", "guideName":  "Roteador", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/6L6IpZzH6T", "productKey":  "amazon-B0CGBR6QFC", "title":  "Robô aspirador WAP Robot W400", "img":  "https://m.media-amazon.com/images/I/61wz3x3JVBL._AC_UL480_.jpg", "guide":  "roboaspirador-2026.html#produto-3", "guideName":  "Robô aspirador", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/2gD0Pf0pU3", "productKey":  "amazon-B0BJJH4L5W", "title":  "Caixa de som Mondial CM-150", "img":  "https://m.media-amazon.com/images/I/61cmlaEP4WL._AC_UL480_.jpg", "guide":  "caixadesom-2026.html#produto-7", "guideName":  "Caixa de som", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/4qHV1z4TNg", "productKey":  "amazon-B09VQ39F41", "title":  "Mixer Elgin Power Turbo Chef 3 em 1", "img":  "https://m.media-amazon.com/images/I/51yYe4QlyQL._AC_UL480_.jpg", "guide":  "liquidificador-2026.html#produto-6", "guideName":  "Liquidificador e mixer", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/9pgAxwTk2W", "productKey":  "amazon-B07W7VQ7HQ", "title":  "Fechadura digital Intelbras FR 630", "img":  "https://m.media-amazon.com/images/I/41G9-WTB89L._AC_UL480_.jpg", "guide":  "fechaduradigital-2026.html#produto-9", "guideName":  "Fechadura digital", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/2gD0S1tpj9", "productKey":  "amazon-B09J1L99K9", "title":  "Blender Cadence Zoop Contrast", "img":  "https://m.media-amazon.com/images/I/51RNm3SWxKL._AC_UL480_.jpg", "guide":  "liquidificador-2026.html#produto-11", "guideName":  "Liquidificador e mixer", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/9fMkkZHRHK", "productKey":  "amazon-B0D6NKG6WY", "title":  "JBL PartyBox Club 120", "img":  "https://m.media-amazon.com/images/I/71MVd774fVL._AC_UL480_.jpg", "guide":  "caixadesom-2026.html#produto-12", "guideName":  "Caixa de som", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/2qWQdKAGG2", "productKey":  "amazon-B0C6SPNVF5", "title":  "Headphone JBL Tune 520BT", "img":  "https://m.media-amazon.com/images/I/51ioaVBj-zL._AC_UL480_.jpg", "guide":  "foneoverear-2026.html#produto-2", "guideName":  "Headphone", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/80EWlT2SKp", "productKey":  "amazon-B0914XZ2LL", "title":  "Caixa de som Mondial CM-400", "img":  "https://m.media-amazon.com/images/I/71qA0gpoAcL._AC_UL480_.jpg", "guide":  "caixadesom-2026.html#produto-8", "guideName":  "Caixa de som", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/1qdtQIzYgU", "productKey":  "amazon-B098TVZ6TS", "title":  "Câmera TP-Link Tapo C320WS", "img":  "https://m.media-amazon.com/images/I/51LTtEdludL._AC_UL480_.jpg", "guide":  "cameraseguranca-2026.html#produto-8", "guideName":  "Câmera de segurança", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/2gD0SsCQRI", "productKey":  "amazon-B0CZPP1D49", "title":  "Robô aspirador Kärcher RCV 1", "img":  "https://m.media-amazon.com/images/I/51xF7tQx2jL._AC_UL480_.jpg", "guide":  "roboaspirador-2026.html#produto-5", "guideName":  "Robô aspirador", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/2qWQcyejXj", "productKey":  "amazon-B076HZ63PL", "title":  "Fechadura digital Intelbras FR 201", "img":  "https://m.media-amazon.com/images/I/41HcCEN+upL._AC_UL480_.jpg", "guide":  "fechaduradigital-2026.html#produto-3", "guideName":  "Fechadura digital", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/1gKTDSienB", "productKey":  "amazon-B0CH3WBKN6", "title":  "Extratora WAP Spot Cleaner W3", "img":  "https://m.media-amazon.com/images/I/71YOp9GJX2L._AC_UL480_.jpg", "guide":  "aspiradorvertical-2026.html#produto-13", "guideName":  "Aspirador vertical", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/3B9H2edXvE", "productKey":  "amazon-B075KD78F8", "title":  "Kit teclado e mouse Logitech MK345", "img":  "https://m.media-amazon.com/images/I/61SlbgSisZL._AC_UL480_.jpg", "guide":  "kit-teclado-mouse-2026.html#produto-10", "guideName":  "Kit teclado e mouse", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/9KjuM71OuK", "productKey":  "amazon-B0F4RNSJL3", "title":  "Câmera TP-Link Tapo C530WS", "img":  "https://m.media-amazon.com/images/I/41hQ4O29nKL._AC_UL480_.jpg", "guide":  "cameraseguranca-2026.html#produto-12", "guideName":  "Câmera de segurança", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/5LDlcH9WaI", "productKey":  "amazon-B07G5TZSYJ", "title":  "Impressora Canon Mega Tank G3110", "img":  "https://m.media-amazon.com/images/I/515m44f3CWL._AC_UL480_.jpg", "guide":  "impressora-2026.html#produto-2", "guideName":  "Impressora", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/4VeeapchOc", "productKey":  "amazon-B08J89FSXX", "title":  "Dolce Gusto Genio S Plus + 30 cápsulas", "img":  "https://m.media-amazon.com/images/I/51qqanOydXL._AC_UL480_.jpg", "guide":  "cafeteira-2026.html#produto-9", "guideName":  "Cafeteira", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/6AmsZcLYNj", "productKey":  "amazon-B0F4H85FW6", "title":  "Aspirador vertical Kärcher VCL 1", "img":  "https://m.media-amazon.com/images/I/41usyCNxyVL._AC_UL480_.jpg", "guide":  "aspiradorvertical-2026.html#produto-1", "guideName":  "Aspirador vertical", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/AAJ1NjpiFQ", "productKey":  "amazon-B07QKN5NF1", "title":  "Liquidificador Mondial Turbo Power L-99", "img":  "https://m.media-amazon.com/images/I/71KFAoTV+hL._AC_UL480_.jpg", "guide":  "liquidificador-2026.html#produto-1", "guideName":  "Liquidificador e mixer", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/7VIGAUauWr", "productKey":  "amazon-B0F7T2Y46Y", "title":  "Caixa de som JBL Flip 7", "img":  "https://m.media-amazon.com/images/I/61S6CABfB7L._AC_UL480_.jpg", "guide":  "caixadesom-2026.html#produto-4", "guideName":  "Caixa de som", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/4VeeeqCqI2", "productKey":  "amazon-B095YZPJTR", "title":  "Cafeteira Oster 2Day com copo térmico", "img":  "https://m.media-amazon.com/images/I/41jDPcPoc+L._AC_UL480_.jpg", "guide":  "cafeteira-2026.html#produto-3", "guideName":  "Cafeteira", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/1BOCfDwhUA", "productKey":  "amazon-B08TM75GN4", "title":  "Liquidificador Philips Walita Série 5000", "img":  "https://m.media-amazon.com/images/I/613LbadctMS._AC_UL480_.jpg", "guide":  "liquidificador-2026.html#produto-3", "guideName":  "Liquidificador e mixer", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/2LaA2QXpNh", "productKey":  "amazon-B0CFZST5DV", "title":  "Headphone QCY H3 ANC", "img":  "https://m.media-amazon.com/images/I/51UoGsKcm0L._AC_UL480_.jpg", "guide":  "foneoverear-2026.html#produto-5", "guideName":  "Headphone", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/5VXBo4uwdk", "productKey":  "amazon-B0DB52X2ZW", "title":  "Fone Xiaomi Redmi Buds 6 Play", "img":  "https://m.media-amazon.com/images/I/51DVGGv77KL._AC_UL480_.jpg", "guide":  "fonebluetooth-2026.html#produto-1", "guideName":  "Fone Bluetooth", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/8AXwxtCGHl", "productKey":  "amazon-B083V41T6M", "title":  "Câmera TP-Link Tapo C100", "img":  "https://m.media-amazon.com/images/I/519Hw6bn8UL._AC_UL480_.jpg", "guide":  "cameraseguranca-2026.html#produto-1", "guideName":  "Câmera de segurança", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/6L6Ima4Ulx", "productKey":  "amazon-B0BQJVKVQR", "title":  "Câmera TP-Link Tapo C500", "img":  "https://m.media-amazon.com/images/I/41hQ4O29nKL._AC_UL480_.jpg", "guide":  "cameraseguranca-2026.html#produto-9", "guideName":  "Câmera de segurança", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/3qOxnvopGz", "productKey":  "amazon-B07XLML2YS", "title":  "Câmera TP-Link Tapo C200", "img":  "https://m.media-amazon.com/images/I/41WQe9NiU6L._AC_UL480_.jpg", "guide":  "cameraseguranca-2026.html#produto-2", "guideName":  "Câmera de segurança", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/60TSNvORAE", "productKey":  "amazon-B095CLQ1PT", "title":  "Câmera TP-Link Tapo C210", "img":  "https://m.media-amazon.com/images/I/61cwy9wee6L._AC_UL480_.jpg", "guide":  "cameraseguranca-2026.html#produto-4", "guideName":  "Câmera de segurança", "expires":  "2026-12-07"},
  {"store":  "shopee", "affiliate":  true, "url":  "https://s.shopee.com.br/7KypwRJ5tv", "productKey":  "amazon-B08GS763C5", "title":  "Mouse gamer Logitech G203 LIGHTSYNC", "img":  "https://m.media-amazon.com/images/I/61rR-PPX20L._AC_UL480_.jpg", "guide":  "mouse-2026.html#produto-14", "guideName":  "Mouse", "expires":  "2026-12-07"},
  {"store":  "amazon", "asin":  "B0GKQNGV23", "productKey":  "amazon-B0GKQNGV23", "title":  "Samsung Galaxy S26 256 GB", "img":  "https://m.media-amazon.com/images/I/61eUOIh87pL._AC_UL480_.jpg", "guide":  "galaxy-s-2026.html#produto-3", "guideName":  "Galaxy S", "expires":  "2026-12-07"},
  {"store":  "amazon", "asin":  "B0FDX5NC1G", "productKey":  "amazon-B0FDX5NC1G", "title":  "Samsung Galaxy Watch8 40 mm", "img":  "https://m.media-amazon.com/images/I/61zc3QnQvcL._AC_UL480_.jpg", "guide":  "smartwatch-2026.html#produto-6", "guideName":  "Smartwatch", "expires":  "2026-12-07"},
  {"store":  "amazon", "asin":  "B0FP8KDP36", "productKey":  "amazon-B0FP8KDP36", "title":  "Samsung Galaxy Buds Core", "img":  "https://m.media-amazon.com/images/I/31GMcveipGL._AC_UL480_.jpg", "guide":  "fonebluetooth-2026.html#produto-6", "guideName":  "Fone Bluetooth", "expires":  "2026-12-07"},
  {"store":  "amazon", "asin":  "B0FPGF9J2J", "productKey":  "amazon-B0FPGF9J2J", "title":  "PS5 Slim Digital + Astro Bot e GT7", "img":  "https://m.media-amazon.com/images/I/71WCygaQDAL._AC_UL480_.jpg", "guide":  "playstation-5-2026.html#produto-1", "guideName":  "PlayStation 5", "expires":  "2026-12-07"}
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
