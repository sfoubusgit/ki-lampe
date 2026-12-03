// Legal page: keep it out of the index (it duplicates nothing useful for search), links still followed.
export const metadata = {
  title: "Impressum — KI-Lampe",
  alternates: { canonical: "/imprint" },
  robots: { index: false, follow: true },
};

export default function ImprintLayout({ children }: { children: React.ReactNode }) {
  return children;
}
