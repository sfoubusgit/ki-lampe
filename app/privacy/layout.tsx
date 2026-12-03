// Legal page: keep it out of the index, links still followed.
export const metadata = {
  title: "Datenschutz — KI-Lampe",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
