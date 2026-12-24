import { serializeJsonLd } from "../../lib/seo";

/** 服务端输出 JSON-LD 结构化数据（静态导出时会被保留，不会被当作客户端运行时脚本清理） */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
