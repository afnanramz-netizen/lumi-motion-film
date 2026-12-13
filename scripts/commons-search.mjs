// Search Wikimedia Commons for high-resolution photos with permissive licences.
// Usage: node scripts/commons-search.mjs "maldives aerial overwater" [minWidth]
// Prints: title | WxH | licence | artist | thumb url
const query = process.argv[2];
const minWidth = Number(process.argv[3] ?? 3000);
if (!query) {
  console.error('usage: node scripts/commons-search.mjs "<query>" [minWidth]');
  process.exit(1);
}

const params = new URLSearchParams({
  action: 'query',
  format: 'json',
  generator: 'search',
  gsrnamespace: '6',
  gsrsearch: `${query} filetype:bitmap`,
  gsrlimit: '40',
  prop: 'imageinfo',
  iiprop: 'url|size|mime|extmetadata',
  iiurlwidth: '640',
});

// Commons rate-limits anonymous clients: retry with backoff.
let json;
for (let attempt = 0; attempt < 5; attempt++) {
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
    headers: {'User-Agent': 'LumiFilmBuild/1.0 (asset search script)'},
  });
  const text = await res.text();
  try {
    json = JSON.parse(text);
    break;
  } catch {
    await new Promise((r) => setTimeout(r, 6000 * (attempt + 1)));
  }
}
if (!json) {
  console.error('(rate limited, gave up)');
  process.exit(2);
}
const pages = Object.values(json.query?.pages ?? {});

// Only licences that allow reuse with attribution at most (no NC, no SA, no ND).
const OK = /^(CC0|Public domain|PD|CC BY (\d|\.)+|CC BY-(\d|\.)+|Attribution)/i;

const rows = pages
  .map((p) => {
    const i = p.imageinfo?.[0];
    if (!i) return null;
    const m = i.extmetadata ?? {};
    return {
      title: p.title.replace(/^File:/, ''),
      w: i.width,
      h: i.height,
      mime: i.mime,
      license: m.LicenseShortName?.value ?? 'unknown',
      artist: (m.Artist?.value ?? '').replace(/<[^>]+>/g, '').trim().slice(0, 50),
      url: i.url,
      thumb: i.thumburl,
      page: i.descriptionurl,
    };
  })
  .filter(Boolean)
  .filter((r) => r.mime === 'image/jpeg' && r.w >= minWidth && OK.test(r.license))
  .sort((a, b) => b.w * b.h - a.w * a.h);

for (const r of rows) {
  console.log(`${r.title} | ${r.w}x${r.h} | ${r.license} | ${r.artist}`);
  console.log(`   ${r.page}`);
}
if (!rows.length) console.log('(no permissive-licence matches)');
