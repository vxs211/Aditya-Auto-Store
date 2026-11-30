import { Fragment } from "react";

import { ChevronRightIcon } from "@/components/ui/icon";

// Tag -> build steps. Fitting kits get the steel line only; trading goods get nothing.
const PROCESS: Record<string, string[]> = {
  footrest: ["CNC Bend", "Weld", "Buffing"],
  bumper: ["CNC Bend", "Weld", "EP"],
  "crash guard": ["CNC Bend", "Weld", "EP"],
};

export function ProductMadeWith({ tags = [] }: { tags?: string[] }) {
  const lower = tags.map((tag) => tag.toLowerCase());
  if (!lower.includes("manufactured")) return null;
  const steps = lower.map((tag) => PROCESS[tag]).find(Boolean);

  return (
    <dl
      className="mt-4 grid gap-3 border-y border-border py-4 text-sm"
      data-slot="product-made-with"
    >
      {steps ? (
        <div className="grid gap-2">
          <dt className="font-label text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase">
            Process
          </dt>
          <dd>
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
              {steps.map((step, index) => (
                <Fragment key={step}>
                  {index > 0 ? (
                    <ChevronRightIcon aria-hidden className="size-3.5 text-muted-foreground/60" />
                  ) : null}
                  <li className="rounded-full bg-primary-tint px-3 py-1 text-xs font-medium text-foreground">
                    {step}
                  </li>
                </Fragment>
              ))}
            </ol>
          </dd>
        </div>
      ) : null}
      <div className="grid gap-1">
        <dt className="font-label text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase">
          Steel
        </dt>
        <dd className="font-medium text-foreground">
          Jindal 202 SD Quality
          <span className="block text-xs font-normal text-muted-foreground">Stainless steel</span>
        </dd>
      </div>
    </dl>
  );
}
