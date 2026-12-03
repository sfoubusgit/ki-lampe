// Legal page: keep it out of the index, links still followed.
export const metadata = {
  title: "Nutzungsbedingungen — KI-Lampe",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
