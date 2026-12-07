import Image from "next/image";
import type { ReactNode } from "react";

import { CollectionGuide } from "@/components/collections/collection-guide";
import { CollectionBrowseFrame } from "@/components/collections/collection-browse-provider";
import { ModelCard } from "@/components/collections/model-card";
import { BreadcrumbSchema } from "@/components/schema/breadcrumb-schema";
import { CollectionSchema } from "@/components/schema/collection-schema";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { Page } from "@/components/ui/page";
import { HelpBand, PRIMARY_PILL, WhatsAppIcon } from "@/components/ui/page-cards";
import { SectionHeading } from "@/components/ui/section-heading";
import { brandLogoSrc } from "@/lib/brand-logos";
import {
  brandDisplayName,
  COLLECTION_BUYING_COPY,
  HIDDEN_MODEL_HANDLES,
  modelDisplayName,
} from "@/lib/collections";
import type { Collection, CollectionFitment } from "@/lib/collections/types";
import { shopConfig } from "@/lib/config";

interface FitmentLayoutProps {
  children?: ReactNode;
  collection: Collection;
  fitment: CollectionFitment;
  productCount?: number;
}

// Brand pages list their models; model pages show the product grid passed as children, with no filters or sorting.
export function FitmentLayout({ children, collection, fitment, productCount }: FitmentLayoutProps) {
  const { handle, title, updatedAt } = collection;
  const { body, brand, models } = fitment;
  const visibleModels = models.filter(
    (model) => !HIDDEN_MODEL_HANDLES.has(model.handle) && model.productCount > 0,
  );
  // The banner metafield is rarely set; the collection image is a real picture of this scooter.
  const banner = fitment.banner ?? collection.image ?? null;
  const crumbs = [
    { name: "Home", path: "/" },
    ...(brand ? [{ name: brand.title, path: `/collections/${brand.handle}` }] : []),
    { name: brand ? modelDisplayName(title, handle) : title, path: `/collections/${handle}` },
  ];
  const isModelPage = models.length === 0;
  const heading = isModelPage ? modelDisplayName(title, handle) : brandDisplayName(title);
  const logo = isModelPage ? undefined : brandLogoSrc(handle);

  return (
    <Page className="gap-0 bg-white pt-0 md:pt-0">
      <BreadcrumbSchema items={crumbs} />
      <CollectionSchema
        collection={{ description: collection.description, handle, title, updatedAt }}
      />
      <section className="bg-white pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-24 lg:pb-12">
        <Container className="grid justify-items-center gap-3 text-center">
          {logo ? (
            <Image alt="" className="h-12 w-28 object-contain" height={48} src={logo} width={112} />
          ) : null}
          <p className="text-label font-medium tracking-[0.2em] text-muted-foreground uppercase">
            {isModelPage && brand ? brandDisplayName(brand.title) : "Shop by model"}
          </p>
          <SectionHeading as="h1" align="center" title={heading} />
          <p className="max-w-xl text-body text-pretty text-muted-foreground">
            {COLLECTION_BUYING_COPY[handle] ??
              (isModelPage
                ? `Accessories made to fit ${heading}.`
                : `Pick your ${heading} scooter to see the parts made for it.`)}
          </p>
          {isModelPage && typeof productCount === "number" && (
            <p className="rounded-full bg-white px-4 py-1.5 text-small text-muted-foreground shadow-card tabular-nums">
              {productCount} {productCount === 1 ? "product" : "products"}
            </p>
          )}
        </Container>
      </section>
      <section className="bg-white pb-12 sm:pb-16 lg:pb-24">
        <Container className="grid gap-10 sm:gap-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
              {crumbs.map(({ name, path }, index) => (
                <li className="flex items-center gap-2" key={path}>
                  {index > 0 && <span aria-hidden>/</span>}
                  {index === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-foreground">
                      {name}
                    </span>
                  ) : (
                    <Link className="hover:text-foreground" href={path}>
                      {name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {!isModelPage && banner && (
            <div className="relative mx-auto aspect-video w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-card">
              <Image
                alt={banner.altText}
                className="object-contain p-2"
                fill
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                src={banner.url}
              />
            </div>
          )}
          {models.length > 0 ? (
            <ModelTiles models={visibleModels} />
          ) : (
            <CollectionBrowseFrame handle={handle} path={`/collections/${handle}`}>
              {children}
            </CollectionBrowseFrame>
          )}
          {body && <ContentCard body={body} title={heading} />}
          <CollectionGuide handle={handle} />
          {isModelPage && (
            <p className="mx-auto max-w-3xl text-center text-body text-muted-foreground">
              Check the product details against your scooter&apos;s model, generation and year. If
              the year or version is unclear, contact us before ordering. Read our{" "}
              <Link
                className="underline underline-offset-4"
                href="/guides/find-accessories-for-your-scooter"
              >
                scooter fitment guide
              </Link>
              .
            </p>
          )}
          <ContactBand />
        </Container>
      </section>
    </Page>
  );
}

function ModelTiles({ models }: { models: CollectionFitment["models"] }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" data-reveal>
      {models.map(({ handle, image, title }) => (
        <li className="min-w-0" key={handle}>
          <ModelCard
            image={image}
            title={modelDisplayName(title, handle)}
            url={`/collections/${handle}`}
          />
        </li>
      ))}
    </ul>
  );
}

// Rich text metafields arrive as JSON; only paragraphs and headings are rendered, as plain text.
function richTextParagraphs(value: string): string[] {
  type Node = { children?: Node[]; type?: string; value?: string };
  const text = (node: Node): string => node.value ?? (node.children ?? []).map(text).join("");
  try {
    const root = JSON.parse(value) as Node;
    return (root.children ?? []).map(text).filter(Boolean);
  } catch {
    return [];
  }
}

function ContentCard({ body, title }: { body: string; title: string }) {
  const paragraphs = richTextParagraphs(body);
  if (paragraphs.length === 0) return null;
  return (
    <section
      className="mx-auto grid w-full max-w-3xl gap-4 rounded-2xl bg-white p-6 shadow-card sm:p-10"
      data-reveal
    >
      <h2 className="font-heading text-h3">About {title}</h2>
      <div className="grid gap-3 text-body text-pretty text-muted-foreground">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

function ContactBand() {
  const { phone, whatsapp } = shopConfig.contact;
  if (!phone && !whatsapp) return null;
  return (
    <HelpBand
      body="Message us the model and year and we'll help you choose."
      title="Can't find your scooter?"
    >
      {whatsapp && (
        <Button
          className={PRIMARY_PILL}
          render={
            <a href={`https://wa.me/${whatsapp}`} rel="noopener noreferrer" target="_blank" />
          }
          size="lg"
        >
          <WhatsAppIcon className="size-5" />
          Chat on WhatsApp
        </Button>
      )}
    </HelpBand>
  );
}
