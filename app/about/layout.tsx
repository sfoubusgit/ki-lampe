// page.tsx is a client component, so its metadata lives here.
export const metadata = {
  title: "Über KI-Lampe — wo KI auf Games, Design & Kunst trifft",
  description: "Wer hinter KI-Lampe steckt und worum es geht: Deep-Dives und Tutorials zu KI, Games, Game Design und Kunst, selbst getestet.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
