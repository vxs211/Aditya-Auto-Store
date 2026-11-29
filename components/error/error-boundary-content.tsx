"use client";

import { Button } from "@/components/ui/button";
import { AlertCircleIcon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { PRIMARY_PILL, WHITE_PILL } from "@/components/ui/page-cards";

export function ErrorBoundaryContent({ retry }: { retry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-10 text-center lg:py-10">
      <div className="mb-6 flex justify-center">
        <div className="rounded-full bg-[#fff1e8] p-5">
          <AlertCircleIcon className="h-12 w-12 text-foreground" />
        </div>
      </div>
      <h1 className="mb-2 text-2xl lg:text-3xl">Something went wrong</h1>
      <p className="mb-8 max-w-md text-muted-foreground">
        An unexpected error occurred. Please try again.
      </p>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <Button className={PRIMARY_PILL} onClick={() => retry()}>Try again</Button>
        <Button className={WHITE_PILL} variant="secondary" render={<Link href="/" />}>
          Go back to the home page
        </Button>
      </div>
    </div>
  );
}
