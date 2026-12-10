import type { Metadata } from "next";
import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";
import NewHomePage from "@/app/components/home-neu/NewHomePage";

/** Vorschau der neuen Startseite. Nicht indexieren, bis sie die echte Startseite ersetzt. */
export const metadata: Metadata = {
  title: "Neue Startseite (Entwurf) | Treatflow",
  robots: { index: false, follow: false },
};

export default function StartseiteNeu() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <NewHomePage />
      <Footer />
    </div>
  );
}
