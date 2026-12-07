import { InlineText } from "@/components/blog/inline-text";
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
      {collectionGuideQuestions(entry).map(({ answer, question }) => (
        <div className="grid gap-1" key={question}>
          <h3 className="font-heading text-h4">{question}</h3>
          <p className="text-body text-pretty text-muted-foreground">
            <InlineText text={answer} />
          </p>
        </div>
      ))}
    </section>
  );
}
