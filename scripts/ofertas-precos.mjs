// TechAprovado — preço atual, preço "de" e desconto dos produtos do site na KaBuM e na Shopee (03/12/2026)
//
// Roda no GitHub, só na mão: Actions → "Preços para ofertas (KaBuM e Shopee)" → Run workflow.
// Fontes oficiais de afiliado, sem raspar site:
//   KaBuM  → feed de produtos da Awin (segredo AWIN_KABUM_FEED_URL), casado pelo id da KaBuM já gravado em js/lojas.json
//   Shopee → Affiliate Open API (productOfferV2 por itemId/shopId), 1 consulta por segundo
// Grava data/ofertas-candidatos.json para a curadoria manual escolher as ofertas do site.
// Não altera js/ofertas.js nem os guias.
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';

const env = process.env;
const pausa = ms => new Promise(r => setTimeout(r, ms));
const lojas = JSON.parse(readFileSync('js/lojas.json', 'utf8')).produtos;
const indice = JSON.parse(readFileSync('data/produtos/indice.json', 'utf8')).produtos; // asin -> [nome, guia, img]
const saida = { gerado: new Date().toISOString(), kabum: [], shopee: [] };

// ---------- KaBuM (feed Awin) ----------
if (env.AWIN_KABUM_FEED_URL) {
  const r = await fetch(env.AWIN_KABUM_FEED_URL);
  let buf = Buffer.from(await r.arrayBuffer());
  if (buf[0] === 0x1f && buf[1] === 0x8b) buf = gunzipSync(buf);
  const t = buf.toString('utf8').replace(/^﻿/, '');
  const linhas = []; let campo = '', linha = [], aspas = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (aspas) { if (c === '"') { if (t[i + 1] === '"') { campo += '"'; i++; } else aspas = false; } else campo += c; }
    else if (c === '"') aspas = true;
    else if (c === ',') { linha.push(campo); campo = ''; }
    else if (c === '\n') { linha.push(campo); linhas.push(linha); linha = []; campo = ''; }
    else if (c !== '\r') campo += c;
  }
  const [cab, ...dados] = linhas;
  const col = n => cab.indexOf(n);
  const porId = new Map(dados.map(l => [String(l[col('merchant_product_id')]), l]));
  for (const [asin, p] of Object.entries(lojas)) {
    for (const e of p.lojas.filter(e => e.loja === 'kabum')) {
      const l = porId.get(String(e.id));
      if (!l) { saida.kabum.push({ asin, id: e.id, achado: false }); continue; }
      const preco = +l[col('search_price')], de = +(l[col('product_price_old')] || l[col('rrp_price')] || 0);
      saida.kabum.push({ asin, id: e.id, nome: l[col('product_name')].slice(0, 120), guia: indice[asin]?.[1] || '',
        preco, de, desconto: de > preco ? Math.round((1 - preco / de) * 100) : 0,
        estoque: l[col('in_stock')], atualizado: l[col('last_updated')] });
    }
  }
  console.log(`KaBuM: ${saida.kabum.filter(k => k.preco).length} de ${saida.kabum.length} achados no feed`);
}

// ---------- Shopee (Affiliate Open API) ----------
if (env.SHOPEE_APP_ID && env.SHOPEE_SECRET) {
  const cand = JSON.parse(readFileSync('data/candidatos-lojas.json', 'utf8')).produtos;
  const ids = new Map(); // url curta -> {shopId,itemId}
  for (const c of Object.values(cand)) for (const s of c.shopee || []) {
    const m = (s.produto || '').match(/product\/(\d+)\/(\d+)/); if (m) ids.set(s.url, { shopId: m[1], itemId: m[2] });
  }
  for (const [asin, p] of Object.entries(lojas)) {
    for (const e of p.lojas.filter(e => e.loja === 'shopee')) {
      const id = ids.get(e.url); if (!id) { saida.shopee.push({ asin, url: e.url, achado: false }); continue; }
      const query = `{ productOfferV2(itemId: ${id.itemId}, shopId: ${id.shopId}, limit: 1) { nodes { productName price priceMin priceMax priceDiscountRate sales ratingStar shopName shopType periodEndTime } } }`;
      const payload = JSON.stringify({ query }); const ts = Math.floor(Date.now() / 1000);
      const sig = createHash('sha256').update(env.SHOPEE_APP_ID + ts + payload + env.SHOPEE_SECRET).digest('hex');
      try {
        const r = await fetch('https://open-api.affiliate.shopee.com.br/graphql', { method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `SHA256 Credential=${env.SHOPEE_APP_ID}, Timestamp=${ts}, Signature=${sig}` }, body: payload });
        const j = await r.json(); const n = j.data?.productOfferV2?.nodes?.[0];
        saida.shopee.push(n ? { asin, url: e.url, guia: indice[asin]?.[1] || '', nome: n.productName.slice(0, 120), preco: +n.price, precoMin: +n.priceMin,
          desconto: n.priceDiscountRate, loja: n.shopName, tipoLoja: n.shopType, fimOferta: n.periodEndTime } : { asin, url: e.url, achado: false, erro: j.errors ? JSON.stringify(j.errors).slice(0, 120) : 'sem resultado' });
      } catch (err) { saida.shopee.push({ asin, url: e.url, achado: false, erro: err.message }); }
      await pausa(1100);
    }
  }
  console.log(`Shopee: ${saida.shopee.filter(s => s.preco).length} de ${saida.shopee.length} consultados`);
}
writeFileSync('data/ofertas-candidatos.json', JSON.stringify(saida, null, 1));
