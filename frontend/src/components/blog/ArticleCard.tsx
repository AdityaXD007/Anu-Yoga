import { Card } from "@/components/ui/Card";
import { TextLink } from "@/components/ui/TextLink";
import type { Article } from "@/data/articles";

type ArticleCardProps = {
  article: Article;
  /** Author and date. Related articles leave them out. */
  showDate?: boolean;
};

export function ArticleCard({ article, showDate = false }: ArticleCardProps) {
  return (
    <Card
      hasLink
      compact
      widePhoto
      image={article.photo.image}
      alt={article.photo.alt}
      imagePosition={article.photo.imagePosition}
    >
      <p className="label-small text-forest">{article.topic}</p>
      <h3 className="mt-2 text-[2.125rem]">{article.title}</h3>
      <p className="mt-2 text-sm leading-[22px]">{article.summary}</p>
      {showDate && (
        <p className="mt-2 text-xs leading-5">
          {article.author} · {article.date}
        </p>
      )}
      <div className="mt-auto flex pt-2">
        <TextLink
          href={`/blog/${article.slug}`}
          context={article.title}
          className="max-md:min-h-11 pointer-coarse:min-h-11"
        >
          Read More
        </TextLink>
      </div>
    </Card>
  );
}
