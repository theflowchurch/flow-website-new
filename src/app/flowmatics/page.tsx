import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FlowmaticsForm from "@/components/FlowmaticsForm";

export const metadata: Metadata = {
  title: "Flowmatics | FLOW",
  description:
    "Get your personal FLOW prayer-meeting link, share it with the nations, and see how many people you bring to pray.",
  // Own share image so the Flowmatics link stops inheriting the site-wide seasonal
  // sermon banner (which goes stale each series). Evergreen, landscape, Dag-focused.
  openGraph: {
    title: "Flowmatics | FLOW",
    description:
      "Get your personal FLOW prayer-meeting link, share it with the nations, and see how many people you bring to pray.",
    images: ["/images/flow/prayer-desk-new.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/flow/prayer-desk-new.jpg"],
  },
};

export default function FlowmaticsPage() {
  return (
    <>
      <Navbar />
      <main>
        <FlowmaticsForm />
      </main>
      <Footer />
    </>
  );
}
