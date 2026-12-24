import signsData from "@/data/signs-reference.json";
import SignsContent from "@/components/guide/SignsContent";
import JsonLd from "@/components/seo/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, OG_DEFAULTS } from "@/lib/seo";

export const metadata = {
  title: "Dutch Road Signs Explained for Cyclists",
  description:
    "How to read Dutch road signs: blue mandatory circles, red prohibitions, priority diamonds, shark teeth, uitgezonderd sub-signs and cyclist traffic lights.",
  alternates: { canonical: "/guide/signs" },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Dutch Road Signs Explained for Cyclists",
    description:
      "How to read Dutch road signs: blue mandatory circles, red prohibitions, priority diamonds, shark teeth, uitgezonderd sub-signs and cyclist traffic lights.",
    url: "/guide/signs",
    type: "article",
  },
};

export default function SignsPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            headline: "Dutch Road Signs Explained for Cyclists",
            description:
              "How to read Dutch road signs: blue mandatory circles, red prohibitions, priority diamonds, shark teeth, uitgezonderd sub-signs and cyclist traffic lights.",
            path: "/guide/signs",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Guide", path: "/guide" },
            { name: "Road signs", path: "/guide/signs" },
          ]),
        ]}
      />
      <SignsContent
        designSystem={signsData.design_system}
        signCategories={signsData.sign_categories}
      />
    </>
  );
}
