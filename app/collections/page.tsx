import type { Metadata } from "next";
import Image from "next/image";

import { displayTitle } from "@/components/collections/collection-card";
import { ModelCard } from "@/components/collections/model-card";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { Page } from "@/components/ui/page";
import { SectionHeading } from "@/components/ui/section-heading";
import { brandLogoSrc } from "@/lib/brand-logos";
import { brandDisplayName, HIDDEN_MODEL_HANDLES, modelDisplayName } from "@/lib/collections";
import { getCollectionsListing, getFitmentBrands } from "@/lib/collections/server";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Collections";
  const description = "Browse scooter accessories by brand and model: crash guards, footrests, floor mats and seat covers made to fit.";
  return {
    title,
    description,
    alternates: buildAlternates({
      pathname: "/collections",
    }),
    openGraph: buildOpenGraph({
      title,
      description,
      url: "/collections",
      type: "website",
    }),
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-default.png"],
    },
  };
}

const GRID = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4";

export default async function CollectionsPage() {
  const [listing, brands] = await Promise.all([getCollectionsListing({}), getFitmentBrands()]);
  const bestSellers = listing.find(({ handle }) => handle === "best-sellers");
  // Honda leads, the other brands follow in their usual order.
  const ordered = [...brands].sort(
    (a, b) => Number(b.handle === "honda") - Number(a.handle === "honda"),
  );
  return (
    <Page className="gap-0 bg-white pt-0 md:pt-0">
      <Container className="grid gap-14 py-12 sm:py-16 lg:py-24">
        <div className="grid justify-items-center gap-3 text-center">
          <SectionHeading as="h1" align="center" title="Collections" />
          <p className="text-body text-muted-foreground">Every brand and fitment in one place</p>
        </div>

        {bestSellers && (
          <section className="grid gap-5">
            <SectionHeading align="center" title="Best sellers" />
            <ul className={GRID}>
              <li>
                <ModelCard
                  image={bestSellers.thumbnail}
                  title={displayTitle(bestSellers.title)}
                  url={`/collections/${bestSellers.handle}`}
                />
              </li>
            </ul>
          </section>
        )}

        {ordered.map((brand) => {
          const logo = brandLogoSrc(brand.handle);
          const models = brand.models.filter(({ handle }) => !HIDDEN_MODEL_HANDLES.has(handle));
          if (models.length === 0) return null;
          const name = brandDisplayName(brand.title);
          return (
            <section className="grid gap-5" key={brand.handle}>
              <div className="grid justify-items-center gap-3 text-center">
                {logo && (
                  <Image
                    alt=""
                    className="h-12 w-28 object-contain"
                    height={48}
                    src={logo}
                    width={112}
                  />
                )}
                <h2 className="font-heading text-h2">{name}</h2>
                <Link
                  className="inline-flex h-11 items-center rounded-full bg-white px-5 text-small font-semibold shadow-card transition-shadow hover:shadow-card-hover"
                  href={`/collections/${brand.handle}`}
                >
                  View all
                </Link>
              </div>
              <ul className={GRID}>
                {models.map((model) => (
                  <li key={model.handle}>
                    <ModelCard
                      image={model.image}
                      title={modelDisplayName(model.title, model.handle)}
                      url={`/collections/${model.handle}`}
                    />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <section className="mx-auto grid max-w-3xl gap-4">
          <h2 className="font-heading text-h3">How to find the right accessory for your scooter</h2>
          <p className="text-body text-pretty text-muted-foreground">
            We make footrests, bumpers, crash guards, floor matting and seat covers in our own
            factory, and have done so since 2006. Parts are listed by brand and model because a
            guard or mat made for one scooter usually does not fit another. Choose your brand
            above, then your model, to see the parts made for it.
          </p>
          <p className="text-body text-pretty text-muted-foreground">
            Use the full model name and year on your registration certificate. Honda Activa, TVS
            Jupiter, Suzuki Access and Burgman, Bajaj Chetak and Yamaha Fascino each have several
            versions, and each version has its own page. If you cannot tell which one you ride, read
            our <Link className="underline underline-offset-4" href="/guides/find-accessories-for-your-scooter">fitment guide</Link> or{" "}
            <Link className="underline underline-offset-4" href="/contact">contact us</Link> with a photo of the area where the part will fit.
          </p>
        </section>
      </Container>
    </Page>
  );
}
