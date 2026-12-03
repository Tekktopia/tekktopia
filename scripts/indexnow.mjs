// Tells Bing (and other IndexNow search engines) to re-read every page in the live sitemap.
// Run after a deploy:  node scripts/indexnow.mjs
// The key must match the file public/<key>.txt that is served at https://www.tekktopia.com/<key>.txt

const HOST = "www.tekktopia.com";
const KEY = "67eb08f75a5746a3a225e9a380c9c1bc";

const sitemap = await fetch(`https://${HOST}/sitemap.xml`).then(r => r.text());
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});

console.log(`Submitted ${urlList.length} URLs to IndexNow: HTTP ${res.status} ${res.statusText}`);
if (!res.ok) console.log(await res.text());
