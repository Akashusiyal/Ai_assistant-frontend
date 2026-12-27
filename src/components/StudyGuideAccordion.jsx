import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const ITEMS = [
  {
    id: "item-1",
    tag: "Retrieval",
    q: "How does Study Chat answer questions without hallucinating?",
    a: "Your backend uses Scikit-learn's TfidfVectorizer (1–2 n-grams) and cosine similarity to rank actual sentences from your uploaded PDF. You only receive grounded passages directly from your notes, complete with match relevance percentages.",
  },
  {
    id: "item-2",
    tag: "Summaries",
    q: "How are Notes Summary sentences selected?",
    a: "Every sentence is scored by the sum of its TF-IDF word weights. StudySphere selects the top N highest-information sentences and restores their original document order so your revision brief reads coherently.",
  },
  {
    id: "item-3",
    tag: "Retention",
    q: "Why pair 3D Flashcards with Practice Quizzes?",
    a: "Flipping a prompt before seeing the answer engages active recall, strengthening memory pathways. Taking short MCQ quizzes afterward exposes weak topics early and saves measurable accuracy trends straight into SQLite.",
  },
];

export default function StudyGuideAccordion() {
  return (
    <Card className="mt-8 p-6 sm:p-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-2xl font-semibold text-foreground">
          How StudySphere thinks
        </h3>
        <Badge variant="verdigris">Under the hood</Badge>
      </div>
      <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
        {ITEMS.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger className="gap-3">
              <span className="flex flex-wrap items-center gap-2.5">
                <Badge variant="saffron">{item.tag}</Badge>
                <span>{item.q}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  );
}
