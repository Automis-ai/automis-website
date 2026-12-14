/** @type {import('next').NextConfig} */
const nextConfig = {
  // scripts/verify.sh compila in .next-verify per non pestare un `next dev` acceso. Su Vercel non è impostata.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // I PDF delle guide stanno in private/ (non in public/): li serve solo /api/guide-pdf a chi ha il
  // cookie di accesso. Senza questa riga Vercel non li include nel pacchetto della funzione.
  experimental: {
    outputFileTracingIncludes: { "/api/guide-pdf": ["./private/guides/**/*"], "/api/guide-og/[code]": ["./lib/fonts/*.ttf"] },
  },
  async redirects() {
    // Pages retired in the 2026-07 site rollout — keep old links alive.
    return [
      { source: "/paid-ads-management", destination: "/ai-automations", permanent: true },
      { source: "/it/paid-ads-management", destination: "/it", permanent: true },
      // Pagina automazioni rinominata in italiano il 20/11/2026.
      { source: "/it/ai-automations", destination: "/it/automazioni-ia", permanent: true },
      { source: "/coming-soon", destination: "/", permanent: true },
      { source: "/blog-details", destination: "/blog", permanent: true },
      // IG-bio landing renamed: /arcangelo -> /playbook.
      { source: "/arcangelo", destination: "/playbook", permanent: true },
      // Jumpstart Audit a pagamento eliminata il 10/12/2026: al suo posto l'audit IA gratuito.
      // Redirect permanenti perché i vecchi indirizzi restano in email già mandate e link esterni.
      { source: "/jumpstart-audit", destination: "/free-ai-audit", permanent: true },
      { source: "/it/jumpstart-audit", destination: "/it/audit-ia-gratuito", permanent: true },
      { source: "/pt/jumpstart-audit", destination: "/pt/auditoria-ia-gratuita", permanent: true },
      // Lo slug inglese con il prefisso di un'altra lingua (switch di lingua «a mano»): porta al gemello vero.
      { source: "/it/free-ai-audit", destination: "/it/audit-ia-gratuito", permanent: true },
      { source: "/pt/free-ai-audit", destination: "/pt/auditoria-ia-gratuita", permanent: true },
      { source: "/consultation", destination: "/free-ai-audit", permanent: false },
      // Link corti per i messaggi WhatsApp del bot guide (21/11/2026): in chat si vede automis.ai/call, non l'URL lungo.
      // Temporanei (307) di proposito: il bot li usa a lungo, la destinazione può cambiare.
      { source: "/call", destination: "https://api.leadconnectorhq.com/widget/bookings/automis-it", permanent: false },
      { source: "/luca", destination: "https://wa.me/393516026920?text=Ciao%20Luca%2C%20vorrei%20parlare%20con%20te", permanent: false },
      { source: "/g/:slug", destination: "/it/guide/leggi/:slug", permanent: false },
      // Guide di ruolo rinominate il 13/11/2026: i link già mandati su WhatsApp restano vivi.
      { source: "/it/guide/leggi/il-conto-dell-ia", destination: "/it/guide/leggi/cfo-il-conto-dell-ia-prima-di-firmare", permanent: true },
      { source: "/it/guide/leggi/dove-mettere-l-ia-nel-2027", destination: "/it/guide/leggi/ceo-dove-mettere-l-ia-nel-2027", permanent: true },
      { source: "/it/guide/leggi/i-contatti-che-perdi", destination: "/it/guide/leggi/direzione-commerciale-l-ia-sui-contatti-che-perdi", permanent: true },
      { source: "/it/guide/leggi/report-e-follow-up-senza-farli-a-mano", destination: "/it/guide/leggi/operations-report-e-follow-up-senza-farli-a-mano", permanent: true },
      { source: "/it/guide/leggi/il-cervello-aziendale-cos-e", destination: "/it/guide/leggi/titolari-il-company-brain-come-e-perche-costruirlo", permanent: true },
      { source: "/it/guide/leggi/company-brain-come-e-perche-costruire-il-tuo-cervello-aziendale", destination: "/it/guide/leggi/titolari-il-company-brain-come-e-perche-costruirlo", permanent: true },
    ];
  },
  // Queste due righe hanno risparmiato una ristrutturazione da 158 file.
  //
  // Il root layout legge headers() per l'attributo <html lang>, il che rende dinamica
  // ogni pagina del sito: `cache-control: private, no-store` e `x-vercel-cache: MISS`
  // su ogni richiesta, Googlebot compreso. L'unico modo per tornare statici sarebbe
  // spezzare l'app in sette root layout con i route group — 158 file spostati, e
  // niente di verificabile prima del deploy.
  //
  // MISURATO in produzione il 31/08/2026: con questi header la seconda richiesta alla
  // stessa URL risponde `x-vercel-cache: HIT` su tutte le pagine provate (/, /blog,
  // /it/blog, /pt/blog, un articolo, /it/voice-ai), mentre /api/* resta MISS e il
  // browser continua a ricevere no-store. Beneficio preso, ristrutturazione annullata.
  //
  // CDN-Cache-Control e Vercel-CDN-Cache-Control sono letti dalla CDN e NON vengono
  // inoltrati al browser, quindi non cambiano il comportamento del client: per
  // questo possono convivere con il no-store che Next emette dalla lambda.
  //
  // /api/* resta fuori: sono route con effetti (consent, contact, conversions) e
  // cacharle sarebbe un errore, non un'ottimizzazione.
  async headers() {
    return [
      {
        // /en/try is a live demo served from another project via rewrite. A 1h CDN cache
        // there serves stale HTML after a redeploy, so it is excluded alongside /api.
        //
        // Le pagine della guida (IT/EN) dipendono dal cookie di accesso: restano fuori, altrimenti la CDN
        // servirebbe a tutti la risposta del primo visitatore (il rimando alla landing, o peggio la guida
        // aperta a chi non ha fatto l'email). La CDN non guarda i cookie.
        // /report/<codice> (14/12): redirect a un link firmato valido un'ora, va chiesto fresco a ogni clic.
        source: "/((?!api/|report/|en/try|it/alternativa-a-manychat/guida|manychat-alternative/guide|it/guide$|it/guide/).*)",
        headers: [
          { key: "Vercel-CDN-Cache-Control", value: "max-age=3600" },
          { key: "CDN-Cache-Control", value: "max-age=3600" },
        ],
      },
      {
        // Catalogo guide: legge catalogo.json dal bucket (cache 5 minuti nel codice). Con l'ora di CDN di tutte le
        // altre pagine una guida nuova non comparirebbe entro 5 minuti: qui la CDN tiene 5 minuti, come il loader.
        source: "/it/guide",
        headers: [
          { key: "Vercel-CDN-Cache-Control", value: "max-age=300" },
          { key: "CDN-Cache-Control", value: "max-age=300" },
        ],
      },
      {
        // Pagine brevi dell'outreach (lib/guideCorrelate.js, TARGETS): stesso catalogo, stessi 5 minuti di CDN.
        source: "/it/guide/:target(cfo|ceo|studi)",
        headers: [
          { key: "Vercel-CDN-Cache-Control", value: "max-age=300" },
          { key: "CDN-Cache-Control", value: "max-age=300" },
        ],
      },
      {
        // Lettore online: dipende dal cookie `ga_lettore`, mai in cache CDN (altrimenti la guida di uno la vedrebbe chiunque).
        source: "/it/guide/leggi/:slug*",
        headers: [
          { key: "Vercel-CDN-Cache-Control", value: "no-store" },
          { key: "CDN-Cache-Control", value: "no-store" },
        ],
      },
      {
        // Prezzi per regione (lib/region.js): la risposta cambia con il paese del visitatore, e la CDN
        // non guarda ne' il paese ne' il cookie. Queste pagine non vanno in cache CDN.
        source: "/:page(voice-ai|how-we-work|systems|en)",
        headers: [
          { key: "Vercel-CDN-Cache-Control", value: "no-store" },
          { key: "CDN-Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/systems/:category",
        headers: [
          { key: "Vercel-CDN-Cache-Control", value: "no-store" },
          { key: "CDN-Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/it/alternativa-a-manychat/guida",
        headers: [
          { key: "Vercel-CDN-Cache-Control", value: "no-store" },
          { key: "CDN-Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/manychat-alternative/guide",
        headers: [
          { key: "Vercel-CDN-Cache-Control", value: "no-store" },
          { key: "CDN-Cache-Control", value: "no-store" },
        ],
      },
    ];
  },

  async rewrites() {
    // /it/prova non e' una pagina del sito: e' l'app della demo porta a porta, servita da un
    // progetto Vercel separato. Cosi' si itera sulla demo senza toccare automis.ai.
    // Il :path* serve anche alle sue API interne, che vivono sotto /it/prova/api/.
    return [
      {
        source: "/it/prova",
        destination: "https://automis-prova-attivita-automis-team.vercel.app/it/prova",
      },
      {
        source: "/it/prova/:path*",
        destination: "https://automis-prova-attivita-automis-team.vercel.app/it/prova/:path*",
      },
      // /en/try is the English twin of /it/prova: a separate Vercel project
      // (automis-try-en) so the Italian demo is never touched by English changes.
      {
        source: "/en/try",
        destination: "https://automis-try-en-automis-team.vercel.app/en/try",
      },
      {
        source: "/en/try/:path*",
        destination: "https://automis-try-en-automis-team.vercel.app/en/try/:path*",
      },
      // Le due landing e-commerce (solo in italiano) sono file statici in public/ecommerce-static,
      // portati dal v2 così come sono. Il percorso pubblico resta /it/ecommerce/<piattaforma>.
      {
        // La Shopify nuova è una rotta del sito (app/it/ecommerce/shopify). Qui resta la versione statica di prima.
        source: "/it/ecommerce/shopify-prima",
        destination: "/ecommerce-static/shopify/index.html",
      },
      {
        // La WooCommerce nuova è una rotta del sito (app/it/ecommerce/woocommerce). Qui resta la versione statica di prima.
        source: "/it/ecommerce/woocommerce-prima",
        destination: "/ecommerce-static/woocommerce/index.html",
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;