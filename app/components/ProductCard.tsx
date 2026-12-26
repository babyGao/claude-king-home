import Image from "next/image";
import { Arrow } from "./Arrow";
import type { ProductItem } from "../../content/site";

/**
 * 首页主力商品卡片：复用与 EntryCard 完全一致的奶油卡片排版与视觉比例，
 * 顶部展示 16:10 原创编辑部风格配图，底部直达克劳德大王一号馆对应商品页。
 */
export function ProductCard({
  item,
  actionLabel,
}: {
  item: ProductItem;
  actionLabel: string;
}) {
  return (
    <article className="entry-card">
      <a
        className="entry-card-cover"
        href={item.url}
        target="_blank"
        rel="noreferrer noopener"
        tabIndex={-1}
        aria-hidden="true"
        data-umami-event="click-product"
        data-umami-event-product={item.slug}
        data-umami-event-placement="home-card-cover"
      >
        <Image src={item.cover} alt={item.title} fill sizes="(max-width: 900px) 100vw, 33vw" />
      </a>

      <div className="entry-card-body">
        <h3>
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer noopener"
            data-umami-event="click-product"
            data-umami-event-product={item.slug}
            data-umami-event-placement="home-card-title"
          >
            {item.title}
          </a>
        </h3>
        <p className="entry-card-summary">{item.summary}</p>
        <a
          className="inline-link"
          href={item.url}
          target="_blank"
          rel="noreferrer noopener"
          data-umami-event="click-product"
          data-umami-event-product={item.slug}
          data-umami-event-placement="home-card-highlight"
        >
          {item.highlight}
          <Arrow />
        </a>
      </div>

      <dl className="entry-card-meta">
        <div>
          <dt>{item.meta1Label}</dt>
          <dd>{item.meta1Value}</dd>
        </div>
        <div>
          <dt>{item.meta2Label}</dt>
          <dd>{item.meta2Value}</dd>
        </div>
      </dl>

      <a
        className="button button-dark"
        href={item.url}
        target="_blank"
        rel="noreferrer noopener"
        data-umami-event="click-product"
        data-umami-event-product={item.slug}
        data-umami-event-placement="home-card-cta"
      >
        {actionLabel}
        <Arrow />
      </a>
    </article>
  );
}
