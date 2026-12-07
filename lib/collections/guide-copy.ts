export interface CollectionGuideEntry {
  // Shorter block for brand and hub pages: no parts line and fewer questions.
  compact?: boolean;
  intro: string;
  // The scooter or bike as a rider would name it.
  name: string;
  // Parts currently listed for this range, as a phrase that follows "include".
  parts?: string;
}

const FIT = "/guides/find-accessories-for-your-scooter";

// Long-form text under the product grid. Facts come from the listings and our own guides; prices and availability stay on the product pages.
export const COLLECTION_GUIDE_COPY: Readonly<Partial<Record<string, CollectionGuideEntry>>> = {
  "access-125-old-model-accessories": {
    intro:
      "This page is for the older Suzuki Access 125 BS6, not the current model. Riders usually land here to replace a worn mat or a bent guard, so the first job is confirming the version you ride. The fitting kit listed here holds the hardware used to mount our guards.",
    name: "older Suzuki Access 125 BS6",
    parts: "a fitting kit, with other Access parts listed in the grid above when they are available",
  },
  "activa-125-next-gen-2025": {
    intro:
      "The Activa 125 Next Gen 2025 has its own listings because its body panels and mounting points differ from earlier Activa generations. Our [Honda Activa guide](/guides/honda-activa-accessories-guide) covers every version side by side if you are not sure which one you ride.",
    name: "Honda Activa 125 Next Gen 2025",
    parts: "a crash guard, a footrest, a fitting kit, anti-skid matting, a bumper shared with the Activa 6G and an accessories kit",
  },
  "activa-3g-4g-5g": {
    intro:
      "Activa 3G, 4G and 5G share many accessories, which is why they sit in one collection. Some parts name all three generations and others name only one, so read each listing title before ordering. The 6G and the 125 Next Gen 2025 are listed separately.",
    name: "Honda Activa 3G, 4G and 5G",
    parts: "anti-skid matting, a ladies step with side stand and a seat cover",
  },
  "activa-6g": {
    intro:
      "Activa 6G accessories here run from a passenger footrest and crash guard to floor matting and a bumper. Our [Activa 6G guide](/guides/activa-6g-accessories-guide) compares the accessories kit with buying parts one at a time.",
    name: "Honda Activa 6G",
    parts: "a passenger footrest, a crash guard, a bumper, matting in several finishes, a fitting kit and an accessories kit",
  },
  "bajaj-chetak-accessories": {
    compact: true,
    intro:
      "Chetak accessories are split by series because the body differs between them. Choose [the 25 series](/collections/bajaj-chetak-c2501-accessories), [the 35 series](/collections/bajaj-chetak-ev-accessories) or the black-finish pages for the [C2501](/collections/chetak-c2501-black-accessories) and the [other Chetak models](/collections/chetak-black-accessories). The [Chetak guide](/guides/bajaj-chetak-accessories-guide) explains the differences.",
    name: "Bajaj Chetak",
  },
  "bajaj-chetak-c2501-accessories": {
    intro:
      "These listings are for the Chetak C2501, the 25 series. The 25 series has its own accessories kit, and some parts are shared with other Chetak models, so check the listing title for C2501 before you order. The black-finish range for this model is on [its own page](/collections/chetak-c2501-black-accessories).",
    name: "Bajaj Chetak C2501",
    parts: "the 25 series accessories kit and other parts named for the C2501",
  },
  "bajaj-chetak-ev-accessories": {
    intro:
      "This collection covers the Chetak 35 series. It includes protection and comfort parts for daily commuting, from a crash guard and footrest to matting, and a bumper that is also listed for other scooters. For black-finish parts see the [Chetak black page](/collections/chetak-black-accessories).",
    name: "Bajaj Chetak 35 series",
    parts: "a crash guard, a footrest, matting, a bumper and the 35 series accessories kit",
  },
  "best-sellers": {
    compact: true,
    intro:
      "Best sellers collects popular accessories from this store. It is a shortcut, not a fitment guide: each part is made for specific scooters, so open the listing and confirm your model before ordering. To start from your scooter instead, use [Shop by model](/collections).",
    name: "best selling accessory",
  },
  "burgman-bull-accessories": {
    intro:
      "Burgman Bull accessories are listed for the 2026 Burgman Bull. Suzuki sells the Burgman Street and the Burgman Bull as different scooters, so the parts are not interchangeable. If you ride the Street, use the [Burgman Street page](/collections/burgman-street-accessories).",
    name: "Suzuki Burgman Bull",
  },
  "burgman-street-accessories": {
    intro:
      "Burgman Street accessories are listed for the 2026 Burgman Street. Check the listing photos for where a guard attaches. The Burgman Bull has a [page of its own](/collections/burgman-bull-accessories).",
    name: "Suzuki Burgman Street",
  },
  "chetak-black-accessories": {
    intro:
      "Black-finish accessories for the Chetak 2901, 2902, 2903, 3501 and 3001. If you want parts that match a black scooter, start here. Parts for the 25 series are on the [C2501 black page](/collections/chetak-c2501-black-accessories).",
    name: "Bajaj Chetak 2901, 2902, 2903, 3501 and 3001 in black",
  },
  "chetak-c2501-black-accessories": {
    intro:
      "Black-finish accessories for the Chetak C2501. Finish and model both matter here, so check that the listing names the C2501 and says black. The standard-finish C2501 range is on the [C2501 page](/collections/bajaj-chetak-c2501-accessories).",
    name: "Bajaj Chetak C2501 in black",
  },
  honda: {
    compact: true,
    intro:
      "Pick your Honda scooter or bike from the models listed above. Activa generations have separate pages, and the Shine and Unicorn have leg guard pages. The [Honda Activa guide](/guides/honda-activa-accessories-guide) compares the Activa versions.",
    name: "Honda",
  },
  "honda-shine-leg-guard": {
    intro:
      "Leg guards for the Honda Shine 100. Make sure you are buying for the Shine 100, not the Shine SP, which has its own [page](/collections/leg-guard-honda-shine-sp). Compare the bracket positions in the listing photos with your bike.",
    name: "Honda Shine 100",
  },
  "honda-unicorn-leg-guard": {
    intro:
      "This collection is for Honda Unicorn leg guards. Match your model year to the listing and compare the mounting points with your bike. A mechanic can confirm the mounting area if the brackets look different.",
    name: "Honda Unicorn",
  },
  "leg-guard-honda-shine-sp": {
    intro:
      "Leg guards for the Honda Shine SP. The SP and the Shine 100 are different bikes, so choose the listing that names the SP. The Shine 100 range is on the [Shine 100 page](/collections/honda-shine-leg-guard).",
    name: "Honda Shine SP",
  },
  "suzuki-access-accessories": {
    intro:
      "Accessories for the current Suzuki Access 125. For the older BS6 version, use the [older model page](/collections/access-125-old-model-accessories). Check the model year on the listing before choosing a mat or guard.",
    name: "Suzuki Access 125",
  },
  "suzuki-accessories": {
    compact: true,
    intro:
      "Choose your Suzuki scooter from the models above: the [Access 125](/collections/suzuki-access-accessories), the [older Access 125 BS6](/collections/access-125-old-model-accessories), the [Burgman Street](/collections/burgman-street-accessories) or the [Burgman Bull](/collections/burgman-bull-accessories). The [Suzuki Avenis guide](/guides/suzuki-avenis-accessories-guide) covers the Avenis.",
    name: "Suzuki",
  },
  "tvs-accessories": {
    compact: true,
    intro:
      "Choose your TVS scooter from the models above: the [Jupiter 113 Next Gen](/collections/tvs-jupiter-113-next-gen-accessories), the [Jupiter 125](/collections/tvs-jupiter-125-accessories) or the [iQube](/collections/tvs-iqube-accessories). The [TVS Jupiter guide](/guides/tvs-jupiter-accessories-guide) compares the two Jupiter versions.",
    name: "TVS",
  },
  "tvs-iqube-accessories": {
    intro:
      "TVS iQube accessories. The iQube is an electric scooter and its body panels differ from the Jupiter's, so do not assume a Jupiter part fits. Confirm your iQube version on the listing. The Chetak bumper listing also names the iQube, so check that listing for details.",
    name: "TVS iQube",
  },
  "tvs-jupiter-113-next-gen-accessories": {
    intro:
      "The Jupiter 113 Next Gen has a full range here, from a footrest and crash guard to matting and an accessories kit. The Jupiter 125 is a separate range, so check the listing title before ordering. The [TVS Jupiter guide](/guides/tvs-jupiter-accessories-guide) compares them.",
    name: "TVS Jupiter 113 Next Gen",
    parts: "a footrest, a crash guard, a bumper, anti-skid and premium matting, a fitting kit and an accessories kit",
  },
  "tvs-jupiter-125-accessories": {
    intro:
      "Jupiter 125 accessories cover protection and floor comfort: a crash guard, a footrest and several kinds of matting. One bumper listing is named for the Jupiter 113, so read the title and fitment notes before assuming it suits the 125.",
    name: "TVS Jupiter 125",
    parts: "a crash guard, a footrest, anti-skid and 7D matting and an accessories kit",
  },
  "yamaha-accessories": {
    compact: true,
    intro:
      "Choose your Yamaha scooter from the models above: the [Fascino BS6](/collections/yamaha-fascino-bs6-accessories) or the [New Fascino 2026](/collections/yamaha-new-fascino-2026-accessories).",
    name: "Yamaha",
  },
  "yamaha-fascino-bs6-accessories": {
    intro:
      "The Fascino BS6 range includes a ladies step and a seat cover alongside the usual guards and matting. The newer Fascino has its own [2026 page](/collections/yamaha-new-fascino-2026-accessories), so check which one you ride.",
    name: "Yamaha Fascino BS6",
    parts: "a bumper, a crash guard, a footrest, a ladies step, anti-skid and premium matting, a seat cover and a fitting kit",
  },
  "yamaha-new-fascino-2026-accessories": {
    intro:
      "Accessories for the New Fascino 2026, including a full accessories kit. If you ride the BS6 Fascino, use the [Fascino BS6 page](/collections/yamaha-fascino-bs6-accessories) instead.",
    name: "Yamaha New Fascino 2026",
    parts: "a bumper, a crash guard, a footrest, a ladies step, matting, a seat cover, a fitting kit and an accessories kit",
  },
  all: {
    compact: true,
    intro:
      "Every accessory in the store in one list: footrests, bumpers, crash guards, floor matting and seat covers for scooters and bikes. If you know your model, [shop by model](/collections) for a shorter list. If not, the [fitment guide](/guides/find-accessories-for-your-scooter) shows how to find it.",
    name: "scooter",
  },
};

export interface CollectionGuideQuestion {
  answer: string;
  question: string;
}

export function collectionGuideQuestions({
  compact,
  name,
}: CollectionGuideEntry): CollectionGuideQuestion[] {
  const questions: CollectionGuideQuestion[] = [
    {
      answer: `Match the full model name and year on your registration certificate to the listing title, then compare the mounting area in the product photos with your scooter. If anything is unclear, send us your model year and a photo of the area where the part will fit. Our [fitment guide](${FIT}) shows how.`,
      question: `How do I check a part fits my ${name}?`,
    },
    {
      answer:
        "Aditya Auto Accessories makes footrests, bumpers, crash guards, matting and seat covers in its own factory and has done so since 2006.",
      question: "Who makes these accessories?",
    },
  ];
  if (compact) return questions;
  questions.splice(1, 0, {
    answer:
      "Open the kit listing and compare what it includes with the parts you need. If you need several pieces, the kit is the first thing to compare. If you only need one, buy that part on its own. Prices change, so check the current price on each listing.",
    question: "Should I buy the kit or individual parts?",
  });
  questions.push(
    {
      answer:
        "Our [home installation guide](/guides/how-to-install-a-scooter-guard-at-home) walks through fitting a guard step by step. If you are not comfortable doing it yourself, ask a mechanic.",
      question: "Can I fit a guard at home?",
    },
    {
      answer:
        "Check the [full catalogue](/collections/all) first, then contact us with your model and year. We can tell you whether we make a part for it.",
      question: `What if my ${name} part is not listed?`,
    },
  );
  return questions;
}
