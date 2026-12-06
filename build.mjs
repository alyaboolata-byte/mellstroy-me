import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL, DESTINATION_URL, BRAND, OFFERS } from './site-config.mjs';
import { COPY, LANGS } from './content.mjs';
import { OFFER_COPY } from './offer-content.mjs';
import { geoText } from './geo-content.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
const STYLE_VERSION = createHash('sha256').update(fs.readFileSync(path.join(ROOT,'styles.css'))).digest('hex').slice(0,12);
const TOPICS = ['bonuses','promo','login','registration','mirror','casino','slots','payments','mobile','app','crypto','safety'];
const INDEX_ENHANCEMENTS = {
  pt: {
    crypto: [
      'No depósito em criptomoeda, confirme a rede indicada no caixa antes de copiar o endereço. Um envio por rede incompatível pode não ser creditado e normalmente não pode ser revertido.',
      'Compare o valor mínimo, o prazo de confirmação, a cotação aplicada e as regras de saque. Se houver bônus ativo, verifique também o rollover e quais jogos contribuem para o requisito.'
    ],
    login: [
      'Ao entrar, confira se o domínio e o certificado HTTPS correspondem ao endereço oficial utilizado por você. Evite salvar a senha em computadores compartilhados.',
      'Se o código de acesso não chegar, revise o telefone ou e-mail cadastrado e use apenas a recuperação disponível na plataforma. Nunca envie códigos de confirmação a terceiros.'
    ],
    safety: [
      'Defina antecipadamente um limite de depósito, perda e tempo de sessão. Encerrar a sessão ao atingir qualquer limite evita decisões impulsivas.',
      'Não use crédito ou dinheiro reservado para despesas essenciais. As ferramentas de pausa e autoexclusão devem ser ativadas diretamente na conta quando necessário.'
    ],
    payments: [
      'Para contas brasileiras, a disponibilidade de Pix, cartões ou criptomoedas depende do perfil e da região. Confira no caixa os limites mínimo e máximo antes de transferir.',
      'Saques podem exigir verificação de identidade e uso do mesmo método do depósito. Compare taxas, prazo estimado e documentos solicitados antes de escolher a forma de pagamento.'
    ]
  },
  hi: {
    mirror: [
      'मिरर लिंक खोलने से पहले डोमेन की वर्तनी, HTTPS प्रमाणपत्र और लिंक के स्रोत की जाँच करें। नकली पेज असली लॉगिन स्क्रीन की नकल कर सकते हैं।',
      'यदि मुख्य पता नहीं खुलता है, तो केवल प्लेटफ़ॉर्म द्वारा बताए गए वैकल्पिक पते का उपयोग करें। पासवर्ड या पुष्टि कोड किसी संदेश या अनजान फ़ॉर्म में साझा न करें।'
    ],
    bonuses: [
      'बोनस चुनते समय केवल प्रतिशत न देखें। न्यूनतम जमा, अधिकतम बोनस, wagering requirement, समय सीमा और योग्य गेम की सूची की तुलना करें।',
      'UPI, बैंक कार्ड, वॉलेट या क्रिप्टो से जमा करने पर अलग नियम लागू हो सकते हैं। सक्रिय करने से पहले खाते में दिखाई गई शर्तों को पढ़ें।'
    ],
    mobile: [
      'मोबाइल ब्राउज़र में लॉगिन करते समय निजी नेटवर्क और अपडेटेड ब्राउज़र का उपयोग करें। सार्वजनिक Wi-Fi पर भुगतान या पहचान दस्तावेज़ अपलोड करने से बचें।',
      'ऐप केवल उस डाउनलोड चैनल से लें जिसे प्लेटफ़ॉर्म स्वयं दिखाता है। इंस्टॉलेशन से पहले प्रकाशक, अनुमतियाँ और फ़ाइल का स्रोत जाँचें।'
    ],
    payments: [
      'भारत में उपलब्ध भुगतान विकल्प खाते और क्षेत्र के अनुसार बदल सकते हैं। कैशियर में UPI, बैंक कार्ड, डिजिटल वॉलेट और क्रिप्टो की वास्तविक उपलब्धता जाँचें।',
      'जमा और निकासी की सीमा, शुल्क, processing time और KYC दस्तावेज़ पहले देखें। निकासी के लिए जमा वाला ही तरीका आवश्यक हो सकता है।'
    ]
  }
};
const languageNames = Object.fromEntries(LANGS);
const cleanPunctuation = value => String(value).replace(/\s*[—–]\s*/g,' - ');
const esc = (value) => cleanPunctuation(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const base = lang => lang === 'ru' ? '/' : `/${lang}/`;
const url = (lang, segment = '') => SITE_URL + base(lang) + segment;
const local = (lang, segment = '') => base(lang) + segment;
// Original vector icons: no platform emoji or font-dependent symbols.
const ICON_PATHS = {
  external: 'M6 18 18 6M6 6h12v12',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  chevron: 'm6 9 6 6 6-6',
  menu: 'M4 6h16M4 12h16M4 18h16',
  plus: 'M5 12h14M12 5v14',
  home: 'M3 11.5 12 4l9 7.5V21h-6v-6H9v6H3z',
  gift: 'M4 10h16v10H4zM3 6h18v4H3zM12 6v14M12 6c-2.5 0-5-1-5-3 0-1.2 1-2 2.4-2C11.5 1 12 6 12 6Zm0 0s.5-5 2.6-5C16 1 17 1.8 17 3c0 2-2.5 3-5 3Z',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0V4Zm-3 1H3v2a4 4 0 0 0 4 4m12-6h2v2a4 4 0 0 1-4 4m-5 2v4m-4 3h8',
  chat: 'M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z',
  search: 'm21 21-4.4-4.4M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z'
};
const icon = name => `<svg class="icon icon-${name}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${ICON_PATHS[name]}"></path></svg>`;
const link = (href, label, cls = '') => `<a href="${esc(href)}" class="${cls}">${esc(label)}</a>`;
const external = (label, cls = 'btn btn-primary') => `<a class="${cls}" href="${esc(DESTINATION_URL)}" target="_blank" rel="noopener noreferrer nofollow sponsored">${esc(label)}${icon('external')}</a>`;
const offerPath = id => `bonus/${id}/`;
const topicPath = id => `guide/${id}/`;
const offerName = (lang, offer) => OFFER_COPY[lang][offer.id][0];
const localizedArtwork = new Set(['ru','en','pt','uk','hi','uz','kk']);
const offerImage = (lang, offer) => `/assets/${lang === 'ru' ? offer.image : `${localizedArtwork.has(lang)?lang:'en'}-${offer.image}`}`;
const offerFigure = (lang, offer) => `<img src="${offerImage(lang,offer)}" loading="lazy" width="1672" height="940" alt="${esc(BRAND + ' — ' + offerName(lang,offer) + ', ' + offer.percent + (offer.spins ? ' + ' + offer.spins : ''))}">`;
const banner = (lang,offer) => `<a class="bonus-banner" href="${esc(DESTINATION_URL)}" rel="nofollow sponsored noopener noreferrer" aria-label="${esc(offerName(lang,offer) + ' — ' + COPY[lang].cta)}">${offerFigure(lang,offer)}</a>`;
const bannerRow = (lang, offers=OFFERS) => `<div class="bonus-row" tabindex="0" aria-label="${esc(COPY[lang].offersTitle)}">${offers.map(o=>banner(lang,o)).join('')}</div>`;

function langSwitcher(lang, segment) {
  const current = languageNames[lang];
  return `<div class="lang-control"><button class="lang-button" type="button" aria-expanded="false" aria-controls="lang-list" data-lang-button>${esc(current)}${icon('chevron')}</button><div id="lang-list" class="lang-list" hidden>${LANGS.map(([code,name]) => `<a lang="${code}" hreflang="${code}" href="${local(code,segment)}" ${code===lang?'aria-current="page"':''}>${esc(name)}</a>`).join('')}</div></div>`;
}

function header(lang, segment) {
  const c = COPY[lang];
  return `<header class="site-header"><div class="shell header-inner"><a href="${base(lang)}" class="brand" aria-label="Mellstroy"><img src="/assets/favicon.webp" width="46" height="46" alt=""><span>MELLSTROY</span></a><nav class="desktop-nav" aria-label="Navigation"><a href="${local(lang)}#offers">${esc(c.nav[0])}</a><a href="${local(lang)}#games">${esc(c.nav[1])}</a><a href="${local(lang)}#articles">${esc(c.nav[3])}</a></nav><div class="header-actions">${langSwitcher(lang,segment)}${link(local(lang,topicPath('login')),c.topicNames.login,'header-login')}${external(c.register,'header-register')}<button class="menu-button" aria-label="Menu" aria-expanded="false" aria-controls="mobile-menu" data-menu-button>${icon('menu')}</button></div></div><nav id="mobile-menu" class="mobile-menu" hidden>${c.nav.map((name,i)=>`<a href="${[local(lang)+'#offers',local(lang)+'#games',local(lang,topicPath('login')),local(lang)+'#articles'][i]}">${esc(name)}</a>`).join('')}</nav></header>`;
}

function sideRail(lang) {
  const c=COPY[lang];
  return `<aside class="side-rail" aria-label="Mellstroy Casino"><div class="online"><i></i><span>ONLINE</span><strong>2 184</strong></div><nav><a class="active" href="${base(lang)}">${icon('home')}<span>${esc(c.nav[1])}</span></a><a href="${local(lang)}#offers">${icon('gift')}<span>${esc(c.offersTitle)}</span></a><a href="${local(lang,topicPath('promo'))}">${icon('trophy')}<span>${esc(c.topicNames.promo)}</span></a><a href="${local(lang)}#articles">${icon('search')}<span>${esc(c.nav[3])}</span></a></nav><div class="rail-promo"><b>MELL APP</b><p>${esc(c.featuredText)}</p>${link(local(lang,topicPath('app')),c.topicNames.app)}</div><a class="rail-support" href="${local(lang,topicPath('safety'))}">${icon('chat')}<span>24/7</span></a></aside>`;
}

function footer(lang) {
  const c=COPY[lang];
  return `<footer class="site-footer"><div class="shell footer-grid"><div><a href="${base(lang)}" class="brand"><img src="/assets/favicon.webp" width="43" height="43" alt=""><span>MELLSTROY</span></a><p>${esc(c.footerEnd)}</p></div><div><h2>${esc(c.footerTitle)}</h2><div class="footer-links">${TOPICS.map(id=>link(local(lang,topicPath(id)),c.topicNames[id])).join('')}</div></div><div><h2>${esc(c.offersTitle)}</h2><div class="footer-links">${OFFERS.map(o=>link(local(lang,offerPath(o.id)),offerName(lang,o))).join('')}</div></div><div class="footer-languages">${LANGS.map(([code,name])=>link(base(code),name,code===lang?'active':'')).join('')}</div><p class="footer-note">${esc(c.note)}</p></div></footer>`;
}

function stickyActions(lang) {
  const c=COPY[lang];
  return `<div class="sticky-actions" aria-label="${esc(c.heroTitle)}"><strong>MELLSTROY CASINO</strong><div>${external(c.cta,'btn btn-primary')}${link(local(lang,topicPath('registration')),c.register,'btn btn-outline')}</div></div>`;
}

const ogLocale = lang => ({ru:'ru_RU',pl:'pl_PL',en:'en_US',pt:'pt_BR',uk:'uk_UA',hi:'hi_IN',uz:'uz_UZ',kk:'kk_KZ',tg:'tg_TJ',de:'de_DE',it:'it_IT',es:'es_ES',tr:'tr_TR',az:'az_AZ',hy:'hy_AM','ro-MD':'ro_MD',fr:'fr_FR'}[lang]||'en_US');

function head(lang,segment,title,description,ogImage='/assets/favicon.webp') {
  const canonical = url(lang,segment);
  const alternates = LANGS.map(([code])=>`<link rel="alternate" hreflang="${code}" href="${esc(url(code,segment))}">`).join('');
  const jsonLd = JSON.stringify({ '@context':'https://schema.org', '@type':'WebPage', name:cleanPunctuation(title), description:cleanPunctuation(description), url:canonical, inLanguage:lang });
  const image=SITE_URL+ogImage;
  const localeAlternates=LANGS.filter(([code])=>code!==lang).map(([code])=>`<meta property="og:locale:alternate" content="${ogLocale(code)}">`).join('');
  return `<!doctype html><html lang="${lang}"><head><meta name="google-site-verification" content="hsBZPHAVQ9-PA1MukTkZUEittSQKiXXVZHOxNp-sfjo"><meta name="yandex-verification" content="c82888efe95d1e08"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${esc(canonical)}">${alternates}<link rel="alternate" hreflang="x-default" href="${esc(url('en',segment))}"><link rel="describedby" href="/llms.txt" type="text/markdown"><link rel="icon" type="image/webp" href="/assets/favicon.webp"><meta property="og:type" content="website"><meta property="og:site_name" content="Mellstroy"><meta property="og:locale" content="${ogLocale(lang)}">${localeAlternates}<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${esc(image)}"><meta property="og:image:type" content="image/webp"><meta property="og:image:width" content="1672"><meta property="og:image:height" content="940"><meta property="og:image:alt" content="${esc(title)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${esc(image)}"><meta name="twitter:image:alt" content="${esc(title)}"><meta name="theme-color" content="#7131d9"><link rel="stylesheet" href="/styles.css?v=${STYLE_VERSION}"><script type="application/ld+json">${jsonLd.replace(/</g,'\\u003c')}</script><script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","z4hsgdjk7o");</script><script>(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=114256775','ym');ym(114256775,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:"dataLayer",referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});</script><script defer src="/script.js"></script></head>`;
}

function page(lang,segment,title,description,body,ogImage) {
  return `${head(lang,segment,title,description,ogImage)}<body><noscript><div><img src="https://mc.yandex.ru/watch/114256775" style="position:absolute;left:-9999px" alt=""></div></noscript>${header(lang,segment)}${sideRail(lang)}<main>${body}</main>${footer(lang)}${stickyActions(lang)}</body></html>`;
}

function home(lang) {
  const c=COPY[lang], geo=geoText(lang);
  const hero = `<section class="hero"><div class="shell casino-hero"><div class="hero-copy"><p class="eyebrow">MELLSTROY CASINO · 2026</p><h1>${esc(c.heroTitle)}</h1><p class="hero-lead">${esc(c.heroText)}</p><div class="hero-actions">${external(c.cta)}${link(local(lang,topicPath('registration')),c.register,'btn btn-outline')}</div><div class="hero-trust"><span>18+</span><b>Быстрый вход</b><b>Поддержка 24/7</b></div></div><a class="hero-visual" href="${esc(DESTINATION_URL)}" rel="nofollow sponsored noopener noreferrer"><img src="${offerImage(lang,OFFERS[0])}" width="1672" height="941" alt="${esc(c.offersTitle)}"><span>${esc(c.cta)}${icon('arrow')}</span></a></div></section>`;
  const brandEntity = `<section class="section brand-entity"><div class="shell"><h2>${esc(c.heroTitle)}</h2><p>${esc(c.brandText||c.description)}</p><div class="hero-actions">${external(c.cta)}${link(local(lang,topicPath('login')),c.topicNames.login,'btn btn-outline')}</div></div></section>`;
  const relatedHub = lang === 'ru' ? `<section class="section brand-entity"><div class="shell"><span class="overline">РУССКОЯЗЫЧНЫЙ СПРАВОЧНИК</span><h2>Меллстрой казино: вход и регистрация</h2><p>Актуальная русскоязычная страница о входе, регистрации, зеркале и мобильной версии Mellstroy Casino.</p><a class="text-link" href="https://xn--e1aifacpnhj.com/ru/ru/ru/ru/ru/ru/ru/ru/ru/ru/ru/ru/ru/ru/ru/">Открыть справочник Меллстрой</a></div></section>` : '';
  const offers = `<section id="offers" class="section offers"><div class="shell"><h2>${esc(c.offersTitle)}</h2>${bannerRow(lang)}</div></section>`;
  const overview = `<section class="section overview"><div class="shell"><span class="overline">${esc(c.overviewTitle)}</span><div class="overview-grid"><h2>${esc(c.overviewTitle)}</h2><p>${esc(c.overviewLead)}</p></div><div class="steps">${c.steps.map(([,title,text])=>`<article><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join('')}</div></div></section>`;
  const geoCluster = `<section class="section geo-cluster"><div class="shell"><span class="overline">${esc(geo.market)} / ${esc(geo.currency)}</span><div class="geo-grid"><div><h2>${esc(geo.title)}</h2><p>${esc(geo.lead)}</p></div><article><h3>${esc(c.topicNames.payments)}</h3><p>${esc(geo.check)}</p>${link(local(lang,topicPath('payments')),c.details,'text-link')}</article></div></div></section>`;
  const games = `<section id="games" class="section games"><div class="shell"><div class="section-heading"><div><span class="overline">MELL ORIGINALS</span><h2>${esc(c.featuredTitle)}</h2><p>${esc(c.featuredText)}</p></div>${link(local(lang,topicPath('casino')),c.details,'text-link')}</div><div class="game-showcase">${OFFERS.slice(2).map((o,i)=>`<a class="game-card game-card-${i%3}" href="${local(lang,offerPath(o.id))}"><img src="${offerImage(lang,o)}" loading="lazy" width="1672" height="940" alt="${esc(offerName(lang,o))}"><span><b>${esc(offerName(lang,o))}</b><small>MELLSTROY · ${esc(o.percent)}</small></span></a>`).join('')}</div></div></section>`;
  const articles = `<section id="articles" class="section articles"><div class="shell"><span class="overline">${esc(c.nav[3])}</span><div class="section-heading"><div><h2>${esc(c.articlesTitle)}</h2><p>${esc(c.articlesLead)}</p></div></div><div class="article-grid">${TOPICS.map(id=>`<a href="${local(lang,topicPath(id))}" class="article-link"><h3>${esc(c.topicNames[id])}</h3><p>${esc(c.topicBody[id][0])}</p><b>${icon('external')}</b></a>`).join('')}</div></div></section>`;
  const intent = `<section class="section intent-coverage"><div class="shell"><h2>${esc(c.heroTitle)}</h2><div class="intent-grid">${TOPICS.map(id=>`<article><h3>${esc(c.topicNames[id])}</h3>${c.topicBody[id].slice(1).map(p=>`<p>${esc(p)}</p>`).join('')}<a href="${local(lang,topicPath(id))}">${esc(c.details)}</a></article>`).join('')}</div></div></section>`;
  const faq = `<section class="section faq"><div class="shell faq-layout"><div><span class="overline">FAQ</span><h2>${esc(c.faqTitle)}</h2></div><div>${c.faq.map(([q,a])=>`<details><summary>${esc(q)}${icon('plus')}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>`;
  const final = `<section class="final-cta"><div class="shell final-inner"><div><span class="overline">MELLSTROY</span><h2>${esc(c.heroTitle)}</h2></div>${external(c.cta)}</div></section>`;
  const description=c.description;
  return page(lang,'',c.title,description,hero+brandEntity+relatedHub+offers+overview+geoCluster+games+articles+intent+faq+final,offerImage(lang,OFFERS[0]));
}

function offerPage(lang,offer) {
  const c=COPY[lang], title=offerName(lang,offer), segment=offerPath(offer.id);
  const intro=`<section class="section offer-detail"><div class="shell"><h1>${esc(title)} | Mellstroy</h1>${banner(lang,offer)}</div></section>`;
  const explanation=`<section class="section offer-explanation"><div class="shell reading-grid"><article><h2>${esc(title)} - Mellstroy Casino</h2><p>${esc(OFFER_COPY[lang][offer.id][1])}</p><p>${esc(c.offerIntro)}</p>${external(c.cta)}</article><aside><h2>${esc(c.termsTitle)}</h2><div class="condition-list">${c.terms.map(term=>`<div><p>${esc(term)}</p></div>`).join('')}</div></aside></div></section>`;
  const related=`<section class="section related"><div class="shell"><h2>${esc(c.offersTitle)}</h2>${bannerRow(lang,OFFERS.filter(o=>o.id!==offer.id))}</div></section>`;
  return page(lang,segment,`${title} | Mellstroy Casino | ${languageNames[lang]}`,`${title}. ${c.description}`,intro+explanation+related,offerImage(lang,offer));
}

function topicPage(lang,id) {
  const c=COPY[lang], geo=geoText(lang), title=c.topicNames[id], body=[...c.topicBody[id], ...(INDEX_ENHANCEMENTS[lang]?.[id] || [])], segment=topicPath(id);
  const hero=`<section class="article-hero"><div class="shell"><span class="overline">MELLSTROY / ${esc(c.nav[3])}</span><h1>${esc(title)}</h1><p>${esc(body[0])}</p></div></section>`;
  const localParagraph=id==='payments'?`<div class="article-callout"><h3>${esc(geo.title)} - ${esc(geo.currency)}</h3><p>${esc(geo.lead)}</p><p>${esc(geo.check)}</p></div>`:'';
  const content=`<section class="section article-body"><div class="shell article-layout"><article><h2>${esc(title)}</h2>${body.slice(1).map(text=>`<p>${esc(text)}</p>`).join('')}${localParagraph}<div class="hero-actions">${external(c.cta)}</div></article><aside><h2>${esc(c.footerTitle)}</h2>${TOPICS.filter(topic=>topic!==id).map(topic=>link(local(lang,topicPath(topic)),c.topicNames[topic])).join('')}</aside></div></section>`;
  const final=`<section class="final-cta"><div class="shell final-inner"><div><span class="overline">MELLSTROY</span><h2>${esc(c.heroTitle)}</h2></div>${external(c.cta)}</div></section>`;
  return page(lang,segment,`${title} | Mellstroy Casino`,`${body[0]} ${body[1]}`,hero+content+final);
}

function save(rel,html) { const dest=path.join(DIST,rel,'index.html'); fs.mkdirSync(path.dirname(dest),{recursive:true}); fs.writeFileSync(dest,html); }
fs.mkdirSync(DIST,{recursive:true});
fs.cpSync(path.join(ROOT,'assets'),path.join(DIST,'assets'),{recursive:true});
for (const name of ['styles.css','script.js','104d35d9cda7b4335046104b8265bf54.txt']) fs.copyFileSync(path.join(ROOT,name),path.join(DIST,name));
const segments=['',...OFFERS.map(o=>offerPath(o.id)),...TOPICS.map(topicPath)];
// Keep every locale live and linked, but concentrate crawl demand on the strongest markets.
const SITEMAP_FULL_LANGS = new Set(['ru']);
const sitemapEntries = LANGS.flatMap(([lang]) =>
  (SITEMAP_FULL_LANGS.has(lang) ? segments : ['']).map(segment => [lang, segment])
);
for (const [lang] of LANGS) {
  const prefix=lang==='ru'?'':lang;
  save(prefix,home(lang));
  for (const offer of OFFERS) save(path.join(prefix,offerPath(offer.id)),offerPage(lang,offer));
  for (const topic of TOPICS) save(path.join(prefix,topicPath(topic)),topicPage(lang,topic));
}
const xmlEsc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const lastmod=new Date().toISOString().slice(0,10);
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapEntries.map(([lang,segment])=>`<url><loc>${xmlEsc(url(lang,segment))}</loc><lastmod>${lastmod}</lastmod>${LANGS.map(([alternate])=>`<xhtml:link rel="alternate" hreflang="${alternate}" href="${xmlEsc(url(alternate,segment))}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${xmlEsc(url('en',segment))}"/></url>`).join('\n')}\n</urlset>`;
fs.writeFileSync(path.join(DIST,'sitemap.xml'),sitemap);
const indexConfig=JSON.parse(fs.readFileSync(path.join(ROOT,'indexnow.config.json'),'utf8'));
indexConfig.sites[0].urls=sitemapEntries.map(([lang,segment])=>url(lang,segment));
fs.writeFileSync(path.join(DIST,'indexnow.config.json'),JSON.stringify(indexConfig,null,2)+'\n');
fs.writeFileSync(path.join(DIST,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
const llmsPrimary=[
  ['Mellstroy Casino bonuses','en','guide/bonuses/'],['Mellstroy Casino login','en','guide/login/'],
  ['Registration','en','guide/registration/'],['Current mirror and access','en','guide/mirror/'],
  ['Deposits and withdrawals','en','guide/payments/'],['Mobile access','en','guide/mobile/'],
  ['Crypto deposits','en','guide/crypto/'],['Slots catalogue','en','guide/slots/']
];
const llms=`# Mellstroy.me\n\n> Multilingual Mellstroy Casino hub focused on bonuses, access, registration, payments, mobile use, crypto deposits and slot-specific offer guides.\n\nMellstroy.me is organised as a commercial-intent bonus and access guide. It is separate from the editorial game-reference site on the Cyrillic domain. Availability, currencies, payment methods and offer terms can vary by country and must be confirmed on the platform.\n\n## Primary topics\n\n${llmsPrimary.map(([label,lang,segment])=>`- [${label}](${url(lang,segment)}): Focused page for this search intent.`).join('\n')}\n\n## Local market editions\n\n${LANGS.map(([lang,name])=>{const geo=geoText(lang);return `- [${name}: ${geo.market}](${url(lang)}): ${geo.currency} and local payment-intent guidance.`}).join('\n')}\n\n## Offer guides\n\n${OFFERS.map(offer=>`- [${offer.label}](${url('en',offerPath(offer.id))}): Offer artwork and conditions to verify.`).join('\n')}\n\n## Technical discovery\n\n- [XML sitemap](${SITE_URL}/sitemap.xml): Priority crawl list of ${sitemapEntries.length} canonical pages with hreflang and lastmod; all ${LANGS.length * segments.length} localized pages remain available.\n- [Robots directives](${SITE_URL}/robots.txt): Crawler access and sitemap location.\n`;
fs.writeFileSync(path.join(DIST,'llms.txt'),llms);
console.log(`Built ${LANGS.length * segments.length} pages in ${DIST}`);


import {updateSearchCopy} from './search-copy.mjs';
updateSearchCopy({out:'dist',brand:'Mellstroy'});
