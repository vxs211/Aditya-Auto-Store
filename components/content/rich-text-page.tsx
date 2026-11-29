import { Container } from "@/components/ui/container";
import { Page } from "@/components/ui/page";
import { PageHero } from "@/components/ui/page-cards";
import { Prose } from "@/components/ui/prose";
import { Skeleton } from "@/components/ui/skeleton";

interface RichTextPageProps {
  body: string;
  title: string;
}

export function RichTextPage({ body, title }: RichTextPageProps) {
  return (
    <Page className="pt-0 md:pt-0">
      <PageHero title={title} />
      <section className="bg-white pb-12 sm:pb-16 lg:pb-24">
        <Container className="max-w-3xl">
          <div className="rounded-2xl bg-white p-6 shadow-card sm:p-10">
            <Prose className="max-w-none prose-h2:text-2xl prose-p:leading-relaxed prose-p:text-foreground/80 prose-a:text-foreground prose-a:underline-offset-4 prose-li:text-foreground/80 prose-strong:text-foreground">
              <div
                // oxlint-disable-next-line react/no-danger -- Page and policy bodies pass through sanitizeShopifyHtml when fetched.
                dangerouslySetInnerHTML={{ __html: body }}
              />
            </Prose>
          </div>
        </Container>
      </section>
    </Page>
  );
}

export function RichTextPageSkeleton() {
  return (
    <Page aria-busy="true" className="pt-0 md:pt-0">
      <section className="bg-white pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-24 lg:pb-12">
        <Container className="grid justify-items-center gap-3">
          <Skeleton className="h-10 w-3/5 max-w-md" />
        </Container>
      </section>
      <section className="bg-white pb-12 sm:pb-16 lg:pb-24">
        <Container className="max-w-3xl">
          <div className="grid gap-5 rounded-2xl bg-white p-6 shadow-card sm:p-10">
            <Skeleton className="h-7 w-2/5" />
            <div className="grid gap-2.5">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
            <Skeleton className="h-7 w-1/3" />
            <div className="grid gap-2.5">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        </Container>
      </section>
    </Page>
  );
}
