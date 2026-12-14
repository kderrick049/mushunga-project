import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage } from "@/components/article-page";
import { createPageHead } from "@/lib/page-head";

const cover = "https://static.wixstatic.com/media/62770a_1e80b463259a406dbf71dee2da3d2123~mv2.jpg/v1/fill/w_1400,h_800,fp_0.50_0.50,q_90,enc_avif,quality_auto/62770a_1e80b463259a406dbf71dee2da3d2123~mv2.jpg";
const gallery = [
  { src: "https://static.wixstatic.com/media/62770a_d52d38ce57f041919b113a0c91f954d5~mv2.png/v1/fill/w_740,h_1047,al_c,q_90,enc_avif,quality_auto/62770a_d52d38ce57f041919b113a0c91f954d5~mv2.png", alt: "Four years of Victorious Community School, nine teachers, and three hot meals a day." },
  { src: "https://static.wixstatic.com/media/62770a_bf099b26eb94486eab2c952285563747~mv2.png/v1/fill/w_740,h_1047,al_c,q_90,enc_avif,quality_auto/62770a_bf099b26eb94486eab2c952285563747~mv2.png", alt: "Agnes and Edward completed their Senior Four national examinations." },
  { src: "https://static.wixstatic.com/media/62770a_ba1081febe94433ab5942ccd3ae6522b~mv2.png/v1/fill/w_740,h_1047,al_c,q_90,enc_avif,quality_auto/62770a_ba1081febe94433ab5942ccd3ae6522b~mv2.png", alt: "Merryfield Farm’s bean harvest, five new piglets, growing bulls, and flowering coffee plants." },
  { src: "https://static.wixstatic.com/media/62770a_f839c402e5fa4afba508273ef040988e~mv2.png/v1/fill/w_740,h_1047,al_c,q_90,enc_avif,quality_auto/62770a_f839c402e5fa4afba508273ef040988e~mv2.png", alt: "New grants support teachers’ salaries, solar power, and Starlink internet." },
];

export const Route = createFileRoute("/news/four-years")({
  head: () => createPageHead("Four Years of VCS, a Growing Farm & New Grants | Mushunga", "Celebrate four years of Victorious Community School, Senior Four milestones, Merryfield Farm’s harvest, and new grants for Mushunga.", cover),
  component: FourYearsArticle,
});

function FourYearsArticle() {
  return <ArticlePage title="Four Years of VCS, a Growing Farm & New Grants" summary="End-of-year celebrations, important milestones, a bumper harvest, and new support for the next chapter of Mushunga’s work." cover={cover} sections={[
    { title: "Four years of learning and growth", paragraphs: ["Victorious Community School celebrated four years of learning with its growing community of pupils and teachers. The school year closed with progress to celebrate and birthdays shared together.", "Agnes and Edward completed their Senior Four national examinations—an important personal milestone and a hopeful sign for every child following behind them."] },
    { title: "Growth beyond the classroom", paragraphs: ["At Merryfield Farm, a bumper bean harvest, five new piglets, growing bulls, and flowering coffee plants all point toward a more self-reliant future.", "Plans are also taking shape for another classroom in 2027, while new grants from Fondation Carpe Vitam support teachers’ salaries, solar power, and Starlink internet for the project."] },
  ]} gallery={gallery} />;
}
