import "@css/fontawesome-5.14.0.min.css";
import Link from "next/link";
import { ORG_ID } from "@/components/site/OrganizationJsonLd";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CTAButton from "@/components/CTAButton";
import BlogToc from "@/components/blog/BlogToc";
import ToolEmbed from "@/components/blog/ToolEmbed";
import {
  getAuthor,
  getAuthorBio,
  getAuthorRole,
  getAuthorSocials,
  SOCIAL_ICON,
  SOCIAL_LABEL,
} from "@/lib/authors";
import { slugifyHeading } from "@/lib/blog";

/**
 * Booking calendars are per-market in GoHighLevel — an Italian reader must land
 * on the Italian calendar, not the English one. Keep in sync with the rest of
 * the site (VoiceBooking, CaseStudyDetail, the jumpstart flows).
 */
const BOOKING_URL = {
  en: "https://api.leadconnectorhq.com/widget/bookings/discover-automis",
  it: "https://api.leadconnectorhq.com/widget/bookings/automis-it",
  pt: "https://api.leadconnectorhq.com/widget/bookings/pt-automis",
};

/** Contact page path per locale. */
const CONTACT_PATH = { en: "/contact", it: "/it/contact", pt: "/pt/contact" };

/**
 * Google "Favorites": readers who add automis.ai see our articles more often in
 * Top Stories, AI Overviews and AI Mode. Deeplink, not Google's publisher.js:
 * no third-party script on every post, same flow for the reader.
 * https://developers.google.com/search/docs/appearance/preferred-sources
 */
const FAVORITES_URL = "https://www.google.com/preferences/favorites?q=automis.ai";
const FAVORITES_COPY = {
  en: {
    text: "Add Automis to your Google favorites and our articles show up more often when you search.",
    button: "Add to favorites",
  },
  it: {
    text: "Aggiungi Automis ai preferiti di Google e i nostri articoli ti compariranno più spesso quando cerchi.",
    button: "Aggiungi ai preferiti",
  },
  pt: {
    text: "Adicione a Automis aos favoritos do Google e os nossos artigos aparecerão com mais frequência nas suas pesquisas.",
    button: "Adicionar aos favoritos",
  },
};

/** Intl locale used to format the publish date. */
const DATE_LOCALE = { en: "en-US", it: "it-IT", pt: "pt-PT" };

/** schema.org inLanguage value per locale (pt = European Portuguese). */
const SCHEMA_LANG = { en: "en", it: "it-IT", pt: "pt-PT" };

/* Flatten a react-markdown node's text content (for heading anchor ids). */
function nodeText(node) {
  if (!node) return "";
  if (node.value) return node.value;
  if (node.children) return node.children.map(nodeText).join("");
  return "";
}

function youtubeEmbed(input) {
  if (!input) return null;
  const s = String(input).trim();
  if (/^[\w-]{11}$/.test(s)) return `https://www.youtube.com/embed/${s}`;
  const m = s.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/
  );
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

const mdComponents = {
  h2: ({ node, children }) => (
    <h2 id={slugifyHeading(nodeText(node))}>{children}</h2>
  ),
  h3: ({ node, children }) => (
    <h3 id={slugifyHeading(nodeText(node))}>{children}</h3>
  ),
  // react-markdown wraps images in a <p>, so use <span>s (display:block via CSS).
  img: ({ src, alt }) =>
    src ? (
      <span className="blog-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt || ""} loading="lazy" decoding="async" />
        {alt ? <span className="blog-figcaption">{alt}</span> : null}
      </span>
    ) : null,
  a: ({ href, children }) => {
    const external = href && /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
  // wrap tables so wide comparison tables scroll horizontally on mobile
  table: ({ children }) => (
    <div className="blog-table-wrap">
      <table>{children}</table>
    </div>
  ),
};

/**
 * moonb-style article: fully light, 2-column hero (text + illustration),
 * sticky "Contents" sidebar with the reading column beside it.
 */
export default function ArticleLayout({
  post,
  toc = [],
  minutes,
  related = [],
  locale = "en",
  labels,
  basePath = "/blog",
}) {
  const author = getAuthor(post.author);
  const authorRole = getAuthorRole(author, locale);
  const authorBio = getAuthorBio(author, locale);
  const socials = getAuthorSocials(author);
  // JSON-LD takes a single canonical author URL: the first listed profile.
  const socialUrl = socials.length ? socials[0].url : null;
  const embed = youtubeEmbed(post.youtube);
  const dateStr = post.date
    ? new Date(post.date).toLocaleDateString(DATE_LOCALE[locale] || "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  // ── JSON-LD ──
  const canonical = `https://automis.ai${basePath}/${post.slug}`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription || post.description,
    ...(post.image ? { image: [post.image] } : {}),
    ...(post.date ? { datePublished: post.date, dateModified: post.updated || post.date } : {}),
    author: {
      "@type": "Person",
      name: author.name,
      ...(socialUrl ? { url: socialUrl } : {}),
    },
    // Riferimento al nodo Organization dichiarato nel root layout. Prima qui c'era
    // una seconda descrizione della stessa azienda, per giunta con un logo diverso
    // (favicon.png invece di logo.png): due descrizioni dello stesso soggetto sono
    // esattamente cio' che rende un'entita' difficile da riconoscere.
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    inLanguage: SCHEMA_LANG[locale] || "en",
  };
  const faqLd =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  const authorBlock = (
    <div className="blog-author-row">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={author.avatar} alt={author.name} loading="lazy" />
      <div>
        <span className="blog-author-line">
          {author.name}
          {socials.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${author.name} on ${SOCIAL_LABEL[s.type] || s.type}`}
            >
              <i className={SOCIAL_ICON[s.type] || "fab fa-link"} />
            </a>
          ))}
        </span>
        <span className="blog-author-sub">{authorRole}</span>
      </div>
    </div>
  );

  const favCopy = FAVORITES_COPY[locale] || FAVORITES_COPY.en;
  const favorites = (variant) => (
    <div className={`blog-fav blog-fav--${variant}`}>
      <p className="blog-fav-text">{favCopy.text}</p>
      <a
        className="blog-fav-btn"
        href={FAVORITES_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fab fa-google" aria-hidden="true" />
        {favCopy.button}
      </a>
    </div>
  );

  return (
    <div className="blog-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      {/* ── HERO (light, 2 columns) ── */}
      <section className="blog-hero">
        <div className="blog-hero-inner">
          <div className="blog-hero-text">
            <div className="blog-hero-meta">
              {post.category && (
                <Link
                  href={`${basePath}?category=${encodeURIComponent(
                    post.category
                  )}`}
                  className="blog-hero-cat"
                >
                  {post.category}
                </Link>
              )}
              {dateStr && <span className="dot">·</span>}
              {dateStr && <span>{dateStr}</span>}
              <span className="dot">·</span>
              <span>
                {minutes} {labels.minRead}
              </span>
            </div>
            <h1 className="blog-hero-title">{post.title}</h1>
            {post.description && (
              <p className="blog-hero-sub">{post.description}</p>
            )}
            {authorBlock}
          </div>
          {post.image && (
            <div className="blog-hero-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.image} alt={post.title} loading="eager" />
            </div>
          )}
        </div>
      </section>

      {/* ── BODY: sticky Contents sidebar + reading column ── */}
      <section className="blog-body">
        <div className="blog-body-inner">
          <aside className="blog-body-aside">
            <BlogToc toc={toc} label={labels.toc} />
            {favorites("aside")}
          </aside>

          <div className="blog-body-main">
            {embed && (
              <div className="blog-video">
                <iframe
                  src={embed}
                  title={post.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            <div className="blog-article">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  ...mdComponents,
                  // ```tool\nkey\n``` renders a compact free tool; unknown keys render nothing.
                  pre: ({ node, children }) => {
                    const code = node && node.children && node.children[0];
                    const cls = (code && code.properties && code.properties.className) || [];
                    if (cls.includes("language-tool")) {
                      return <ToolEmbed spec={nodeText(code)} locale={locale} />;
                    }
                    return <pre>{children}</pre>;
                  },
                }}
              >
                {post.body}
              </ReactMarkdown>
            </div>

            {/* author bio */}
            <div className="blog-author-bio">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={author.avatar} alt={author.name} loading="lazy" />
              <div>
                <p className="blog-author-name">
                  {author.name}
                  {socials.map((s) => (
                    <a
                      key={s.url}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${author.name} on ${SOCIAL_LABEL[s.type] || s.type}`}
                    >
                      <i className={SOCIAL_ICON[s.type] || "fab fa-link"} />
                    </a>
                  ))}
                </p>
                <p className="blog-author-role">{authorRole}</p>
                {authorBio && <p className="blog-author-text">{authorBio}</p>}
              </div>
            </div>

            {/* FAQ (light) */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="blog-faq">
                <h2>{labels.faqTitle}</h2>
                {post.faqs.map((f, i) => (
                  <details key={i} className="blog-faq-item">
                    <summary>{f.question}</summary>
                    <p>{f.answer}</p>
                  </details>
                ))}
              </div>
            )}

            {/* Google favorites: mobile/tablet only (desktop has it in the sidebar) */}
            {favorites("inline")}

            {/* CTA (contained brand card) */}
            <div className="blog-cta">
              <h2>{labels.ctaTitle}</h2>
              <p>{labels.ctaText}</p>
              <div className="blog-cta-actions">
                <CTAButton
                  href={BOOKING_URL[locale] || BOOKING_URL.en}
                  external={true}
                  variant="primary"
                  size="large"
                >
                  {labels.ctaPrimary}
                </CTAButton>
                <CTAButton
                  href={CONTACT_PATH[locale] || CONTACT_PATH.en}
                  variant="secondary"
                  size="large"
                >
                  {labels.ctaSecondary}
                </CTAButton>
              </div>
            </div>

            {/* related */}
            {related.length > 0 && (
              <div className="blog-related">
                <h2>{labels.related}</h2>
                <div className="blog-related-grid">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`${basePath}/${r.slug}`}
                      className="blog-related-card"
                    >
                      {r.image && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img src={r.image} alt={r.title} loading="lazy" />
                      )}
                      <div className="blog-related-body">
                        {r.category && (
                          <span className="blog-related-cat">{r.category}</span>
                        )}
                        <span className="blog-related-title">{r.title}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
