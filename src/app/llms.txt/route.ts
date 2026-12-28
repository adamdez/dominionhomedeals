import { SITE } from "@/lib/constants";
import { SELLER_SEO_PAGES, sellerBusinessSummary, sellerReadingList } from "@/lib/seller-seo-pages";

const body = `# Dominion Homes

${sellerBusinessSummary}

## Who buys the house
- [Two Spokane County sales and who closed](${SITE.url}/stories)
- [What happens if a buyer backs out](${SITE.url}/#buyer-backs-out)
- [Sellers’ questions about closing costs and the final buyer](${SITE.url}/sell)

## Selling options
${sellerReadingList}

## Spokane and North Idaho guides
${SELLER_SEO_PAGES.map(page => `- [${page.title}](${SITE.url}/${page.slug})`).join("\n")}

## More information
- [Detailed answers and local sources](${SITE.url}/llms-full.txt)
- [Sitemap](${SITE.url}/sitemap.xml)
`;

export function GET() {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "index, follow",
      "Link": `<${SITE.url}/llms.txt>; rel="canonical", <${SITE.url}/sitemap.xml>; rel="sitemap"`,
    },
  });
}
