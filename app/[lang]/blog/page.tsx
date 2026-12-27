import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, localePath } from "../../../lib/i18n";
import { getEntries } from "../../../lib/content";
import { buildBlogIndexJsonLd, buildLanguageAlternates } from "../../../lib/seo";
import { blogPage, ui } from "../../../content/site";
import { siteOrigin } from "../../layout";
import { JsonLd } from "../../components/JsonLd";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { PageIntro } from "../../components/PageIntro";
import { FeaturedEntries } from "../../components/FeaturedEntries";
import { PublicationList } from "../../components/PublicationList";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const title = lang === "zh"
    ? "Claude、ChatGPT 和 Gemini 实战案例与选购指南"
    : "Claude, ChatGPT and Gemini Case Studies";
  return {
    title,
    description: blogPage.lead[lang],
    openGraph: {
      type: "website",
      title,
      description: blogPage.lead[lang],
      url: localePath(lang, "blog"),
      images: [{ url: "/og.png" }],
    },
    alternates: {
      canonical: localePath(lang, "blog"),
      languages: buildLanguageAlternates("blog"),
    },
  };
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const origin = await siteOrigin();
  const posts = getEntries("posts", lang);

  return (
    <>
      <JsonLd data={buildBlogIndexJsonLd(origin, lang)} />
      <SiteHeader lang={lang} path="blog" />

      <main id="main">
        <section className="band band-plain">
          <div className="container">
            <PageIntro title={blogPage.title[lang]} lead={blogPage.lead[lang]} />

            <hr className="rule" />

            {posts.length ? (
              <>
                <FeaturedEntries items={posts} lang={lang} archiveLabel={lang === "zh" ? "查看全部文章" : "View all articles"} />
                <PublicationList
                  items={posts}
                  lang={lang}
                  title={lang === "zh" ? "全部文章" : "All articles"}
                  note={lang === "zh" ? "实战复盘、竞赛工作流与工具实践。点击标题阅读全文。" : "Field notes, competition workflows, and AI tool guides. Select a title to read the full article."}
                  image="/art/post-technical-letters.jpg"
                />
              </>
            ) : (
              <p className="empty-note">{ui.empty[lang]}</p>
            )}
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
