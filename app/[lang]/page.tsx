import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "../../lib/i18n";
import { entryHref, getEntries } from "../../lib/content";
import { buildHomeJsonLd } from "../../lib/seo";
import { home, identity, ui } from "../../content/site";
import { siteOrigin } from "../layout";
import { JsonLd } from "../components/JsonLd";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { Constellation } from "../components/Constellation";
import { ProductCard } from "../components/ProductCard";
import { Arrow } from "../components/Arrow";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const origin = await siteOrigin();
  const flagshipProducts = home.products.items[lang];
  const recentPosts = getEntries("posts", lang).slice(0, 6);

  return (
    <>
      <JsonLd data={buildHomeJsonLd(origin, lang)} />
      <SiteHeader lang={lang} path="" tone="tint" />

      <main id="main">
        {/* 首屏：保留原有大屏双列比例，替换克劳德大王文案 */}
        <section className="band band-tint hero">
          <div className="container hero-grid">
            <h1>
              {home.hero.title[lang].map((segment, index) =>
                segment.mark ? (
                  <span key={index} className="mark">
                    {segment.t}
                  </span>
                ) : (
                  <span key={index}>{segment.t}</span>
                ),
              )}
            </h1>
            <p className="lead">{home.hero.lead[lang]}</p>
          </div>
        </section>

        {/* 深色艺术大屏：完整保留馆藏艺术图与滚动展开动效 */}
        <div className="band band-tint band-flush home-visual">
          <Constellation lang={lang} />
        </div>

        {/* 主力商品：沿用三张奶油卡片排版，配原创编辑部视觉图 */}
        <section className="band band-tint home-projects" id="products">
          <div className="container">
            <SectionHead
              title={home.products.title[lang]}
              lead={home.products.lead[lang]}
              href={identity.shopUrl}
              action={ui.viewAllProducts[lang]}
              external
              umamiEvent="click-shop"
              umamiPlacement="home-products-header"
            />
            <div className="card-grid">
              {flagshipProducts.map((item) => (
                <ProductCard key={item.slug} item={item} actionLabel={ui.viewProduct[lang]} />
              ))}
            </div>
          </div>
        </section>

        {/* 关于克劳德大王店铺与全部实战文章目录 */}
        <section className="band band-tint home-overview" id="about">
          <div className="container home-overview-grid">
            <div className="home-overview-intro">
              <div className="shop-badge">
                <Image
                  className="shop-avatar"
                  src={identity.avatar}
                  alt={identity.name[lang]}
                  width={56}
                  height={56}
                />
                <div>
                  <h2>{home.about.title[lang]}</h2>
                  <p className="shop-role">{identity.role[lang]}</p>
                </div>
              </div>
              <p>{home.about.body[lang][0]}</p>
              <a
                className="button button-dark"
                href={identity.shopUrl}
                target="_blank"
                rel="noreferrer noopener"
                data-umami-event="click-shop"
                data-umami-event-placement="home-about"
              >
                {ui.visitShop[lang]}
                <Arrow />
              </a>
            </div>
            <nav aria-label={lang === "zh" ? "近期文章" : "Recent articles"}>
              <ul className="home-updates">
                {recentPosts.map((item) => (
                  <li key={`${item.collection}-${item.slug}`}>
                    <Link href={entryHref(lang, item.collection, item.slug)}>
                      <span>{item.title}</span>
                      <span className="home-update-category">{item.category || ui.navBlog[lang]}</span>
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} layout="compact" />
    </>
  );
}

/** 区块标题：左边标题加一句话，右边一个外链/内链入口 */
function SectionHead({
  title,
  lead,
  href,
  action,
  external = false,
  umamiEvent,
  umamiPlacement,
}: {
  title: string;
  lead: string;
  href: string;
  action: string;
  external?: boolean;
  umamiEvent?: string;
  umamiPlacement?: string;
}) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        <p>{lead}</p>
      </div>
      {external ? (
        <a
          className="inline-link"
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          data-umami-event={umamiEvent}
          data-umami-event-placement={umamiPlacement}
        >
          {action}
          <Arrow />
        </a>
      ) : (
        <Link className="inline-link" href={href}>
          {action}
          <Arrow />
        </Link>
      )}
    </div>
  );
}
