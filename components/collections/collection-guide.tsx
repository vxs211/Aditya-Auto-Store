import { InlineText } from "@/components/blog/inline-text";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { COLLECTION_GUIDE_COPY, collectionGuideQuestions } from "@/lib/collections/guide-copy";

// Plain text under a collection's products: what the range covers, how to check fitment, and common questions. Renders nothing for a handle without copy.
export function CollectionGuide({ handle }: { handle: string }) {
  const entry = COLLECTION_GUIDE_COPY[handle];
  if (!entry) return null;
  return (
    <section aria-labelledby="collection-guide-heading" className="mx-auto grid max-w-3xl gap-4">
      <h2 className="font-heading text-h3" id="collection-guide-heading">
        {entry.compact ? `Choosing ${entry.name} accessories` : `Accessories for the ${entry.name}`}
      </h2>
      <p className="text-body text-pretty text-muted-foreground">
        <InlineText text={entry.intro} />
      </p>
      {entry.parts ? (
        <p className="text-body text-pretty text-muted-foreground">
          Parts for the {entry.name} include {entry.parts}. Open a listing for its current price,
          options and what is included.
        </p>
      ) : null}
      <Accordion className="grid gap-3">
        {collectionGuideQuestions(entry).map(({ answer, question }) => (
          <AccordionItem
            className="rounded-2xl border-b-0 bg-white px-5 shadow-card transition-shadow hover:shadow-card-hover sm:px-6"
            key={question}
            value={question}
          >
            <AccordionTrigger className="font-sans text-lg font-semibold hover:no-underline">
              {question}
            </AccordionTrigger>
            <AccordionContent className="max-w-prose text-base/relaxed text-pretty text-muted-foreground">
              <InlineText text={answer} />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
