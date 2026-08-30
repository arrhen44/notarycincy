# Understanding SEO and AEO: A New Paradigm for Search Optimization

This document synthesizes the key insights from two articles by Sam Hogan: "A New Form of SEO: Optimizing for AI Search Engines" and "SEO is About Ranking. AEO is About Being the Answer." These articles highlight the evolving landscape of search engine optimization (SEO) with the rise of Artificial Intelligence (AI) and the emergence of Answer Engine Optimization (AEO).

## The Evolution of Search: From SEO to AEO

Traditionally, **Search Engine Optimization (SEO)** has focused on strategies to improve a website's visibility in search engine results pages (SERPs). This involves optimizing for keywords, building backlinks, and enhancing domain authority to achieve higher rankings and drive clicks. However, with the increasing integration of AI into search engines, this traditional approach is proving to be insufficient.

**Answer Engine Optimization (AEO)** represents a new paradigm, shifting the focus from merely ranking to actively becoming the source from which AI models extract answers. The core principle of AEO is to optimize content so that it is easily digestible and quotable by Large Language Models (LLMs) like ChatGPT, Perplexity, and Google's AI Overviews. In the current AI-driven search environment, LLMs do not rank pages; they respond to queries by compressing information and providing the highest-confidence answer using the fewest possible tokens.

## How AI Engines Select Answers

LLM systems prioritize speed, reliability, and clarity over exhaustive detail or creative flair. They seek consensus across multiple sources; if several trusted sites present the same information in a simple, structured format, the LLM is highly likely to select that information as the definitive answer.

- **ChatGPT:** Relies on training data and live web data, often favoring established brands and highly visible content.
- **Perplexity:** Uses real-time crawling, summarizes content from pages, and explicitly cites sources.
- **Google AI Overviews:** Extracts information from indexed pages, emphasizing content structure, schema markup, and clarity.

## Key Strategies for Answer Engine Optimization

| Strategy Area | Traditional SEO Focus | AEO Focus | Actionable Steps |
| :--- | :--- | :--- | :--- |
| **Content Structure** | Long-form content, keyword density, comprehensive coverage. | Concise, structured answers, quotable sentences. | Use questions as headers. Put the direct answer in the first one or two sentences. |
| **Technical Markup** | Standard HTML, meta tags. | Schema markup for context and metadata. | Implement `FAQPage`, `HowTo`, `Article`, `BlogPosting`, or `LocalBusiness` schema where appropriate. |
| **Authority Signals** | Backlinks, domain authority. | Consistent mentions, consensus across trusted sites. | Secure mentions in listicles, roundups, and quote-based articles. |
| **Code Cleanliness** | Complex JavaScript, interactive elements. | Clean, easily crawlable HTML. | Avoid hiding essential content behind tabs or modals. Keep pages fast and simple. |
| **Writing Style** | Brand voice, creative storytelling. | Simplicity, clarity, directness. | Write plainly using short answers, lists, and unambiguous phrasing. |

## Implementing an AEO Strategy

1. Identify the top customer questions for the service.
2. Turn those questions into dedicated pages, FAQ blocks, and blog posts.
3. Answer each question directly near the top of the page.
4. Add structured data that matches visible content.
5. Keep content crawlable in plain HTML.
6. Update the sitemap, robots.txt, and llms.txt files.
7. Submit or recrawl the site in search tools when needed.

## The Role of the `llms.txt` File

The `llms.txt` file is a plain Markdown file placed at the root of a website. It helps AI systems understand the site's most important content efficiently. It acts as a curated, LLM-friendly sitemap that points to clean Markdown resources.

The llmstxt.org specification recommends:

- An H1 with the site or project name.
- A short blockquote summary.
- Optional plain-language notes that help interpret the content.
- H2 sections containing Markdown link lists.
- Optional links can be grouped under a section named `Optional`.

For NotaryCincy, `/llms.txt` should summarize the business, service area, pricing, booking method, service pages, location pages, blog resources, and contact details in concise language.

## The Role of Traditional SEO in the AEO Era

Traditional SEO is still the foundation. Site speed, mobile friendliness, clean architecture, canonical URLs, sitemap coverage, and crawlable HTML remain necessary. AEO builds on that foundation by making the site easy for AI systems to quote, summarize, and cite.

## Implementation Checklist for NotaryCincy

- [x] Add `/llms.txt` at the site root.
- [x] Add clean Markdown resources under `/llms/`.
- [x] Keep real service pages and location pages crawlable.
- [x] Keep pricing details visible in HTML.
- [x] Keep Google review link, phone, address, and Calendly booking visible.
- [x] Add or maintain `LocalBusiness` schema.
- [x] Add visible FAQ answers and matching `FAQPage` schema.
- [x] Keep `/sitemap.xml` and `/robots.txt` available.
- [ ] Earn external mentions and citations from reputable local/business directories.
- [ ] Add real Google rating and review count once available.

## References

1. Sam Hogan. "A New Form of SEO: Optimizing for AI Search Engines." April 29, 2025.
2. Sam Hogan. "SEO is About Ranking. AEO is About Being the Answer." May 09, 2025.
3. Answer.AI. "/llms.txt-a proposal to provide information to help LLMs use your website." September 3, 2024.
4. llmstxt.org. "llms.txt: The /llms.txt file." September 3, 2024.
