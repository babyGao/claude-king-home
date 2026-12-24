import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "../../lib/i18n";
import { identity, ui } from "../../content/site";
import { LanguageSwitch } from "./LanguageSwitch";

/**
 * 顶部导航：品牌头像 + 站名 + 文章 + 关于店铺 + 语言切换 + 前往一号馆。
 */
export function SiteHeader({
  lang,
  path = "",
  tone = "plain",
}: {
  lang: Locale;
  path?: string;
  tone?: "plain" | "tint";
}) {
  return (
    <header className={`site-header ${tone === "tint" ? "site-header-tint" : ""}`.trim()}>
      <div className="site-header-inner">
        <Link className="brand" href={localePath(lang)}>
          <Image
            className="brand-avatar"
            src={identity.avatar}
            alt=""
            width={30}
            height={30}
            priority
          />
          <span>{identity.brand[lang]}</span>
        </Link>

        <nav className="site-nav" aria-label={lang === "zh" ? "主导航" : "Primary navigation"}>
          <Link href={localePath(lang, "blog")}>{ui.navBlog[lang]}</Link>
          <Link className="nav-optional" href={`${localePath(lang)}#about`}>
            {ui.navAbout[lang]}
          </Link>

          <LanguageSwitch lang={lang} path={path} />

          <a
            className="button button-primary"
            href={identity.shopUrl}
            target="_blank"
            rel="noreferrer noopener"
            data-umami-event="click-shop"
            data-umami-event-placement="header-cta"
          >
            {ui.visitShop[lang]}
          </a>
        </nav>
      </div>
    </header>
  );
}
