// Säger till Bing (och andra som använder IndexNow) att sidor har ändrats.
//
// Kör efter att en ändring är publicerad på www.screndo.com:
//   npm run indexnow                       alla sidor i sitemap.xml
//   npm run indexnow -- /sakerhet-och-dataskydd    bara de sidor du anger
//
// Nyckeln ligger i public/<nyckel>.txt, så att IndexNow kan kontrollera att
// anropet kommer från den som äger webbplatsen.
const HOST = 'www.screndo.com'
const KEY = '99fcf3b4a4e80e9729b5498745863542'

const args = process.argv.slice(2)
let urls
if (args.length) {
  urls = args.map((p) => `https://${HOST}${p.startsWith('/') ? p : `/${p}`}`)
} else {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
}
if (!urls.length) {
  console.error('Hittade inga adresser.')
  process.exit(1)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: urls,
  }),
})
// 200 och 202 betyder mottaget. 403: nyckelfilen hittades inte på sajten.
console.log(`IndexNow svarade ${res.status} för ${urls.length} adresser:`)
for (const u of urls) console.log(`  ${u}`)
if (res.status !== 200 && res.status !== 202) process.exit(1)
