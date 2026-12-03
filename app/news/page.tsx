import { MainContent } from "@/components/MainContent";
import { CompleteFooter } from "@/components/CompleteFooter";
import { NewsHeader } from "@/components/NewsHeader";
import { allArticlesLiteBoth } from "@/lib/themen";
import { CoverCardGrid } from "@/components/CoverCardGrid";

export const metadata = {
  title: "Alle Artikel — KI-Lampe",
  description: "Alle Artikel von KI-Lampe auf einen Blick: KI-Tools, KI-Video, KI-Kunst, Games und Game Design, neueste zuerst.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  const articles = allArticlesLiteBoth();

  return (
    <MainContent>
      <div className="mx-auto max-w-[1180px]">
        <NewsHeader />
        {/* Universal home-grid cards, filtered to the active language */}
        <CoverCardGrid articles={articles} />
      </div>

      {/* Footer */}
      <CompleteFooter />
    </MainContent>
  );
}
