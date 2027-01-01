import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { cardHover, photoHover } from "@/components/ui/Card";
import type { Article } from "@/data/articles";

/** Wide card with the photo on the left and the text on the right. */
export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <article
      className={`group/card grid gap-6 rounded-card border border-line bg-white p-5 min-[900px]:grid-cols-2 min-[900px]:gap-8 md:px-[22px] md:py-[34px] ${cardHover}`}
    >
      <div className="relative aspect-video overflow-hidden min-[900px]:aspect-auto min-[900px]:min-h-80">
        <Image
          src={article.photo.image}
          alt={article.photo.alt}
          fill
          sizes="(min-width: 1280px) 560px, (min-width: 900px) 50vw, 100vw"
          className={`object-cover ${photoHover}`}
          style={{ objectPosition: article.photo.imagePosition }}
        />
      </div>
      <div>
        <p className="label-small text-forest">Featured / {article.topic}</p>
        <h3 className="mt-3 text-[clamp(2.125rem,4vw+0.5rem,3.25rem)]">
          {article.title}
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-[23px]">{article.summary}</p>
        <p className="mt-3 text-xs leading-5">
          {article.author} · {article.date}
        </p>
        <ButtonLink href={`/blog/${article.slug}`} className="mt-4">
          <span>
            Read More<span className="sr-only">: {article.title}</span>
          </span>
        </ButtonLink>
      </div>
    </article>
  );
}
