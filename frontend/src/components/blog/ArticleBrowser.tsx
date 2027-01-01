"use client";

import { useRef, useState } from "react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { FeaturedArticle } from "@/components/blog/FeaturedArticle";
import { articles, topics, type Article, type Topic } from "@/data/articles";

/** Small letters and one kind of apostrophe, so "Beginner's" finds "Beginner’s". */
function simplify(text: string): string {
  return text.toLowerCase().replace(/[‘’]/g, "'");
}

/** True when every word of the search is in the title or the summary. */
function matchesSearch(article: Article, search: string): boolean {
  const text = simplify(`${article.title} ${article.summary}`);
  return simplify(search)
    .split(/\s+/)
    .every((word) => text.includes(word));
}

/** Search box, topic buttons and the articles that match them. */
export function ArticleBrowser() {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState<Topic | null>(null);
  const searchBox = useRef<HTMLInputElement>(null);

  const isFiltering = search.trim() !== "" || topic !== null;
  const matches = articles.filter(
    (article) =>
      (topic === null || article.topic === topic) && matchesSearch(article, search),
  );
  const [featured, ...others] = articles;
  const cards = isFiltering ? matches : others;

  function clearFilters() {
    setSearch("");
    setTopic(null);
    // The button disappears, so keyboard users continue in the search box.
    searchBox.current?.focus();
  }

  return (
    <>
      <search>
        <label htmlFor="article-search" className="sr-only">
          Search articles
        </label>
        <div className="relative">
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-[19px] size-3 -translate-y-1/2 text-ink"
          >
            <circle cx="5" cy="5" r="4" />
            <path d="m8 8 3.25 3.25" />
          </svg>
          {/* 16px text on phones and tablets stops iPhones from zooming in. */}
          <input
            ref={searchBox}
            id="article-search"
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            placeholder="Search articles"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="block h-12 w-full rounded-card border border-line-active bg-white pr-4 pl-[43px] text-base text-ink transition-colors duration-200 placeholder:text-body hover:border-sage lg:text-[0.8125rem]"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
          <div role="group" aria-label="Choose a topic" className="flex flex-wrap gap-2.5">
            {[null, ...topics].map((item) => (
              <button
                key={item ?? "All"}
                type="button"
                aria-pressed={item === topic}
                onClick={() => setTopic(item)}
                className={`h-11 min-w-11 rounded-card border px-[13px] text-xs font-semibold text-ink transition-colors duration-200 md:h-9 md:min-w-0 md:pointer-coarse:h-11 md:pointer-coarse:min-w-11 ${
                  item === topic
                    ? "border-sage bg-sage"
                    : "border-line bg-white hover:border-line-active hover:bg-mist"
                }`}
              >
                {item ?? "All"}
              </button>
            ))}
          </div>
          <p role="status" className="text-sm md:ml-auto">
            {matches.length === 0
              ? "No articles found"
              : `${matches.length} ${matches.length === 1 ? "article" : "articles"}`}
          </p>
        </div>
      </search>

      <h2 className="sr-only">Articles</h2>
      <div className="mt-[34px] space-y-6 md:space-y-[34px]">
        {!isFiltering && <FeaturedArticle article={featured} />}
        {cards.length > 0 ? (
          <div className="grid gap-x-[22px] gap-y-6 md:grid-cols-2 md:gap-y-[34px] lg:grid-cols-3">
            {cards.map((article) => (
              <ArticleCard key={article.slug} article={article} showDate />
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-line bg-white px-6 py-12 text-center">
            <h3 className="text-[2.125rem]">No articles found</h3>
            <p className="mt-3">Try another word or choose a different topic.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 min-h-11 rounded-card bg-forest px-4 text-xs font-semibold text-white transition-colors duration-200 hover:bg-forest-dark"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
