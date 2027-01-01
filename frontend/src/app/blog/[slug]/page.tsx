import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { ShareArticle } from "@/components/blog/ShareArticle";
import { PageHeading } from "@/components/ui/PageHeading";
import { TextLink } from "@/components/ui/TextLink";
import { articles, findArticle } from "@/data/articles";

const backLinkClass = "max-md:min-h-11 pointer-coarse:min-h-11";

/** Tells Next.js which article pages to make during the build. */
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) notFound();
  return { title: article.title, description: article.summary };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const article = findArticle((await params).slug);
  if (!article) notFound();

  const { fullText } = article;
  const widePhoto = article.widePhoto ?? article.photo;

  return (
    <>
      <article>
        <header className="bg-mist">
          <div className="container-page flex flex-col items-start py-10 md:pt-[68px] md:pb-[59px]">
            <TextLink href="/blog" back className={backLinkClass}>
              Back to Blog
            </TextLink>
            <p className="label-small mt-6 text-forest md:mt-9">
              {article.topic}
              {fullText && ` / ${fullText.readingTime}`}
            </p>
            <h1 className="mt-4 text-[2.75rem] md:mt-8 lg:text-[3.75rem] xl:text-[4.75rem]">
              {article.title}
            </h1>
            <p className="mt-6 text-[0.8125rem] leading-5 md:mt-9">
              {article.author} · {article.date}
            </p>
            <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-card md:aspect-[2/1] lg:aspect-[1200/410]">
              <Image
                src={widePhoto.image}
                alt={widePhoto.alt}
                fill
                sizes="(min-width: 1264px) 1200px, 100vw"
                loading="eager"
                fetchPriority="high"
                className="object-cover"
                style={{ objectPosition: widePhoto.imagePosition }}
              />
            </div>
          </div>
        </header>

        <div className="container-page py-14 md:py-19">
          {fullText ? (
            <div>
              <ReadingProgress />
              <div className="mt-4 max-w-[760px]">
                <p className="text-[1.0625rem] leading-[26px]">{fullText.intro}</p>
                {fullText.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="mt-6 text-[2.125rem] md:text-[2.625rem]">
                      {section.heading}
                    </h2>
                    <p className="mt-4 text-[0.9375rem] leading-[23px]">{section.text}</p>
                  </section>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-[760px]">
              <p className="text-[1.0625rem] leading-[26px]">{article.summary}</p>
              <p className="mt-4 text-[0.9375rem] leading-[23px]">
                The full article will be added soon.
              </p>
            </div>
          )}
          <div className="mt-10">
            <ShareArticle path={`/blog/${article.slug}`} title={article.title} />
          </div>
        </div>
      </article>

      <section className="bg-mist">
        <div className="container-page py-14 md:py-19">
          <PageHeading label="Keep reading" title="Related articles" />
          <div className="mt-[34px] grid gap-x-[22px] gap-y-6 md:grid-cols-2">
            {article.related.map(({ slug, photo }) => {
              const related = findArticle(slug);
              if (!related) return null;
              return (
                <ArticleCard
                  key={slug}
                  article={{ ...related, photo: photo ?? related.photo }}
                />
              );
            })}
          </div>
          <TextLink href="/blog" className={`mt-8 ${backLinkClass}`}>
            Back to Blog
          </TextLink>
        </div>
      </section>
    </>
  );
}
