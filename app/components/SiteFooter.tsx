import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "../../lib/i18n";
import { footer, identity, ui } from "../../content/site";

/** 深色页脚，每一页都以它收尾。 */
export function SiteFooter({ lang, layout = "columns" }: { lang: Locale; layout?: "columns" | "compact" }) {
  const year = new Date().getUTCFullYear();

  return (
    <footer className={`site-footer${layout === "compact" ? " site-footer-compact" : ""}`}>
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Link className="brand" href={localePath(lang)}>
            <Image
              className="brand-avatar brand-avatar-sm"
              src={identity.avatar}
              alt=""
              width={26}
              height={26}
              loading="eager"
            />
            <span>{identity.brand[lang]}</span>
          </Link>
          {layout === "columns" ? <p>{identity.role[lang]}</p> : null}
        </div>

        {layout === "compact" ? (
          <nav className="site-footer-links" aria-label={lang === "zh" ? "页脚导航" : "Footer navigation"}>
            <Link href={localePath(lang, "blog")}>{ui.navBlog[lang]}</Link>
            <Link href={`${localePath(lang)}#about`}>{ui.navAbout[lang]}</Link>
            <a
              href={identity.shopUrl}
              target="_blank"
              rel="noopener sponsored"
              data-umami-event="click-shop"
              data-umami-event-placement="footer-compact"
            >
              {ui.visitShop[lang]}
            </a>
          </nav>
        ) : (
          <div className="site-footer-columns">
            {footer.columns[lang].map((column) => (
              <div key={column.title} className="site-footer-column">
                <h2>{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {link.href.startsWith("#") ? (
                        <Link href={`${localePath(lang)}${link.href}`}>{link.label}</Link>
                      ) : (
                        <Link href={localePath(lang, link.href)}>{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="site-footer-column">
              <h2>{lang === "zh" ? "店铺与专栏" : "Shop & Columns"}</h2>
              <ul>
                {identity.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel={/^https?:\/\/(?:([^/]*\.)?16688\.com\.cn|47\.84\.241\.104\/sku\/)\b/i.test(link.url) ? "noopener sponsored" : "noopener"}
                      data-umami-event="click-footer-link"
                      data-umami-event-url={link.url}
                    >
                      {link.label[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="site-footer-base" id="credits">
        <p>
          © {year} {identity.name[lang]}. {footer.rights[lang]}
        </p>
        <p>{footer.credits[lang]} · <a href="/sitemap.xml">{lang === "zh" ? "站点地图" : "Sitemap"}</a></p>
      </div>
    </footer>
  );
}
