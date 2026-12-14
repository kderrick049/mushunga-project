import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage } from "@/components/article-page";
import { createPageHead } from "@/lib/page-head";

const cover = "https://static.wixstatic.com/media/62770a_7e186f766b0e4a389001b55a927fd90a~mv2.jpg/v1/fill/w_1400,h_800,fp_0.50_0.50,q_90,enc_avif,quality_auto/62770a_7e186f766b0e4a389001b55a927fd90a~mv2.jpg";
const gallery = [
  { src: "https://static.wixstatic.com/media/62770a_c270eefdab194fd8987bf35ab91892e9~mv2.jpg/v1/fill/w_700,h_890,al_c,q_90,enc_avif,quality_auto/62770a_c270eefdab194fd8987bf35ab91892e9~mv2.jpg", alt: "Teacher Robert at Victorious Community School." },
  { src: "https://static.wixstatic.com/media/62770a_6d2e712512174a05a6850225e3f12bd2~mv2.jpg/v1/fill/w_740,h_493,al_c,q_90,enc_avif,quality_auto/62770a_6d2e712512174a05a6850225e3f12bd2~mv2.jpg", alt: "Children taking part in the school’s games and sports program." },
];

export const Route = createFileRoute("/news/june-update")({
  head: () => createPageHead("June Update: Meet Teacher Robert | Mushunga Community Project", "Meet Teacher Robert and discover how education, sports, and child sponsorship are creating opportunity at Victorious Community School.", cover),
  component: JuneArticle,
});

function JuneArticle() {
  return <ArticlePage title="A New Teacher, New Opportunity, and Hope for Every Child" summary="Meet Teacher Robert, whose passion for education is already making a positive impact in the classroom and on the sports field." cover={cover} sections={[
    { title: "Meet Teacher Robert", paragraphs: ["We are pleased to welcome Teacher Robert to the Victorious Community School family. What inspired him most was seeing a school where children, especially orphans and those from disadvantaged families, are given the opportunity to learn regardless of their circumstances.", "Since joining, Robert has been impressed by the discipline, respect, and eagerness to learn shown by the pupils. The warm support of fellow teachers has made his transition into the school community smooth and encouraging."] },
    { title: "Confidence in the classroom and on the field", paragraphs: ["Beyond teaching, Robert leads the school’s games and sports program. He spends Fridays helping pupils develop their sporting abilities along with teamwork, confidence, and discipline.", "One of his proudest moments has been witnessing significant academic improvement. After lower-than-expected results at the beginning of the term, the class worked hard and achieved much stronger performance in the mid-term assessments."] },
    { title: "Every child deserves someone to believe in them", paragraphs: ["For many children, Victorious Community School provides more than an education. It offers stability, encouragement, nutritious meals, and hope. Yet several children in the program remain without a sponsor.", "Child sponsorship helps provide school fees, uniforms, learning materials, healthcare, meals, and the support each child needs to remain in school and succeed. More importantly, it reminds every child that someone believes in them."] },
    { title: "Thank you for standing with Mushunga", paragraphs: ["Everything happening at Victorious Community School—from welcoming dedicated teachers like Robert to educating and caring for vulnerable children—is made possible through kindness and generosity.", "Together, we are building confidence, opportunity, and hope, one child at a time."] },
  ]} gallery={gallery} />;
}
