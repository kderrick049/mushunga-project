import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage } from "@/components/article-page";
import { createPageHead } from "@/lib/page-head";

const cover = "https://static.wixstatic.com/media/62770a_1067a501caff4dfa978f3d9d636ac498~mv2.jpeg/v1/fill/w_1400,h_800,fp_0.50_0.50,q_90,enc_avif,quality_auto/62770a_1067a501caff4dfa978f3d9d636ac498~mv2.jpeg";
const gallery = [
  { src: "https://static.wixstatic.com/media/62770a_4b38b86bde6842af8d2cc8c374560388~mv2.png/v1/fill/w_740,h_1047,al_c,q_90,enc_avif,quality_auto/62770a_4b38b86bde6842af8d2cc8c374560388~mv2.png", alt: "Welcome back for term three at Victorious Community School." },
  { src: "https://static.wixstatic.com/media/62770a_afcaf6402fd1439c8ccd7522c4fdfbc9~mv2.png/v1/fill/w_740,h_1047,al_c,q_90,enc_avif,quality_auto/62770a_afcaf6402fd1439c8ccd7522c4fdfbc9~mv2.png", alt: "A purposeful journey from Mushunga to Jersey." },
  { src: "https://static.wixstatic.com/media/62770a_72509682aad34fdfb1d2b71415756f29~mv2.png/v1/fill/w_740,h_458,al_c,q_85,enc_avif,quality_auto/62770a_72509682aad34fdfb1d2b71415756f29~mv2.png", alt: "Four newly sponsored children and four new opportunities." },
  { src: "https://static.wixstatic.com/media/62770a_d15f833b92904f0c88ebb94761a663f5~mv2.png/v1/fill/w_740,h_1047,al_c,q_90,enc_avif,quality_auto/62770a_d15f833b92904f0c88ebb94761a663f5~mv2.png", alt: "Two Senior Four candidates celebrate an important student milestone." },
];

export const Route = createFileRoute("/news/september-update")({
  head: () => createPageHead("September Update: New Opportunities & Milestones | Mushunga", "A new school term, four newly sponsored children, a journey to Jersey, and two important Senior Four milestones at Mushunga.", cover),
  component: SeptemberArticle,
});

function SeptemberArticle() {
  return <ArticlePage title="A New Term, New Opportunities & Important Milestones" summary="A new school term, a purposeful journey to Jersey, four newly sponsored children, and two Senior Four candidates reaching an important milestone." cover={cover} sections={[{ title: "Opportunity grows when a community comes together", paragraphs: ["This update celebrates the many ways partnership creates opportunity: a new term at Victorious Community School, new sponsors standing beside four children, and two students reaching an important Senior Four milestone.", "Explore the original update below for the people, moments, and progress that made this season so meaningful."] }]} gallery={gallery} />;
}
