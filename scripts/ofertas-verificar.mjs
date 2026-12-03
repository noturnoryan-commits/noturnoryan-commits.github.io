// TechAprovado — confere itens escolhidos para as ofertas do site (03/12/2026)
// Actions → "Conferir ofertas (Shopee e KaBuM)" → campos: shopee = "shopId:itemId,..." e kabum = "id,...".
// Shopee: Affiliate Open API (productOfferV2) devolve preço, desconto, foto e o link de afiliado (offerLink).
// KaBuM: feed da Awin (preço, estoque, foto). Só leitura; resultado no log e em data/ofertas-verificadas.json.
import { writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const env = process.env, out = { gerado: new Date().toISOString(), shopee: [], kabum: [] };
const pausa = ms => new Promise(r => setTimeout(r, ms));
for (const par of (env.SHOPEE_ITENS || '').split(',').map(s => s.trim()).filter(Boolean)) {
  const [shopId, itemId] = par.split(':');
  const query = `{ productOfferV2(itemId: ${itemId}, shopId: ${shopId}, limit: 1) { nodes { productName price priceMin priceMax priceDiscountRate imageUrl shopName shopType offerLink periodEndTime sales ratingStar } } }`;
  const payload = JSON.stringify({ query }); const ts = Math.floor(Date.now() / 1000);
  const sig = createHash('sha256').update(env.SHOPEE_APP_ID + ts + payload + env.SHOPEE_SECRET).digest('hex');
  const r = await fetch('https://open-api.affiliate.shopee.com.br/graphql', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `SHA256 Credential=${env.SHOPEE_APP_ID}, Timestamp=${ts}, Signature=${sig}` }, body: payload });
  const j = await r.json(); const n = j.data?.productOfferV2?.nodes?.[0];
  const item = n ? { par, nome: n.productName, preco: n.price, min: n.priceMin, max: n.priceMax, desconto: n.priceDiscountRate, loja: n.shopName, tipoLoja: n.shopType, link: n.offerLink, img: n.imageUrl, fim: n.periodEndTime } : { par, erro: j.errors ? JSON.stringify(j.errors).slice(0, 150) : 'sem resultado' };
  out.shopee.push(item); console.log('SHOPEE', JSON.stringify(item)); await pausa(1100);
}
const ids = (env.KABUM_IDS || '').split(',').map(s => s.trim()).filter(Boolean);
if (ids.length && env.AWIN_KABUM_FEED_URL) {
  const r = await fetch(env.AWIN_KABUM_FEED_URL); let buf = Buffer.from(await r.arrayBuffer());
  if (buf[0] === 0x1f && buf[1] === 0x8b) buf = gunzipSync(buf);
  const t = buf.toString('utf8').replace(/^﻿/, ''); const linhas = []; let campo = '', linha = [], aspas = false;
  for (let i = 0; i < t.length; i++) { const c = t[i];
    if (aspas) { if (c === '"') { if (t[i + 1] === '"') { campo += '"'; i++; } else aspas = false; } else campo += c; }
    else if (c === '"') aspas = true; else if (c === ',') { linha.push(campo); campo = ''; }
    else if (c === '\n') { linha.push(campo); linhas.push(linha); linha = []; campo = ''; } else if (c !== '\r') campo += c; }
  const [cab, ...dados] = linhas; const col = n => cab.indexOf(n);
  for (const id of ids) { const l = dados.find(l => l[col('merchant_product_id')] === id);
    const item = l ? { id, nome: l[col('product_name')], preco: l[col('search_price')], estoque: l[col('in_stock')], img: l[col('merchant_image_url')] || l[col('aw_image_url')], atualizado: l[col('last_updated')] } : { id, erro: 'fora do feed' };
    out.kabum.push(item); console.log('KABUM', JSON.stringify(item)); }
}
writeFileSync('data/ofertas-verificadas.json', JSON.stringify(out, null, 1));
