# Netflox SEO Strategy

## 1) Objective

TH: ทำให้หน้าเนื้อหาของ Netflox ถูกค้นพบได้ง่าย, ติดอันดับได้ในคำค้นเชิงหมวด และคงคุณภาพ Core Web Vitals

EN: Make Netflox content pages discoverable, rank for category intent keywords, and maintain strong Core Web Vitals.

## 2) SEO Architecture for Next.js

- Use App Router metadata API for page title and description
- Build server-rendered content pages for indexability
- Generate sitemap.xml for home, category, detail pages
- Maintain robots.txt rules for crawl control
- Add canonical links for deduplication
- Add Open Graph and Twitter cards for sharing
- Add JSON-LD schema for VideoObject and BreadcrumbList

## 3) URL and Information Structure

- Home: /
- Browse category: /browse/{category-slug}
- Browse genre: /genre/{genre-slug}
- Content detail: /title/{content-slug}
- Search: /search?q=

Rules:
- Use stable lowercase slugs
- Keep URLs semantic and short
- Prevent duplicate query-only index pages when not needed

## 4) On-Page Requirements

- Unique title tag per page
- Unique meta description per detail page
- H1 equals content title
- Use structured sections: synopsis, cast, genre, region, year
- Internal links from home rows to detail pages
- Related content links to improve crawl graph

## 5) Technical Quality Targets

- LCP under 2.5 seconds at p75
- INP under 200 milliseconds at p75
- CLS under 0.1 at p75
- Image optimization with responsive sizes
- Lazy loading for below-the-fold rows
- Avoid large client bundles on first load

## 6) Keyword and Content Cluster

Primary intent groups:
- TH: หนังไทยออนไลน์, ซีรีส์เกาหลี, หนังจีนพากย์ไทย
- EN: Thai movies streaming, Korean series online, Chinese drama streaming

Cluster pages:
- Regional pages
- Genre pages
- Combined pages, for example Korean Romance

## 7) KPI and Verification

| KPI | Target | Verification |
|---|---|---|
| Indexed content pages | More than 90 percent | Search Console index report |
| CTR from search | Improve month over month | Search Console performance |
| Core Web Vitals pass rate | More than 75 percent sessions | RUM plus Search Console |
| Organic sessions | Growth by weekly baseline | Analytics dashboard |

## 8) Risks and Mitigation

- Risk: thin pages with low content value
  - Mitigation: enrich detail pages with synopsis, tags, related titles
- Risk: duplicated metadata across many titles
  - Mitigation: template with unique dynamic fields
- Risk: crawl budget waste on parameter pages
  - Mitigation: canonical and robots policy
