import { notFound } from "next/navigation";
import { MainContent } from "@/components/MainContent";
import { CompleteFooter } from "@/components/CompleteFooter";
import { CategoryHeader } from "@/components/CategoryHeader";
import { getArticlesByCategory, CATEGORIES, type Category } from "@/lib/content";
import { liteList } from "@/lib/themen";
import { CoverCardGrid } from "@/components/CoverCardGrid";

export function generateStaticParams() {
  return CATEGORIES.map((slug) => ({ slug }));
}

// Own title/description + self-canonical, so Google doesn't treat category pages as
// duplicates of the home page (they used to inherit the root layout's title/description).
const CATEGORY_META: Record<string, { title: string; description: string }> = {
  ai: {
    title: "KI-Tools & Tutorials — KI-Lampe",
    description: "Alle KI-Artikel auf KI-Lampe: ComfyUI, Bild- und Videomodelle, Cloud-GPUs und lokale KI-Tools, getestet und verständlich erklärt.",
  },
  art: {
    title: "Kunst & KI — KI-Lampe",
    description: "Kunst trifft KI: Stile, Workflows und Ideen rund um KI-Kunst, Illustration und kreative Bildgenerierung auf KI-Lampe.",
  },
  games: {
    title: "Games & Game Design — KI-Lampe",
    description: "Deep-Dives zu Games und Game Design: Mechaniken, Klassiker und die Ideen hinter großen Spielen, erklärt auf KI-Lampe.",
  },
};

export function generateMetadata({ params }: { params: { slug: string } }) {
  const m = CATEGORY_META[params.slug];
  if (!m) return {};
  return { title: m.title, description: m.description, alternates: { canonical: `/category/${params.slug}` } };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const slug = params.slug as Category;
  if (!CATEGORIES.includes(slug)) {
    notFound();
  }

  const articles = getArticlesByCategory(slug);

  return (
    <MainContent>
      <div className="mx-auto max-w-[1180px]">
        <CategoryHeader category={slug} />
        {/* Universal home-grid cards, filtered to the active language */}
        <CoverCardGrid articles={liteList(articles)} emptyText="More coming soon" />
      </div>

      <CompleteFooter />
    </MainContent>
  );
}
