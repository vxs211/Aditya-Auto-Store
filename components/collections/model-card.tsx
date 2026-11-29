import Image from "next/image";

import { ArrowRIcon } from "@/components/ui/icon";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Link } from "@/components/ui/link";

// White shadow card with a square picture and the title beside an orange arrow, the same card the Shop menu uses.
export function ModelCard({
  image,
  title,
  url,
}: {
  image: { altText?: string | null; url: string } | null;
  title: string;
  url: string;
}) {
  return (
    <Link
      className="group/card grid h-full min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-3 rounded-2xl bg-white p-3 shadow-card transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-card-hover motion-reduce:transform-none motion-reduce:transition-none"
      href={url}
    >
      <span className="relative block aspect-square overflow-hidden rounded-2xl bg-white">
        {image ? (
          <Image
            alt={image.altText || title}
            className="object-contain p-1 transition-transform duration-700 group-hover/card:scale-105 motion-reduce:transform-none"
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            src={image.url}
          />
        ) : (
          <span className="grid size-full place-items-center">
            <ImagePlaceholder className="size-1/2" />
          </span>
        )}
      </span>
      <span className="flex items-center justify-between gap-2 px-1 pb-0.5 text-small leading-tight font-semibold text-foreground">
        <span className="line-clamp-2 min-h-[2lh] min-w-0 wrap-anywhere" title={title}>
          {title}
        </span>
        <span
          aria-hidden="true"
          className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-white transition-transform group-hover/card:translate-x-0.5 motion-reduce:transform-none"
        >
          <ArrowRIcon className="size-3.5" />
        </span>
      </span>
    </Link>
  );
}
