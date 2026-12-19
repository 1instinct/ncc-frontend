import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { AudienceTags, DocPage } from "@components/Conservancy";
import { articles, getArticle } from "../../content/conservancy/articles";
import { Article } from "../../content/conservancy/types";

interface Props {
  article: Article;
}

const ArticlePage = ({ article }: Props) => (
  <DocPage
    doc={article}
    notes={article.editorNotes}
    meta={
      <div className="mb-3">
        <AudienceTags audiences={article.audiences} />
      </div>
    }
  >
    <div className="mt-16 border-t border-border pt-8">
      <Link href="/articles" className="text-brand">
        ← All articles
      </Link>
    </div>
  </DocPage>
);

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: articles.map((a) => ({ params: { slug: a.slug } })),
  fallback: false
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const article = getArticle(String(params?.slug));
  return article ? { props: { article } } : { notFound: true };
};

export default ArticlePage;
