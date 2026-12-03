import { SITE, type Lang } from "./site";
import { PUMP_GUIDES } from "./guides-pumps";
import { MIXER_GUIDES } from "./guides-mixers";
import { BRAND_GUIDES } from "./guides-brands";

// Buying guides. Every fact is either general technical knowledge of concrete pumps or already stated on the site
// (hours, address, delivery, prices on request) and the facts the owner confirmed in faq.ts (all parts original, VAT invoices,
// returns, payment, no minimum order). No fixed warranty length, delivery time or price is given: those depend on the part.

export type L = Record<Lang, string>;
/** Text may contain links written as [label](/path/). The path is site-relative, without the language prefix. */
export type Table = { head: L[]; rows: L[][] };
export type Block = { p?: L; ul?: L[]; ol?: L[]; table?: Table; note?: L };
export type Section = { h: L; body: Block[] };
export type Cluster = "pumps" | "mixers" | "brands" | "buying";
export type Guide = {
  slug: string;
  date: string; // ISO date first published
  /** ISO date of the last substantive edit; shown and sent as dateModified. Omit until the article is revised. */
  updated?: string;
  cluster: Cluster;
  title: L;
  desc: L; // meta description
  /** The short answer to the question in the title: 40-60 words, self-contained. Shown in a box under the heading. */
  answer: L;
  intro: L;
  /** First-person note from the author, from the shop counter. Shown in a box before the WhatsApp button. Optional. */
  counter?: L;
  sections: Section[];
  /** Real catalogue parts shown as examples under the guide. */
  codes: string[];
  /** Category pages to link to. */
  cats: string[];
  /** Short question and answer pairs, also published as FAQPage structured data. */
  faq: { q: L; a: L }[];
};

const wa = SITE.phoneDisplay;

const BASE_GUIDES: Guide[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "find-part-number",
    date: "2026-11-06",
    updated: "2026-12-03",
    cluster: "buying",
    title: {
      ar: "كيف تعرف رقم قطعة غيار مضخة الخرسانة", // How to find the part number of a concrete pump spare part
      en: "How to Find the Part Number of a Concrete Pump Spare Part",
    },
    desc: {
      ar: "أين تجد رقم القطعة على مضخة الخرسانة والخلاطة، وكيف تقيسها إذا لم يكن عليها رقم، وماذا ترسل لنا على واتساب لنحدد القطعة المناسبة.", // Where to find the part number on a concrete pump or mixer, how to measure it if there is no number, and what to send us on WhatsApp so we identify the right part.
      en: "Where to find the part number on a concrete pump or mixer, how to measure a part that has none, and what to send us on WhatsApp.",
    },
    answer: {
      ar: 'ابدأ بلوحة بيانات الآلة (الماركة والموديل والرقم التسلسلي)، ثم ابحث عن الرقم المنقوش على القطعة نفسها. إذا لم تجد رقمًا فقِس القطعة بالمليمتر وصوّرها من زاويتين وأرسل الصور إلى واتساب، ونحدد لك القطعة المناسبة.',
      en: "Start with the machine's data plate (make, model and serial number), then look for the number stamped on the part itself. If there is none, measure the part in millimetres, photograph it from two angles and send the photos on WhatsApp so we can identify it.",
    },
    intro: {
      ar: "رقم القطعة الصحيح يوفّر عليك طلبًا خاطئًا ورحلة ثانية. هذا الدليل يوضح أين تبحث عن الرقم على مضخة الخرسانة أو شاحنة الخلاطة أو محطة الخلط، وماذا تفعل إذا لم تجده.", // The right part number saves you a wrong order and a second trip. This guide shows where to look for the number on a concrete pump, truck mixer or batching plant, and what to do if you cannot find it.
      en: "The right part number saves you a wrong order and a second trip. This guide shows where to look for the number on a concrete pump, truck mixer or batching plant, and what to do if you cannot find it.",
    },
    counter: {
      ar: "أغلب من يراسلنا لا يعرف رقم القطعة. يرسل صورة للقطعة القديمة وعليها زيت وخرسانة، وهذا يكفي لنبدأ. الشيء الذي أطلبه دائمًا هو لوحة بيانات الآلة، لأن الرقم التسلسلي يخبرني أي نسخة من القطعة تحتاجها. حلقات O أعرفها غالبًا من المقاس، والمحامل من الرقم المنقوش على الحلقة. أما المضخة الهيدروليكية فلا أستطيع تحديدها بالتخمين، فأرسل لي صورة لوحتها ولا تخمّن.", // Most people who message us do not know the part number. They send a photo of the old part with oil and concrete on it, and that is enough to start. What I always ask for is the machine's data plate, because the serial number tells me which version of the part you need. O-rings I can usually tell from the size, bearings from the number stamped on the ring. A hydraulic pump I cannot identify by guessing, so send me a photo of its plate and do not guess.
      en: "Most people who message us don't know the part number. They send a photo of the old part with oil and concrete on it, and that is enough to start. What I always ask for is the machine's data plate, because the serial number tells me which version of the part you need. O-rings I can usually tell from the size, bearings from the number stamped on the ring. A hydraulic pump I can't identify by guessing, so send me a photo of its plate and don't guess.",
    },
    sections: [
      {
        h: { ar: "ابدأ بالآلة قبل القطعة", /* Start with the machine, before the part */ en: "Start with the machine, not the part" },
        body: [
          {
            ul: [
              {
                ar: "ابحث عن لوحة البيانات (اللوحة المعدنية) على الآلة. فيها الماركة والموديل والرقم التسلسلي. صوّرها كاملة وبوضوح.", // Find the data plate (the metal plate) on the machine. It has the make, model and serial number. Photograph all of it, clearly.
                en: "Find the data plate (the metal nameplate) on the machine. It gives the make, model and serial number. Photograph all of it, clearly.",
              },
              {
                ar: "كثير من القطع تختلف من سنة موديل إلى أخرى، والرقم التسلسلي هو الذي يحدد النسخة التي عندك.", // Many parts differ between model years, and the serial number settles which version you have.
                en: "Many parts differ between model years, and the serial number settles which version you have.",
              },
              {
                ar: "اكتب اسم القطعة وموضعها في الآلة، مثل: محمل المقلّب، صمام S، أسطوانة الضخ، محرك هيدروليكي.", // Write the name of the part and where it sits on the machine, e.g. agitator bearing, S-valve, delivery cylinder, hydraulic motor.
                en: "Write down the name of the part and where it sits on the machine, for example agitator bearing, S-valve, delivery cylinder or hydraulic motor.",
              },
            ],
          },
        ],
      },
      {
        h: { ar: "أين يكون الرقم على القطعة نفسها", /* Where the number is on the part itself */ en: "Where the number is on the part itself" },
        body: [
          {
            ul: [
              {
                ar: "المحامل (الرولمان): الرقم الطرازي مطبوع أو منقوش على الحلقة من الجانب، وبجانبه شعار الشركة المصنّعة.", // Bearings: the series number is printed or stamped on the ring, on the side face, next to the maker's mark.
                en: "Bearings: the series number is printed or stamped on the side face of the ring, next to the maker's mark.",
              },
              {
                ar: "المضخات والمحركات الهيدروليكية: لوحة صغيرة على الجسم فيها رمز الطراز، مثل A10VO28 أو A4VTG90.", // Hydraulic pumps and motors: a small plate on the body carries the type code, such as A10VO28 or A4VTG90.
                en: "Hydraulic pumps and motors: a small plate on the housing carries the type code, such as A10VO28 or A4VTG90.",
              },
              {
                ar: "الفلاتر: الرقم على الغلاف أو على الملصق.", // Filters: the number is on the housing or on the label.
                en: "Filters: the number is on the housing or on the label.",
              },
              {
                ar: "القطع المصبوبة والفولاذية مثل لوحة التآكل وحلقة القطع والأكواع: قد يكون عليها رقم منقوش، وإذا تآكل نعتمد على المقاسات أو كتالوج الآلة.", // Cast and steel parts such as the wear plate, cutting ring and elbows: there may be a stamped number; if it has worn off we go by the dimensions or the machine's parts book.
                en: "Cast and steel parts such as the wear plate, cutting ring and elbows: there may be a stamped number. If it has worn off, we go by the dimensions or the machine's parts book.",
              },
            ],
          },
        ],
      },
      {
        h: { ar: "إذا لم يكن عليها رقم: قِس القطعة", /* If there is no number, measure the part */ en: "If there is no number, measure the part" },
        body: [
          {
            ul: [
              {
                ar: "حلقات O والأختام: القطر الداخلي × سُمك المقطع بالملّيمتر. مثلًا «O Ring 235X5» يعني قطرًا داخليًا 235 مم وسُمكًا 5 مم.", // O-rings and seals: inner diameter × cross-section in millimetres. For example "O Ring 235X5" means 235 mm inside diameter and 5 mm thick.
                en: "O-rings and seals: inner diameter × cross-section in millimetres. For example, “O Ring 235X5” means 235 mm inside diameter and 5 mm thick.",
              },
              {
                ar: "حلقة القطع والمكبس وأسطوانة الضخ: القطر الاسمي (مثل DN 230) والطول (مثل أسطوانة 230×2100).", // Cutting ring, piston and delivery cylinder: the nominal diameter (such as DN 230) and the length (such as a 230×2100 cylinder).
                en: "Cutting ring, piston and delivery cylinder: the nominal diameter (such as DN 230) and the length (such as a 230×2100 cylinder).",
              },
              {
                ar: "أنابيب الضخ والأكواع والخراطيم: القطر الاسمي أو البوصة (مثل 6 بوصة) وسُمك الجدار والطول ونوع الوصلة.", // Delivery pipes, elbows and hoses: the nominal size or inches (such as 6"), wall thickness, length and coupling type.
                en: "Delivery pipes, elbows and hoses: the nominal size or inches (such as 6\"), the wall thickness, the length and the coupling type.",
              },
            ],
          },
          {
            p: {
              ar: "ملخص حسب نوع القطعة:", // Summary by part type:
              en: "Summary by part type:",
            },
          },
          {
            table: {
              head: [{ ar: "القطعة", /* Part */ en: "Part" }, { ar: "أين الرقم", /* Where the number is */ en: "Where the number is" }, { ar: "إذا لم يوجد رقم", /* If there is no number */ en: "If there is no number" }],
              rows: [
                [{ ar: "المحامل (الرولمان)", /* Bearings */ en: "Bearings" }, { ar: "على الجانب من الحلقة، بجانب شعار الشركة المصنّعة", /* On the side face of the ring, next to the maker's mark */ en: "On the side face of the ring, next to the maker's mark" }, { ar: "القطر الداخلي والقطر الخارجي والعرض بالملّيمتر", /* Inner diameter, outer diameter and width in millimetres */ en: "Inner diameter, outer diameter and width in millimetres" }],
                [{ ar: "المضخات والمحركات الهيدروليكية", /* Hydraulic pumps and motors */ en: "Hydraulic pumps and motors" }, { ar: "لوحة صغيرة على الجسم فيها رمز الطراز، مثل A10VO28", /* A small plate on the housing with the type code, such as A10VO28 */ en: "A small plate on the housing with the type code, such as A10VO28" }, { ar: "أرسل صورة اللوحة. [كيف تقرأ الرموز](/guides/hydraulic-pump-motor-codes/)", /* Send a photo of the plate. [How to read the codes](/guides/hydraulic-pump-motor-codes/) */ en: "Send a photo of the plate. [How to read the codes](/guides/hydraulic-pump-motor-codes/)" }],
                [{ ar: "الفلاتر", /* Filters */ en: "Filters" }, { ar: "على الغلاف أو على الملصق", /* On the housing or on the label */ en: "On the housing or on the label" }, { ar: "أرسل صورة الملصق والفلتر. [دليل فلاتر الهيدروليك](/guides/hydraulic-filters-concrete-pump/)", /* Send a photo of the label and the filter. [Hydraulic filters guide](/guides/hydraulic-filters-concrete-pump/) */ en: "Send a photo of the label and the filter. [Hydraulic filters guide](/guides/hydraulic-filters-concrete-pump/)" }],
                [{ ar: "لوحة التآكل وحلقة القطع والأكواع", /* Wear plate, cutting ring and elbows */ en: "Wear plate, cutting ring and elbows" }, { ar: "قد يكون عليها رقم منقوش", /* There may be a stamped number */ en: "There may be a stamped number" }, { ar: "القطر الاسمي والطول، أو كتالوج الآلة. [لوحة النظارة وحلقة القطع](/guides/spectacle-plate-cutting-ring/)", /* Nominal diameter and length, or the machine's parts book. [Spectacle plate and cutting ring](/guides/spectacle-plate-cutting-ring/) */ en: "Nominal diameter and length, or the machine's parts book. [Spectacle plate and cutting ring](/guides/spectacle-plate-cutting-ring/)" }],
                [{ ar: "حلقات O والأختام", /* O-rings and seals */ en: "O-rings and seals" }, { ar: "تُعرَّف عادةً بمقاسها لا برقم", /* Usually identified by size rather than by a number */ en: "Usually identified by size rather than by a number" }, { ar: "القطر الداخلي × سُمك المقطع بالملّيمتر. [الأختام](/category/seals/)", /* Inner diameter × cross-section in millimetres. [Seals](/category/seals/) */ en: "Inner diameter × cross-section in millimetres. [Seals](/category/seals/)" }],
                [{ ar: "أنابيب الضخ والأكواع والخراطيم", /* Delivery pipes, elbows and hoses */ en: "Delivery pipes, elbows and hoses" }, { ar: "تُعرَّف عادةً بالقطر ونوع الوصلة", /* Usually identified by diameter and coupling type */ en: "Usually identified by diameter and coupling type" }, { ar: "القطر الاسمي وسُمك الجدار والطول ونوع الوصلة. [أنابيب الضخ والأكواع والوصلات](/guides/delivery-pipes-elbows-couplings/)", /* Nominal size, wall thickness, length and coupling type. [Delivery pipes, elbows and couplings](/guides/delivery-pipes-elbows-couplings/) */ en: "Nominal size, wall thickness, length and coupling type. [Delivery pipes, elbows and couplings](/guides/delivery-pipes-elbows-couplings/)" }],
              ],
            },
          },
        ],
      },
      {
        h: { ar: "رقم الكتالوج عندنا والرقم المرجعي (OEM)", /* Our catalogue code and the OEM reference number */ en: "Our catalogue code and the OEM reference number" },
        body: [
          {
            p: {
              ar: "لكل قطعة في موقعنا رقم خاص بنا (مثل 201010-064)، وحيث يتوفر نعرض أيضًا الرقم المرجعي (OEM) الخاص بالشركة المصنّعة للآلة. صندوق البحث في [الكتالوج](/catalog/) يقبل أيًّا منهما أو الاسم.", // Every part on our site has our own code (such as 201010-064) and, where we have it, the OEM reference number of the machine maker. The catalogue search box accepts either one, or the name.
              en: "Every part on our site has our own code (such as 201010-064) and, where we have it, the OEM reference number of the machine maker. The [catalogue](/catalog/) search box accepts either one, or the name.",
            },
          },
        ],
      },
      {
        h: { ar: "ماذا ترسل لنا على واتساب", /* What to send us on WhatsApp */ en: "What to send us on WhatsApp" },
        body: [
          {
            ol: [
              { ar: "صورة لوحة بيانات الآلة.", /* A photo of the machine's data plate. */ en: "A photo of the machine's data plate." },
              { ar: "صورتان للقطعة القديمة من زاويتين، تظهر فيهما أي أرقام عليها.", /* Two photos of the old part from different angles, showing any numbers on it. */ en: "Two photos of the old part from different angles, showing any numbers on it." },
              { ar: "ماركة الآلة وموديلها وسنة الصنع.", /* The machine's make, model and year. */ en: "The machine's make, model and year." },
              { ar: "المقاسات التي قستها، إن وُجدت.", /* The dimensions you measured, if you have them. */ en: "The dimensions you measured, if you have them." },
              { ar: "الكمية المطلوبة والمدينة التي تريد التوصيل إليها.", /* The quantity and the city for delivery. */ en: "The quantity and the city you want it delivered to." },
            ],
          },
          {
            p: {
              ar: `أرسلها على واتساب ${wa} ونحدد لك القطعة المناسبة ونرد عليك بالسعر والتوفر. أو أضف القطع إلى [قائمة طلب السعر](/quote/) وأرسلها في رسالة واحدة.`, // Send them on WhatsApp and we identify the right part and reply with price and availability. Or add the parts to the price-request list and send them in one message.
              en: `Send them on WhatsApp at ${wa} and we identify the right part and reply with the price and availability. Or add the parts to the [price-request list](/quote/) and send them in one message.`,
            },
          },
        ],
      },
    ],
    codes: ["201010-064", "201010-598", "201010-237", "201010-124", "201010-012"],
    cats: ["seals", "bearings", "pipes", "pistons"],
    faq: [
      {
        q: { ar: "ما عندي رقم القطعة، كيف أطلبها؟", /* I do not have the part number, how do I order it? */ en: "I do not have the part number. How do I order?" },
        a: {
          ar: "صوّر لوحة بيانات الآلة والقطعة القديمة وأرسلهما على واتساب، ونحدد لك القطعة المناسبة.", // Photograph the machine's data plate and the old part and send them on WhatsApp; we identify the right part.
          en: "Photograph the machine's data plate and the old part and send them on WhatsApp. We identify the right part for you.",
        },
      },
      {
        q: { ar: "ما الفرق بين رقم الكتالوج والرقم المرجعي (OEM)؟", /* What is the difference between the catalogue code and the OEM reference number? */ en: "What is the difference between your code and the OEM reference number?" },
        a: {
          ar: "رقم الكتالوج هو رقمنا الخاص لكل قطعة. الرقم المرجعي (OEM) هو رقم الشركة المصنّعة للآلة، ونعرضه حيث يتوفر.", // The catalogue code is our own number for each part. The OEM reference number is the machine maker's number, shown where we have it.
          en: "The catalogue code is our own number for each part. The OEM reference number is the machine maker's number, shown where we have it.",
        },
      },
      {
        q: { ar: "هل أقدر أطلب بالصور فقط؟", /* Can I order with photos only? */ en: "Can I order with photos only?" },
        a: {
          ar: "نعم، أرسل صورة لوحة البيانات وصورتين للقطعة القديمة من زاويتين، ونحدد لك القطعة المناسبة ونرد عليك بالسعر والتوفر. وإذا لم تناسب آلتك يمكنك إرجاعها أو استبدالها.", // Yes. Send a photo of the data plate and two photos of the old part from different angles. We identify the right part and reply with the price and availability. If it does not fit your machine you can return or exchange it.
          en: "Yes. Send a photo of the data plate and two photos of the old part from different angles. We identify the right part and reply with the price and availability. If it does not fit your machine you can return or exchange it.",
        },
      },
      {
        q: { ar: "أي رقم في لوحة البيانات يحدد نسخة القطعة؟", /* Which number on the data plate settles the version of a part? */ en: "Which number on the data plate settles the version of a part?" },
        a: {
          ar: "الرقم التسلسلي. كثير من القطع تختلف بين سنوات الموديل، لذلك أرسل الماركة والموديل والرقم التسلسلي معًا.", // The serial number. Many parts differ between model years, so send the make, model and serial number together.
          en: "The serial number. Many parts differ between model years, so send the make, model and serial number together.",
        },
      },
      {
        q: { ar: "ماذا يعني «O Ring 235X5»؟", /* What does “O Ring 235X5” mean? */ en: "What does “O Ring 235X5” mean?" },
        a: {
          ar: "قطر داخلي 235 مم وسُمك مقطع 5 مم.", // 235 mm inside diameter and 5 mm cross-section thickness.
          en: "235 mm inside diameter and 5 mm cross-section thickness.",
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "pump-wear-parts",
    date: "2026-11-06",
    updated: "2026-12-03",
    cluster: "pumps",
    title: {
      ar: "قطع التآكل في مضخة الخرسانة: ماذا يتآكل ومتى تُستبدل", // Concrete pump wear parts: what wears out and when to replace it
      en: "Concrete Pump Wear Parts: What Wears Out and When to Replace It",
    },
    desc: {
      ar: "أهم قطع التآكل في مضخة الخرسانة: لوحة النظارة وحلقة القطع وصمام S والمكابس والأنابيب والأكواع. علامات التآكل وما الذي يُستبدل معًا.", // The main wear parts of a concrete pump: spectacle plate, cutting ring, S-valve, pistons, pipes and elbows. Signs of wear and what is replaced together.
      en: "The main wear parts of a concrete pump: spectacle plate, cutting ring, S-valve, pistons, pipes and elbows. Signs of wear and what to replace together.",
    },
    answer: {
      ar: 'أهم قطع التآكل في مضخة الخرسانة هي لوحة النظارة وحلقة القطع وصمام S ومكابس الضخ والأنابيب والأكواع. تتآكل لأن الخرسانة كاشطة، وتُستبدل عادةً عندما تظهر تسريبات أو ينخفض الأداء، وغالبًا لوحة النظارة مع حلقة القطع معًا.',
      en: 'The main wear parts of a concrete pump are the spectacle plate, cutting ring, S-valve, delivery pistons, pipes and elbows. They wear because concrete is abrasive, and are replaced when leaks or lower output appear, usually the spectacle plate together with the cutting ring.',
    },
    intro: {
      ar: "الخرسانة مادة كاشطة، وبعض قطع المضخة تتآكل بحكم عملها. معرفة هذه القطع وعلامات تآكلها تساعدك على الاستبدال قبل أن تتوقف المضخة في الموقع.", // Concrete is abrasive, and some pump parts wear out by design. Knowing these parts and the signs of wear helps you replace them before the pump stops on site.
      en: "Concrete is abrasive, and some pump parts wear out by design. Knowing these parts and the signs of wear helps you replace them before the pump stops on site.",
    },
    counter: {
      ar: "سؤال يتكرر كثيرًا من أصحاب المضخات: هل يلزم فعلًا تبديل حلقة القطع مع اللوحة؟ نعم. الحلقة المتآكلة تأكل اللوحة الجديدة، ويعود التسرب نفسه عند مخرج القادوس بعد وقت قصير. لذلك إذا قال لي أحدهم إن المضخة تسرّب من هناك أطلب صورة للوحة والحلقة معًا. وفي أغلب الأحيان تُظهر الصورة وحدها ما الذي تآكل.", // A question that comes up a lot from pump owners: do I really have to change the cutting ring along with the plate? Yes. A worn ring wears out the new plate, and the same leak comes back at the hopper outlet after a short time. So when someone tells me the pump leaks there, I ask for a photo of the plate and the ring together. Most of the time the photo alone shows what has worn.
      en: "A question that comes up a lot from pump owners: do I really have to change the cutting ring along with the plate? Yes. A worn ring wears out the new plate, and the same leak comes back at the hopper outlet after a short time. So when someone tells me the pump leaks there, I ask for a photo of the plate and the ring together. Most of the time the photo alone shows what has worn.",
    },
    sections: [
      {
        h: { ar: "كيف تعمل وحدة الضخ باختصار", /* How the pumping end works, in short */ en: "How the pumping end works, in short" },
        body: [
          {
            p: {
              ar: "في أغلب المضخات المركّبة على الشاحنات، يسحب مكبس في أسطوانة الضخ الخرسانة من القادوس، بينما يتحرك صمام S ليوصّل الأسطوانة الأخرى بخط الضخ. لوحة النظارة وحلقة القطع عند مخرج القادوس يختم عليهما صمام S أثناء حركته، فهما أكثر القطع احتكاكًا.", // In most truck-mounted pumps, a piston in one delivery cylinder draws concrete from the hopper while the S-valve swings to connect the other cylinder to the delivery line. The spectacle plate and cutting ring at the hopper outlet are what the S-valve seals against as it moves, so they take the most rubbing.
              en: "In most truck-mounted pumps, a piston in one delivery cylinder draws concrete from the hopper while the S-valve swings to connect the other cylinder to the delivery line. The spectacle plate and cutting ring at the hopper outlet are what the S-valve seals against as it moves, so they take the most rubbing.",
            },
          },
        ],
      },
      {
        h: { ar: "القطع التي تتآكل", /* The parts that wear out */ en: "The parts that wear out" },
        body: [
          {
            ul: [
              {
                ar: "لوحة النظارة (لوحة التآكل) وحلقة القطع: تُستبدلان عادةً معًا. التفاصيل في [لوحة النظارة وحلقة القطع](/guides/spectacle-plate-cutting-ring/).", // Spectacle plate (wear plate) and cutting ring: normally replaced together. Details in the spectacle plate and cutting ring guide.
                en: "Spectacle plate (wear plate) and cutting ring: normally replaced together. See [spectacle plate and cutting ring](/guides/spectacle-plate-cutting-ring/).",
              },
              {
                ar: "صمام S: يتآكل من الداخل بمرور الخرسانة، ويُفحص سُمك جداره.", // S-valve: wears from the inside as concrete passes through; check the wall thickness.
                en: "S-valve: wears from the inside as concrete passes through, so check its wall thickness.",
              },
              {
                ar: "مكابس الضخ وحلقاتها المطاطية وأسطوانات الضخ: تتآكل الحلقات ويظهر خدش على جدار الأسطوانة.", // Delivery pistons, their rubber rings and the delivery cylinders: the rings wear and scoring appears on the cylinder wall.
                en: "Delivery pistons, their rubber rings and the delivery cylinders: the rings wear and scoring appears on the cylinder wall.",
              },
              {
                ar: "أنابيب الضخ والأكواع وخرطوم النهاية: يرقّ الجدار أكثر عند الأكواع، ويتآكل خرطوم النهاية عند طرف التفريغ. التفاصيل في [أنابيب الضخ والأكواع والوصلات](/guides/delivery-pipes-elbows-couplings/).", // Delivery pipes, elbows and the end hose: the wall thins most at the bends, and the end hose wears at the discharge end. Details in the delivery pipes, elbows and couplings guide.
                en: "Delivery pipes, elbows and the end hose: the wall thins most at the bends, and the end hose wears at the discharge end. See [delivery pipes, elbows and couplings](/guides/delivery-pipes-elbows-couplings/).",
              },
              {
                ar: "الأختام والمحامل في المقلّب ومفصل صمام S والأسطوانات الهيدروليكية.", // Seals and bearings in the agitator, the S-valve swing joint and the hydraulic cylinders.
                en: "Seals and bearings in the agitator, the S-valve swing joint and the hydraulic cylinders.",
              },
            ],
          },
          {
            table: {
              head: [{ ar: "القطعة", /* Part */ en: "Part" }, { ar: "علامة التآكل", /* Sign of wear */ en: "Sign of wear" }, { ar: "افحصها أو بدّلها معها", /* Check or replace with it */ en: "Check or replace with it" }],
              rows: [
                [{ ar: "لوحة النظارة", /* Spectacle plate */ en: "Spectacle plate" }, { ar: "تسرب ملاط حول مخرج القادوس، أو خدوش على سطح الانزلاق", /* Slurry leaking around the hopper outlet, or scoring on the sliding surface */ en: "Slurry leaking around the hopper outlet, or scoring on the sliding surface" }, { ar: "حلقة القطع", /* The cutting ring */ en: "The cutting ring" }],
                [{ ar: "حلقة القطع", /* Cutting ring */ en: "Cutting ring" }, { ar: "تسرب حول مخرج القادوس، والحلقة المتآكلة تتلف اللوحة", /* Leaking around the hopper outlet; a worn ring damages the plate */ en: "Leaking around the hopper outlet; a worn ring damages the plate" }, { ar: "لوحة النظارة", /* The spectacle plate */ en: "The spectacle plate" }],
                [{ ar: "صمام S", /* S-valve */ en: "S-valve" }, { ar: "حركة خشنة أو متقطعة، صوت احتكاك، جدار رقيق", /* Rough or jerky swing, grinding noise, thin wall */ en: "Rough or jerky swing, grinding noise, thin wall" }, { ar: "أختام ومحامل مفصل صمام S", /* The seals and bearings of the S-valve swing joint */ en: "The seals and bearings of the S-valve swing joint" }],
                [{ ar: "حلقات المكبس", /* Piston rings */ en: "Piston rings" }, { ar: "ماء حوض الماء يصير عكرًا أو رماديًا", /* Water in the water box turns cloudy or grey */ en: "Water in the water box turns cloudy or grey" }, { ar: "حلقات المكبسين معًا", /* The rings of both pistons */ en: "The rings of both pistons" }],
                [{ ar: "أسطوانات الضخ", /* Delivery cylinders */ en: "Delivery cylinders" }, { ar: "خدوش أو أخاديد على الجدار", /* Scores or grooves on the wall */ en: "Scores or grooves on the wall" }, { ar: "حلقات المكبس", /* The piston rings */ en: "The piston rings" }],
                [{ ar: "الأنابيب والأكواع", /* Pipes and elbows */ en: "Pipes and elbows" }, { ar: "نقاط رقيقة أو انتفاخ أو تسرب، ويرقّ الجدار أكثر عند الأكواع", /* Thin spots, bulges or leaks; the wall thins most at the bends */ en: "Thin spots, bulges or leaks; the wall thins most at the bends" }, { ar: "افحص كل الأكواع وخرطوم النهاية", /* Check every elbow and the end hose */ en: "Check every elbow and the end hose" }],
              ],
            },
          },
        ],
      },
      {
        h: { ar: "علامات أن الوقت حان", /* Signs that it is time */ en: "Signs that it is time" },
        body: [
          {
            ul: [
              { ar: "انخفاض كمية الخرسانة المضخوخة أو بطء بناء الضغط.", /* Less concrete pumped, or pressure that builds slowly. */ en: "Less concrete pumped, or pressure that builds slowly." },
              { ar: "تسرب خرسانة أو ملاط حول مخرج القادوس وحلقة القطع.", /* Concrete or slurry leaking around the hopper outlet and cutting ring. */ en: "Concrete or slurry leaking around the hopper outlet and cutting ring." },
              { ar: "ماء حوض الماء يصير عكرًا أو رماديًا: الإسمنت يمر من حلقات المكبس المتآكلة.", /* Water in the water box turns cloudy or grey: cement is passing a worn piston ring. */ en: "Water in the water box turns cloudy or grey: cement is getting past a worn piston ring." },
              { ar: "خدوش أو أخاديد على جدار أسطوانة الضخ.", /* Scores or grooves on the delivery cylinder wall. */ en: "Scores or grooves on the delivery cylinder wall." },
              { ar: "حركة صمام S خشنة أو متقطعة أو مصحوبة بصوت احتكاك.", /* A rough or jerky S-valve swing, or a grinding noise. */ en: "A rough or jerky S-valve swing, or a grinding noise." },
              { ar: "أنابيب أو أكواع بها نقاط رقيقة أو انتفاخ أو تسرب.", /* Pipes or elbows with thin spots, bulges or leaks. */ en: "Pipes or elbows with thin spots, bulges or leaks." },
            ],
          },
          {
            p: {
              ar: "بعض هذه العلامات لها أسباب أخرى أيضًا. للفحص خطوة بخطوة راجع [مضخة الخرسانة بطيئة أو ضعيفة الضخ](/guides/concrete-pump-slow-weak-output/).", // Several of these signs have other causes too. For a step-by-step check, see [concrete pump slow or weak output](/guides/concrete-pump-slow-weak-output/).
              en: "Several of these signs have other causes too. For a step-by-step check, see [concrete pump slow or weak output](/guides/concrete-pump-slow-weak-output/).",
            },
          },
        ],
      },
      {
        h: { ar: "ما الذي يسرّع التآكل", /* What makes parts wear faster */ en: "What makes parts wear faster" },
        body: [
          {
            ul: [
              { ar: "الخلطة: الركام الخشن والحاد يكشط أكثر.", /* The mix: coarse, sharp aggregate scrapes more. */ en: "The mix: coarse, sharp aggregate scrapes more." },
              { ar: "ضغط الضخ والمسافة الطويلة.", /* Pumping pressure and long distances. */ en: "Pumping pressure and long distances." },
              { ar: "الغسيل بعد العمل وتغيير ماء حوض الماء بانتظام.", /* Washing out after work and changing the water box water regularly. */ en: "How well the pump is washed out after work and how often the water box water is changed." },
              { ar: "ترك قطعة متآكلة في الخدمة: حلقة القطع المتآكلة مثلًا تتلف لوحة النظارة.", /* Leaving a worn part in service: a worn cutting ring, for example, damages the wear plate. */ en: "Leaving a worn part in service: a worn cutting ring, for example, damages the wear plate." },
            ],
          },
          {
            p: {
              ar: "عمر القطعة يختلف كثيرًا حسب هذه العوامل، لذلك نفضّل الفحص الدوري على الاعتماد على عدد ساعات ثابت. راجع [قائمة صيانة مضخة الخرسانة](/guides/concrete-pump-maintenance-checklist/) لتعرف ما تفحصه ومتى.", // Part life varies a lot with these factors, so regular inspection is better than relying on a fixed number of hours. See the concrete pump maintenance checklist for what to check and when.
              en: "Part life varies a lot with these factors, so regular inspection is better than relying on a fixed number of hours. The [maintenance checklist](/guides/concrete-pump-maintenance-checklist/) shows what to check and when.",
            },
          },
        ],
      },
      {
        h: { ar: "اطلب الطقم لا القطعة الواحدة", /* Order the set, not a single part */ en: "Order the set, not a single part" },
        body: [
          {
            ul: [
              { ar: "عند تغيير لوحة النظارة بدّل حلقة القطع معها.", /* When you change the spectacle plate, change the cutting ring with it. */ en: "When you change the spectacle plate, change the cutting ring with it." },
              { ar: "بدّل حلقات المكبسين معًا حتى يتساوى الأداء.", /* Change the rings of both pistons together so they perform equally. */ en: "Change the rings of both pistons together so they perform equally." },
              { ar: "إذا فتحت الوحدة، افحص أختام ومحامل صمام S والمقلّب في نفس الوقت.", /* If you have the unit open, check the S-valve and agitator seals and bearings at the same time. */ en: "If you have the unit open, check the S-valve and agitator seals and bearings at the same time." },
            ],
          },
          {
            p: {
              ar: `أرسل أرقام القطع أو صورها على واتساب ${wa} لنرد عليك بالسعر والتوفر. تصفّح [قطع التآكل](/category/wear/) في الكتالوج.`, // Send the part numbers or photos on WhatsApp and we reply with price and availability. Browse the wear parts in the catalogue.
              en: `Send the part numbers or photos on WhatsApp at ${wa} and we reply with the price and availability. Browse the [wear parts](/category/wear/) in the catalogue.`,
            },
          },
        ],
      },
    ],
    codes: ["201010-064", "201010-007", "201010-100", "201010-132", "201010-237", "201010-124", "201010-301"],
    cats: ["wear", "pistons", "pipes", "seals"],
    faq: [
      {
        q: { ar: "هل أبدّل لوحة النظارة وحلقة القطع معًا؟", /* Should I replace the spectacle plate and cutting ring together? */ en: "Should I replace the spectacle plate and cutting ring together?" },
        a: {
          ar: "عادةً نعم. حلقة القطع المتآكلة تتلف لوحة النظارة الجديدة، فيُستبدلان معًا.", // Usually yes. A worn cutting ring damages a new spectacle plate, so they are replaced together.
          en: "Usually yes. A worn cutting ring damages a new spectacle plate, so they are replaced together.",
        },
      },
      {
        q: { ar: "كيف أعرف أن حلقات المكبس تآكلت؟", /* How do I know the piston rings are worn? */ en: "How do I know the piston rings are worn?" },
        a: {
          ar: "إذا صار ماء حوض الماء عكرًا أو رماديًا فالإسمنت يمر من الحلقات، وهذه علامة على التآكل.", // If the water box water turns cloudy or grey, cement is passing the rings, which is a sign of wear.
          en: "If the water box water turns cloudy or grey, cement is getting past the rings. That is a sign of wear.",
        },
      },
      {
        q: { ar: "ما أول ما يتآكل في مضخة الخرسانة؟", /* What wears out first in a concrete pump? */ en: "What wears out first in a concrete pump?" },
        a: {
          ar: "لوحة النظارة وحلقة القطع هما أكثر القطع احتكاكًا، لأن صمام S يختم عليهما أثناء حركته.", // The spectacle plate and cutting ring take the most rubbing, because the S-valve seals against them as it moves.
          en: "The spectacle plate and cutting ring take the most rubbing, because the S-valve seals against them as it moves.",
        },
      },
      {
        q: { ar: "كم ساعة تعمل لوحة النظارة قبل الاستبدال؟", /* How many hours does a spectacle plate last? */ en: "How many hours does a spectacle plate last?" },
        a: {
          ar: "لا يوجد رقم ثابت. يختلف العمر حسب الخلطة وضغط الضخ والمسافة ونظافة المضخة بعد العمل، لذلك الأفضل الفحص الدوري بدل العدّ بالساعات.", // There is no fixed figure. Life varies with the mix, the pumping pressure and distance, and how well the pump is washed out, so inspect regularly instead of counting hours.
          en: "There is no fixed figure. Life varies with the mix, the pumping pressure and distance, and how well the pump is washed out, so inspect regularly instead of counting hours.",
        },
      },
      {
        q: { ar: "ماذا يحدث إذا واصلت الضخ بحلقة قطع متآكلة؟", /* What happens if I keep pumping with a worn cutting ring? */ en: "What happens if I keep pumping with a worn cutting ring?" },
        a: {
          ar: "تتلف لوحة النظارة حتى لو كانت جديدة، ولهذا يُستبدلان معًا.", // It damages the spectacle plate, even a new one. That is why the two are replaced together.
          en: "It damages the spectacle plate, even a new one. That is why the two are replaced together.",
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "original-vs-alternative-parts",
    date: "2026-11-06",
    updated: "2026-12-03",
    cluster: "buying",
    title: {
      ar: "قطع الغيار الأصلية والبديلة: ماذا تتأكد منه قبل الشراء", // Original and alternative spare parts: what to check before you buy
      en: "Original vs Alternative Spare Parts: What to Check Before You Buy",
    },
    desc: {
      ar: "الفرق بين قطع الغيار الأصلية والبديلة لمعدات الخرسانة، وما تتأكد منه في الحالتين، ومتى يناسبك كل نوع.", // The difference between original and alternative spare parts for concrete equipment, what to check in both cases, and when each one suits you.
      en: "The difference between original and alternative spare parts for concrete equipment, what to check in both cases, and when each suits you.",
    },
    answer: {
      ar: '«الأصلي» قطعة من الشركة المصنّعة للآلة، و«البديل» قطعة من مصنّع آخر لنفس الاستخدام. قبل الشراء تأكّد من رقم القطعة والمقاسات وتوافقها مع موديل الآلة، واسأل المورّد صراحةً عن نوع القطعة، لأن الاختيار يعتمد على القطعة وطبيعة العمل.',
      en: "“Original” is a part from the machine's own maker; “alternative” is made by another maker for the same use. Before buying, confirm the part number, dimensions and fit for your model, and ask the supplier plainly which type it is. The right choice depends on the part and the job.",
    },
    intro: {
      ar: "عند شراء قطعة غيار لمعدات الخرسانة ستسمع كلمتي «أصلي» و«بديل». اختيار النوع المناسب يعتمد على القطعة وعلى طبيعة العمل. هذا الدليل يشرح المصطلحات وما يجب فحصه قبل الدفع، أيًّا كان البائع.", // When buying a spare part for concrete equipment you will hear the words "original" and "alternative". Choosing the right type depends on the part and the job. This guide explains the terms and what to check before you pay, whoever the seller is.
      en: "When you buy a spare part for concrete equipment you will hear the words “original” and “alternative”. Choosing the right type depends on the part and on the job. This guide explains the terms and what to check before you pay, whoever the seller is.",
    },
    counter: {
      ar: "كل القطع التي نبيعها أصلية، لذلك هذه الصفحة تنفع غالبًا عندما تشتري من مكان آخر. نصيحتي حينها: اكتب في رسالتك أي نوع تحتاج، وتحقق من العلامة التجارية وبلد الصنع في الرد قبل أن تؤكد. وفي قطع التآكل اسأل عن المادة والصلادة وليس السعر وحده: لوحة أرخص تتآكل أسرع تكلّفك أكثر.", // All the parts we sell are original, so this page is mostly useful when you buy from somewhere else. My advice then: write in your message which type you need, and check the brand and the country of manufacture in the reply before you confirm. And in wear parts ask about the material and the hardness, not the price alone: a cheaper plate that wears out faster costs you more.
      en: "All the parts we sell are original, so this page is mostly for the times you buy somewhere else. My advice then: say in your message which type you need, and check the brand and country of manufacture in the reply before you confirm. For wear parts, ask about the material and hardness, not only the price: a cheaper plate that wears out sooner costs you more.",
    },
    sections: [
      {
        h: { ar: "ماذا تعني الكلمات", /* What the words mean */ en: "What the words mean" },
        body: [
          {
            ul: [
              {
                ar: "قطعة أصلية (OEM): تصنعها الشركة المصنّعة للآلة أو تصنع لها، وتحمل رقمها المرجعي.", // Original (OEM) part: made by, or for, the machine maker and carrying the maker's reference number.
                en: "Original (OEM) part: made by, or for, the machine maker and carrying the maker's reference number.",
              },
              {
                ar: "قطعة بديلة (متوافقة): تصنعها شركة أخرى لتركَّب على نفس الآلة. قد يكون لها رقم خاص بها، وتتفاوت جودتها كثيرًا من مصنّع لآخر.", // Alternative (compatible) part: made by another company to fit the same machine. It may have its own number, and quality varies a lot from one maker to another.
                en: "Alternative (compatible) part: made by another company to fit the same machine. It may have its own number, and quality varies a lot from one maker to another.",
              },
            ],
          },
        ],
      },
      {
        h: { ar: "ما تتأكد منه في الحالتين", /* What to check in both cases */ en: "What to check in both cases" },
        body: [
          {
            ul: [
              { ar: "تطابق رقم القطعة أو المقاسات مع القطعة القديمة. راجع [كيف تعرف رقم القطعة](/guides/find-part-number/).", /* The part number or dimensions match the old part. See how to find the part number. */ en: "The part number or dimensions match the old part. See [how to find the part number](/guides/find-part-number/)." },
              { ar: "المادة: في قطع التآكل مثل لوحة النظارة وحلقة القطع تحدد صلادة المعدن عمر القطعة، فاسأل عن المادة.", /* Material: in wear parts such as the spectacle plate and cutting ring, the hardness of the metal sets the part's life, so ask about the material. */ en: "Material: in wear parts such as the spectacle plate and cutting ring, the hardness of the metal sets the part's life, so ask about the material." },
              { ar: "نوع الأختام ومادتها ومقاسها الدقيق.", /* Seal type, material and exact size. */ en: "Seal type, material and exact size." },
              { ar: "بلد الصنع والماركة وعلامات التغليف.", /* Country of manufacture, brand and packaging marks. */ en: "Country of manufacture, brand and packaging marks." },
              { ar: "اسأل قبل الدفع ماذا يحدث إذا لم تناسب القطعة، واطلب الشروط واضحة.", /* Ask before you pay what happens if the part does not fit, and get the terms clearly. */ en: "Ask before you pay what happens if the part does not fit, and get the terms clearly." },
            ],
          },
        ],
      },
      {
        h: { ar: "أيهما يناسبك", /* Which one suits you */ en: "Which one suits you" },
        body: [
          {
            p: {
              ar: "هذه إرشادات عامة وليست قاعدة ثابتة:", // These are general guidelines, not a fixed rule:
              en: "These are general guidelines, not a fixed rule:",
            },
          },
          {
            ul: [
              {
                ar: "الأجزاء الداخلية للمضخات والمحركات الهيدروليكية ووحدات التحكم: الأصلي أضمن ما لم يثبت لك بديل موثوق لهذه القطعة تحديدًا. راجع [كيف تقرأ رموز المضخات الهيدروليكية](/guides/hydraulic-pump-motor-codes/).", // Internals of hydraulic pumps and motors and control units: original is the safer choice unless you have a proven alternative for that exact part. See how to read hydraulic pump codes.
                en: "Internals of hydraulic pumps and motors, and control units: original is the safer choice unless you have a proven alternative for that exact part. See [how to read hydraulic pump codes](/guides/hydraulic-pump-motor-codes/).",
              },
              {
                ar: "القطع المستهلكة مثل الأنابيب والخراطيم والفلاتر وحلقات O: توجد بدائل جيدة كثيرة، والمقارنة بين السعر والعمر المتوقع هي المعيار. راجع [فلاتر الهيدروليك](/guides/hydraulic-filters-concrete-pump/).", // Consumables such as pipes, hoses, filters and O-rings: there are many good alternatives, and the comparison is price against expected life. See hydraulic filters.
                en: "Consumables such as pipes, hoses, filters and O-rings: there are many good alternatives, and the comparison is price against expected life. See [hydraulic filters](/guides/hydraulic-filters-concrete-pump/).",
              },
              {
                ar: "قطع التآكل: قارن الصلادة والمادة وليس السعر وحده، فالقطعة الأرخص التي تتآكل أسرع قد تكلفك أكثر. راجع [قطع التآكل](/category/wear/) و[دليل قطع التآكل](/guides/pump-wear-parts/).", // Wear parts: compare hardness and material, not price alone; a cheaper part that wears faster can cost you more. See wear parts and the wear parts guide.
                en: "Wear parts: compare hardness and material, not price alone. A cheaper part that wears out faster can cost you more. See [wear parts](/category/wear/) and the [wear parts guide](/guides/pump-wear-parts/).",
              },
            ],
          },
          {
            table: {
              head: [{ ar: "نوع القطعة", /* Part type */ en: "Part type" }, { ar: "الأنسب عادةً", /* Usually the better fit */ en: "Usually the better fit" }, { ar: "ما تقارنه", /* What to compare */ en: "What to compare" }],
              rows: [
                [{ ar: "الأجزاء الداخلية للمضخات والمحركات الهيدروليكية ووحدات التحكم", /* Internals of hydraulic pumps and motors, and control units */ en: "Internals of hydraulic pumps and motors, and control units" }, { ar: "الأصلي، ما لم يثبت لك بديل موثوق لهذه القطعة تحديدًا", /* Original, unless you have a proven alternative for that exact part */ en: "Original, unless you have a proven alternative for that exact part" }, { ar: "رقم القطعة وتوافقها مع موديل آلتك", /* Part number and fit for your model */ en: "Part number and fit for your model" }],
                [{ ar: "الأنابيب والخراطيم والفلاتر وحلقات O", /* Pipes, hoses, filters and O-rings */ en: "Pipes, hoses, filters and O-rings" }, { ar: "توجد بدائل جيدة كثيرة", /* Many good alternatives exist */ en: "Many good alternatives exist" }, { ar: "السعر مقابل العمر المتوقع", /* Price against expected life */ en: "Price against expected life" }],
                [{ ar: "قطع التآكل (لوحة النظارة وحلقة القطع)", /* Wear parts (spectacle plate and cutting ring) */ en: "Wear parts (spectacle plate and cutting ring)" }, { ar: "يختلف حسب القطعة، ولا تختر بالسعر وحده", /* Depends on the part; do not choose on price alone */ en: "Depends on the part; do not choose on price alone" }, { ar: "المادة والصلادة", /* Material and hardness */ en: "Material and hardness" }],
              ],
            },
          },
        ],
      },
      {
        h: { ar: "عندما تطلب السعر منا", /* When you ask us for a price */ en: "When you ask us for a price" },
        body: [
          {
            p: {
              ar: `جميع القطع التي نبيعها أصلية. ومع أي مورّد آخر، اذكر في رسالتك هل تحتاج قطعة الشركة المصنّعة نفسها أم يكفيك بديل متوافق، وراجع في الرد ماركة القطعة وبلد صنعها قبل التأكيد. أرسل رقم القطعة أو صورتها على واتساب ${wa}. ولمقارنة الموردين راجع [كيف تختار مورّد قطع غيار مضخات الخرسانة](/guides/choose-spare-parts-supplier-riyadh/).`, // In your message say whether you need the machine maker's own part or a compatible alternative is enough, and check the part's brand and country of manufacture in the reply before confirming. Send the part number or a photo on WhatsApp. To compare suppliers, see how to choose a supplier.
              en: `All the parts we sell are original. With any other supplier, say in your message whether you need the machine maker's own part or whether a compatible alternative is enough, and check the part's brand and country of manufacture in the reply before you confirm. Send the part number or a photo on WhatsApp at ${wa}. To compare suppliers, see [how to choose a supplier](/guides/choose-spare-parts-supplier-riyadh/).`,
            },
          },
        ],
      },
    ],
    codes: ["201010-085", "201010-102", "201010-007", "201010-644", "201010-300"],
    cats: ["wear", "seals", "filters", "hoses"],
    faq: [
      {
        q: { ar: "هل القطعة البديلة مثل الأصلية؟", /* Is an alternative part as good as the original? */ en: "Is an alternative part as good as the original?" },
        a: {
          ar: "يختلف ذلك بالقطعة والمصنّع. في قطع التآكل قارن المادة والصلادة، وفي الأجزاء الهيدروليكية الداخلية الأصلي أضمن عادةً.", // It depends on the part and the maker. For wear parts compare material and hardness; for internal hydraulic parts the original is usually the safer choice.
          en: "It depends on the part and the maker. For wear parts compare material and hardness; for internal hydraulic parts the original is usually the safer choice.",
        },
      },
      {
        q: { ar: "كيف أفرّق بين القطعة الأصلية والبديلة؟", /* How do I tell an original part from an alternative one? */ en: "How do I tell an original part from an alternative one?" },
        a: {
          ar: "الأصلية تحمل رقم الشركة المصنّعة للآلة وتغليفها. إذا كنت غير متأكد فاسأل البائع صراحةً عن مصدر القطعة.", // The original carries the machine maker's number and packaging. If you are unsure, ask the seller directly where the part comes from.
          en: "An original part carries the machine maker's number and packaging. If you are unsure, ask the seller directly where the part comes from.",
        },
      },
      {
        q: { ar: "ماذا تعني كلمة OEM؟", /* What does OEM mean? */ en: "What does OEM mean?" },
        a: {
          ar: "قطعة تصنعها الشركة المصنّعة للآلة أو تصنع لها، وتحمل رقمها المرجعي.", // A part made by, or for, the machine maker and carrying the maker's reference number.
          en: "A part made by, or for, the machine maker and carrying the maker's reference number.",
        },
      },
      {
        q: { ar: "هل القطع التي تبيعونها أصلية؟", /* Are the parts you sell original? */ en: "Are the parts you sell original?" },
        a: {
          ar: "نعم، جميع القطع التي نبيعها أصلية. أرسل رقم القطعة أو صورتها على واتساب لنرد عليك بالسعر والتوفر.", // Yes, all the parts we sell are original. Send the part number or a photo on WhatsApp and we reply with the price and availability.
          en: "Yes, all the parts we sell are original. Send the part number or a photo on WhatsApp and we reply with the price and availability.",
        },
      },
      {
        q: { ar: "ماذا أتأكد منه في قطعة التآكل قبل الشراء؟", /* What should I check on a wear part before buying? */ en: "What should I check on a wear part before buying?" },
        a: {
          ar: "المادة والصلادة، إضافةً إلى رقم القطعة والمقاسات، لأن صلادة المعدن هي التي تحدد عمر القطعة.", // The material and hardness, as well as the part number and dimensions, because the hardness of the metal sets the life of the part.
          en: "The material and hardness, as well as the part number and dimensions, because the hardness of the metal sets the life of the part.",
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "how-to-order",
    date: "2026-11-06",
    updated: "2026-12-03",
    cluster: "buying",
    title: {
      ar: "كيف تطلب قطع الغيار من بيت المنتج في الرياض", // How to order spare parts from Product House in Riyadh
      en: "How to Order Spare Parts from Product House in Riyadh",
    },
    desc: {
      ar: "خطوات طلب قطع غيار معدات ثقيلة من مؤسسة بيت المنتج للتجارة في الرياض: السعر على واتساب، التوصيل، أوقات الدوام والموقع.", // Steps to order heavy equipment spare parts from Product House Trading Est. in Riyadh: price on WhatsApp, delivery, opening hours and location.
      en: "How to order heavy equipment spare parts from Product House Trading Est. in Riyadh: price on WhatsApp, delivery, opening hours and location.",
    },
    answer: {
      ar: 'أرسل رقم القطعة أو صورتها إلى واتساب 0592112782، فنرد بالسعر والتوفر. الأسعار غير معروضة على الموقع. نوفّر التوصيل داخل الرياض وخارجها، والمحل في الصناعية القديمة بالعويدة من 8 صباحًا إلى 7 مساءً والجمعة إجازة.',
      en: 'Send the part number or a photo on WhatsApp at 059 211 2782 and we reply with the price and availability. Prices are not shown on the site. We deliver inside and outside Riyadh; the shop is in the Old Industrial Area, Al Owaidah, open 8 AM to 7 PM, closed Friday.',
    },
    intro: {
      ar: "لا نعرض الأسعار على الموقع، ونرد بالسعر عند الطلب. هذه خطوات الطلب من أول رسالة إلى استلام القطعة.", // We do not show prices on the site; we reply with the price on request. These are the steps from your first message to receiving the part.
      en: "We do not publish prices on the site; we reply with the price on request. These are the steps from your first message to receiving the part.",
    },
    counter: {
      ar: "الطلبات تمشي بسلاسة أكثر عندما تصلنا بصورة للقطعة ولوحة بيانات الآلة. أرسلهما على واتساب ونرد عليك بالسعر والتوفر. وإذا احتجت عدة قطع فاستخدم قائمة طلب السعر في الموقع وأرسلها كلها في رسالة واحدة. وإذا لم تكن القطعة عندنا فنحن نوفّرها، ومدة ذلك تختلف حسب القطعة ونذكرها لك في ردنا.", // Orders go more smoothly when they reach us with a photo of the part and the machine's data plate. Send both on WhatsApp and we reply with the price and availability. If you need several parts, use the price-request list on the site and send them all in one message. And if the part is not with us, we source it; how long that takes differs by part and we state it in our reply.
      en: "Orders go smoothest when they arrive with a photo of the part and the machine's data plate. Send both on WhatsApp and we reply with price and availability. If you need several parts, use the price-request list on the site and send them in one message. If we don't have the part, we source it; how long that takes depends on the part, and we say so in our reply.",
    },
    sections: [
      {
        h: { ar: "خطوات الطلب", /* Steps to order */ en: "Steps to order" },
        body: [
          {
            ol: [
              {
                ar: "ابحث في [الكتالوج](/catalog/) بالاسم أو بالرقم، أو اختر آلتك من صفحة [الآلات والعلامات](/machines/). إن لم تجد القطعة فصوّرها فقط. وراجع [كيف تعرف رقم القطعة](/guides/find-part-number/).", // Search the catalogue by name or number, or pick your machine on the Machines page. If you cannot find the part, just photograph it.
                en: "Search the [catalogue](/catalog/) by name or number, or pick your machine on the [Machines and brands](/machines/) page. If you cannot find the part, just photograph it. See also [how to find the part number](/guides/find-part-number/).",
              },
              {
                ar: `أرسل رقم القطعة أو صورتها على واتساب ${wa}. يمكنك أيضًا تجميع عدة قطع في [قائمة طلب السعر](/quote/) على الموقع وإرسالها برسالة واحدة.`, // Send the part number or a photo on WhatsApp. You can also collect several parts in the price-request list on the site and send them in one message.
                en: `Send the part number or a photo on WhatsApp at ${wa}. You can also collect several parts in the [price-request list](/quote/) on the site and send them in one message.`,
              },
              {
                ar: "نرد عليك بالسعر والتوفر.", // We reply with the price and availability.
                en: "We reply with the price and availability.",
              },
              {
                ar: "تؤكد الطلب ونتفق على الاستلام من المحل أو التوصيل.", // You confirm the order and we agree on collection from the shop or delivery.
                en: "You confirm the order and we agree on collection from the shop or delivery.",
              },
            ],
          },
        ],
      },
      {
        h: { ar: "ملخص سريع", /* At a glance */ en: "At a glance" },
        body: [
          {
            table: {
              head: [{ ar: "البند", /* Item */ en: "Item" }, { ar: "التفاصيل", /* Detail */ en: "Detail" }],
              rows: [
                [{ ar: "السعر", /* Price */ en: "Price" }, { ar: "عند الطلب. أرسل رقم القطعة أو صورتها على واتساب.", /* On request. Send the part number or a photo on WhatsApp. */ en: "On request. Send the part number or a photo on WhatsApp." }],
                [{ ar: "الحد الأدنى للطلب", /* Minimum order */ en: "Minimum order" }, { ar: "لا يوجد", /* None */ en: "None" }],
                [{ ar: "طرق الدفع", /* Payment */ en: "Payment" }, { ar: "جميع طرق الدفع", /* All payment methods */ en: "All payment methods" }],
                [{ ar: "الفاتورة", /* Invoice */ en: "Invoice" }, { ar: "فاتورة ضريبية", /* VAT invoice */ en: "VAT invoice" }],
                [{ ar: "قطعة لا تناسب آلتك", /* A part that does not fit your machine */ en: "A part that does not fit your machine" }, { ar: "إرجاع أو استبدال", /* Return or exchange */ en: "Return or exchange" }],
                [{ ar: "قطعة غير موجودة في الكتالوج", /* A part that is not in the catalogue */ en: "A part that is not in the catalogue" }, { ar: "نوفّرها، والمدة تختلف حسب القطعة", /* We source it; the time depends on the part */ en: "We source it; the time depends on the part" }],
                [{ ar: "التوصيل", /* Delivery */ en: "Delivery" }, { ar: "داخل الرياض وخارجها. التكلفة والمدة تختلف حسب المدينة والقطعة، ونؤكدها لك على واتساب.", /* Inside and outside Riyadh. Cost and time depend on the city and the part, and we confirm them on WhatsApp. */ en: "Inside and outside Riyadh. Cost and time depend on the city and the part, and we confirm them on WhatsApp." }],
                [{ ar: "الاستلام من المحل", /* Collection from the shop */ en: "Collection from the shop" }, { ar: `${SITE.address.ar}. ${SITE.hours.ar}.`, /* ${SITE.address.en}. ${SITE.hours.en}. */ en: `${SITE.address.en}. ${SITE.hours.en}.` }],
              ],
            },
          },
        ],
      },
      {
        h: { ar: "التوصيل", /* Delivery */ en: "Delivery" },
        body: [
          {
            p: {
              ar: "نوفّر التوصيل داخل الرياض وخارجها. اكتب لنا المدينة على واتساب لنؤكد لك الطريقة. التكلفة والمدة تختلف حسب المدينة والقطعة، ونؤكدها لك قبل التوصيل.", // We deliver inside and outside Riyadh. Tell us the city on WhatsApp and we confirm how. Cost and time depend on the city and the part, and we confirm them with you before delivery.
              en: "We deliver inside and outside Riyadh. Tell us your city on WhatsApp and we confirm how. Delivery cost and time depend on the city and the part, and we confirm them with you before delivery.",
            },
          },
        ],
      },
      {
        h: { ar: "الموقع وأوقات الدوام", /* Location and opening hours */ en: "Location and opening hours" },
        body: [
          {
            ul: [
              { ar: `العنوان: ${SITE.address.ar}.`, /* Address */ en: `Address: ${SITE.address.en}.` },
              { ar: `الدوام: ${SITE.hours.ar}.`, /* Opening hours */ en: `Opening hours: ${SITE.hours.en}.` },
              { ar: `الهاتف وواتساب: ${wa}.`, /* Phone and WhatsApp */ en: `Phone and WhatsApp: ${wa}.` },
            ],
          },
        ],
      },
      {
        h: { ar: "بيانات المؤسسة", /* Business details */ en: "Business details" },
        body: [
          {
            p: {
              ar: `مؤسسة بيت المنتج للتجارة، السجل التجاري ${SITE.cr}، الرقم الضريبي ${SITE.vat}.`, // Product House Trading Est., commercial registration {cr}, VAT number {vat}.
              en: `Product House Trading Est., commercial registration ${SITE.cr}, VAT number ${SITE.vat}.`,
            },
          },
          {
            p: {
              ar: "نخدم المقاولين ومحطات الخرسانة وشركات التأجير والورش والميكانيكيين.", // We serve contractors, concrete plants, rental companies, workshops and mechanics.
              en: "We serve contractors, concrete plants, rental companies, workshops and mechanics.",
            },
          },
          {
            p: {
              ar: "للضمان والإرجاع والدفع والفواتير راجع [الأسئلة الشائعة](/faq/). وللموقع على الخريطة راجع صفحة [التواصل](/contact/).", // For warranty, returns, payment and invoices, see the [frequently asked questions](/faq/). For the map and directions, see the [contact page](/contact/).
              en: "For warranty, returns, payment and invoices, see the [frequently asked questions](/faq/). For the map and directions, see the [contact page](/contact/).",
            },
          },
        ],
      },
    ],
    codes: ["201010-064", "201010-100", "201010-132"],
    cats: ["wear", "seals", "pipes", "filters"],
    faq: [
      {
        q: { ar: "كيف أعرف سعر القطعة؟", /* How do I find out the price of a part? */ en: "How do I get the price of a part?" },
        a: {
          ar: `الأسعار عند الطلب. أرسل رقم القطعة أو صورتها على واتساب ${wa}، ونرد عليك بالسعر والتوفر.`,
          en: `Prices are given on request. Send the part number or a photo on WhatsApp at ${wa} and we reply with the price and availability.`,
        },
      },
      {
        q: { ar: "هل توصّلون خارج الرياض؟", /* Do you deliver outside Riyadh? */ en: "Do you deliver outside Riyadh?" },
        a: {
          ar: "نعم، نوفّر التوصيل داخل الرياض وخارجها. اكتب لنا المدينة على واتساب لنؤكد لك الطريقة.",
          en: "Yes, we deliver inside and outside Riyadh. Tell us your city on WhatsApp and we confirm how.",
        },
      },
      {
        q: { ar: "هل يوجد حد أدنى للطلب؟", /* Is there a minimum order? */ en: "Is there a minimum order?" },
        a: {
          ar: "لا، لا يوجد حد أدنى للطلب.", // No, there is no minimum order.
          en: "No, there is no minimum order.",
        },
      },
      {
        q: { ar: "هل تجلبون قطعة غير موجودة في الكتالوج؟", /* Can you get a part that is not in the catalogue? */ en: "Can you get a part that is not in the catalogue?" },
        a: {
          ar: "نعم، نوفّر قطعًا غير موجودة في الكتالوج. المدة تختلف حسب القطعة، فأرسل لنا رقمها أو صورتها على واتساب.", // Yes, we source parts that are not in the catalogue. The time depends on the part, so send us its number or a photo on WhatsApp.
          en: "Yes, we source parts that are not in the catalogue. The time depends on the part, so send us its number or a photo on WhatsApp.",
        },
      },
      {
        q: { ar: "هل أقدر أرجّع القطعة أو أبدّلها إذا لم تناسب؟", /* Can I return or exchange a part if it does not fit? */ en: "Can I return or exchange a part if it does not fit?" },
        a: {
          ar: "نعم، يمكنك إرجاع القطعة أو استبدالها إذا لم تناسب آلتك.", // Yes, you can return or exchange the part if it does not fit your machine.
          en: "Yes, you can return or exchange the part if it does not fit your machine.",
        },
      },
      {
        q: { ar: "ما طرق الدفع، وهل تصدرون فاتورة ضريبية؟", /* Which payment methods do you accept, and do you issue VAT invoices? */ en: "Which payment methods do you accept, and do you issue VAT invoices?" },
        a: {
          ar: "نقبل جميع طرق الدفع، ونصدر فاتورة ضريبية.", // We accept all payment methods, and we issue a VAT invoice.
          en: "We accept all payment methods, and we issue a VAT invoice.",
        },
      },
    ],
  },
];

/** Every article, in the order shown on the Blog page (grouped by cluster there). New articles live in their own files. */
export const GUIDES: Guide[] = [...BASE_GUIDES, ...PUMP_GUIDES, ...MIXER_GUIDES, ...BRAND_GUIDES];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
