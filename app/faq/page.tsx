import type { Metadata } from "next";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { Page } from "@/components/ui/page";
import {
  HelpBand,
  PageHero,
  PRIMARY_PILL,
  WHITE_PILL,
  WhatsAppIcon,
} from "@/components/ui/page-cards";
import { shopConfig } from "@/lib/config";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";
import { jsonLd } from "@/lib/seo/json-ld";

const TITLE = "Frequently asked questions";
const DESCRIPTION =
  "Answers about fitment, stainless steel scooter accessories, bulk orders and support from Aditya Auto Accessories in Ahmedabad.";

export const metadata: Metadata = {
  title: "Scooter Accessories FAQ",
  description: DESCRIPTION,
  alternates: buildAlternates({ pathname: "/faq" }),
  openGraph: buildOpenGraph({
    description: DESCRIPTION,
    title: TITLE,
    type: "website",
    url: "/faq",
  }),
};

// Only answers we can stand behind. Delivery time, shipping cost and returns are left out until the owner sets them.
const FAQS = [
  {
    answer:
      "Check the product details against your scooter's model, generation and year. Browse Shop by model to find the listed parts. If the year or version is unclear, message us before ordering with your scooter details and a photo.",
    question: "Will it fit my scooter?",
  },
  {
    answer:
      "Go to Shop by model, choose the brand, then the model. Models are named with their generation, for example Activa 6G and Activa 125 Next Gen 2025, because parts differ between versions. Check the name matches your scooter.",
    question: "How do I find the parts for my scooter?",
  },
  {
    answer:
      "Our guards use Jindal 202 SD stainless steel. Materials differ across accessories such as mats and seat covers; check the product details or contact us if the material is not listed.",
    question: "What are the parts made of?",
  },
  {
    answer:
      "Stainless steel resists rust, which is why we use it rather than coated metal. Like any metal that lives outdoors, it keeps its finish longest if you rinse off mud and wipe it dry now and then.",
    question: "Will they rust?",
  },
  {
    answer:
      "Fitting can differ by part and scooter version. Check the product details and ask us about your model and year before installation if the mounting method is unclear. Do not force a part that does not line up.",
    question: "Do I need to cut or drill anything to fit them?",
  },
  {
    answer:
      "Yes. You can buy a single piece from the store. Contact us with the models and quantities to ask about bulk pricing.",
    question: "Can I buy just one piece, or in bulk?",
  },
  {
    answer:
      "Parts are packed in non woven and plastic bags. A standard bundle holds 20 sets of three.",
    question: "How are the parts packed?",
  },
  {
    answer:
      "Each part carries our manufacturing mark and the date it was made, so you can check what you received.",
    question: "How can I tell the part is genuine?",
  },
  {
    answer:
      "Call or message us on WhatsApp with your order number and what is wrong, and we will help. Photos of the part make it quicker. Damage must be reported as set out in our return and refund policy.",
    question: "Something arrived damaged or does not fit. What do I do?",
  },
  {
    answer:
      "Use the Track your order page. Send us your order number and we will tell you where it is.",
    question: "Where is my order?",
  },
  {
    answer:
      "We make the parts in our own unit in Ahmedabad, Gujarat, and have done since 2006. You can reach us Monday to Saturday, 10:00am to 6:00pm.",
    question: "Where are you based, and when can I reach you?",
  },
];

// Page names inside answers become links, so shoppers go straight there.
const ANSWER_LINKS: Record<string, string> = {
  "return and refund policy": "/return-policy",
  "Shop by model": "/collections",
  "Track your order": "/track-order",
};
const ANSWER_LINK_PATTERN = new RegExp(`(${Object.keys(ANSWER_LINKS).join("|")})`);

function LinkedAnswer({ text }: { text: string }) {
  return text.split(ANSWER_LINK_PATTERN).map((part, index) =>
    ANSWER_LINKS[part] ? (
      <Link
        className="font-medium text-foreground underline underline-offset-4"
        href={ANSWER_LINKS[part]}
        key={index}
      >
        {part}
      </Link>
    ) : (
      part
    ),
  );
}

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ answer, question }) => ({
    "@type": "Question",
    acceptedAnswer: { "@type": "Answer", text: answer },
    name: question,
  })),
};

export default function FaqPage() {
  const { phone, whatsapp } = shopConfig.contact;
  return (
    <Page className="pt-0 md:pt-0">
      <script type="application/ld+json">{jsonLd(FAQ_SCHEMA)}</script>
      <PageHero eyebrow="FAQ" title="Questions, answered">
        Fitment, material, bulk orders and support. If yours is not here, message us. Most questions
        are about whether a part fits a particular scooter, so have your model name and year ready
        before you ask. We make our accessories in our own factory.
      </PageHero>

      <section className="bg-white pb-12 sm:pb-16 lg:pb-24" data-reveal>
        <Container className="grid gap-8 sm:gap-10">
          <Accordion className="mx-auto grid w-full max-w-3xl gap-3">
            {FAQS.map(({ answer, question }) => (
              <AccordionItem
                className="rounded-2xl border-b-0 bg-white px-5 shadow-card transition-shadow hover:shadow-card-hover sm:px-6"
                key={question}
                value={question}
              >
                <AccordionTrigger className={`font-sans text-lg font-semibold hover:no-underline`}>
                  {question}
                </AccordionTrigger>
                <AccordionContent className="max-w-prose text-base/relaxed text-pretty text-muted-foreground">
                  <LinkedAnswer text={answer} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <HelpBand body="Tell us your scooter and we will say what fits." title="Still not sure?">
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
            {phone && (
              <Button
                className={WHITE_PILL}
                render={<a href={`tel:${phone.replace(/[^\d+]/g, "")}`} />}
                size="lg"
                variant="secondary"
              >
                Call us
              </Button>
            )}
            <Button
              className={WHITE_PILL}
              render={<Link href="/collections" />}
              size="lg"
              variant="secondary"
            >
              Shop by model
            </Button>
          </HelpBand>
        </Container>
      </section>
    </Page>
  );
}
