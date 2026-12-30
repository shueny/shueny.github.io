// Smoke test for consent, dark mode, mobile nav, legal pages and SEO files.
// Usage: pnpm build && pnpm preview --port 4321 & node scripts/smoke-e2e.cjs
const {chromium}=require('playwright');const fs=require('fs');
const BASE='http://localhost:4321';let pass=0,fail=0;
const t=(name,ok,extra='')=>{ok?pass++:fail++;console.log((ok?'PASS ':'FAIL ')+name+(extra?' — '+extra:''))};
const TRACK=/googletagmanager|google-analytics|clarity\.ms/;
(async()=>{const b=await chromium.launch();
const newPage=async(opts={},init)=>{const c=await b.newContext(opts);if(init)await c.addInitScript(init);const p=await c.newPage();p._t=new Set();p._f=new Set();p._e=[];
 p.on('request',r=>{const h=new URL(r.url()).host;if(TRACK.test(h))p._t.add(h);if(/fonts\.(googleapis|gstatic)/.test(h))p._f.add(h)});p.on('pageerror',e=>p._e.push(e.message));return p;};
const pages=['/','/experience/','/blog/','/blog/multilingual-astro-blog-seo-audit/','/blog/category/engineering-insights/','/portfolio/','/about/','/photography/','/lucky-duck/','/dc-keeper/'];
// consent before choice + no google fonts + no JS errors
for(const path of pages){const p=await newPage();await p.goto(BASE+path);await p.waitForTimeout(2000);
 t(`no trackers before consent ${path}`,p._t.size===0,[...p._t].join(','));
 t(`no Google Fonts ${path}`,p._f.size===0,[...p._f].join(','));
 let shown=true;try{await p.getByRole('button',{name:/Reject All/i}).waitFor({timeout:8000})}catch{shown=false}t(`banner shown ${path}`,shown);
 t(`no page errors ${path}`,p._e.length===0,p._e[0]);await p.context().close();}
// <meta charset> must be in the first 1024 bytes, or browsers fall back to windows-1252 (mangles &nbsp; -> React hydration errors)
for(const path of pages){const html=await (await fetch(BASE+path)).text();const i=Buffer.from(html).indexOf('<meta charset');t(`charset in first 1024 bytes ${path}`,i>=0&&i<1024,`at byte ${i}`);}
// reject
let p=await newPage();await p.goto(BASE+'/');await p.waitForTimeout(1500);await p.getByRole('button',{name:/Reject All/i}).click();await p.goto(BASE+'/blog/');await p.waitForTimeout(2000);
t('reject: no trackers on next page',p._t.size===0);t('reject: banner not shown again',await p.getByRole('button',{name:/Reject All/i}).count()===0);await p.context().close();
// accept + withdraw
p=await newPage();await p.goto(BASE+'/');await p.waitForTimeout(1500);await p.getByRole('button',{name:/Accept All/i}).click();await p.waitForTimeout(1500);
t('accept: trackers load without reload',p._t.has('www.googletagmanager.com')&&p._t.has('www.clarity.ms'),[...p._t].join(','));
await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await p.waitForTimeout(1500);
await p.getByRole('button',{name:'Cookie Settings'}).click();await p.getByRole('switch').click();await p.getByRole('button',{name:/Save Preferences/i}).click();
p._t.clear();await p.goto(BASE+'/');await p.waitForTimeout(2000);t('withdraw via footer: no trackers afterwards',p._t.size===0);await p.context().close();
// adversarial: double click accept then reject quickly -> last choice wins
p=await newPage();await p.goto(BASE+'/');await p.waitForTimeout(1500);
await p.getByRole('button',{name:/Reject All/i}).dblclick();
t('double-click reject stores analytics:false',JSON.parse(await p.evaluate(()=>localStorage.getItem('cookieConsent'))).analytics===false);await p.context().close();
// adversarial: corrupted stored JSON -> treated as no choice, no trackers
p=await newPage({},()=>localStorage.setItem('cookieConsent','{not json'));await p.goto(BASE+'/');await p.waitForTimeout(2000);
t('corrupt consent JSON: no trackers',p._t.size===0);t('corrupt consent JSON: banner shown',await p.getByRole('button',{name:/Reject All/i}).count()>0);await p.context().close();
// adversarial: legacy value {analytics:"true"} string -> not consent
p=await newPage({},()=>localStorage.setItem('cookieConsent','{"necessary":true,"analytics":"true"}'));await p.goto(BASE+'/');await p.waitForTimeout(2000);
t('non-boolean analytics value is not consent',p._t.size===0);await p.context().close();
// adversarial: localStorage blocked
p=await newPage({},()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})});await p.goto(BASE+'/blog/');await p.waitForTimeout(2000);
t('storage blocked: no trackers',p._t.size===0);t('storage blocked: blog posts still listed',await p.locator('[data-blog-card]').count()>0);await p.context().close();
// dark mode + mobile nav
p=await newPage({viewport:{width:390,height:844},colorScheme:'dark'});await p.goto(BASE+'/');await p.waitForTimeout(1500);
t('dark OS: no .dark class',!(await p.evaluate(()=>document.documentElement.classList.contains('dark'))));
const h1c=await p.evaluate(()=>getComputedStyle(document.querySelector('h1 span')).color);t('dark OS: hero heading dark text',/rgb\((\d+)/.exec(h1c)[1]<80,h1c);
t('390px: no horizontal scroll',await p.evaluate(()=>{window.scrollTo(200,0);return window.scrollX===0}));
t('390px: inline links hidden',!(await p.getByRole('link',{name:'Services'}).first().isVisible()));
await p.getByRole('button',{name:'Open menu'}).click();t('390px: menu opens with links',await p.locator('#mobile-nav-panel a').count()===7);
await p.keyboard.press('Escape');t('390px: Escape closes menu',await p.locator('#mobile-nav-panel').count()===0);await p.context().close();
// legal
p=await newPage({viewport:{width:390,height:844}},()=>localStorage.setItem('cookieConsent','{"necessary":true,"analytics":false}'));await p.goto(BASE+'/');await p.waitForTimeout(1500);
await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await p.waitForTimeout(1500);await p.getByRole('button',{name:'Impressum'}).click();
const imp=await p.locator('[role=dialog]').innerText();t('Impressum shows full address + real email',/Talstraße 4/.test(imp)&&/88480 Achstetten/.test(imp)&&/shuenyw@gmail\.com/.test(imp)&&!/example\.com/.test(imp));await p.context().close();
// static SEO files
t('address not in static HTML',!require('child_process').execSync('grep -rl Talstra dist --include=*.html || true').toString().trim());
const rss=fs.readFileSync('dist/rss.xml','utf8');t('RSS exists and has items',(rss.match(/<item>/g)||[]).length>10);
const sm=fs.readFileSync('dist/sitemap-0.xml','utf8');t('sitemap has no drafts/template pages',!/first-post|pale-blue-dot|\/releases|\/waitlist|\/landing/.test(sm));
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0);})();
