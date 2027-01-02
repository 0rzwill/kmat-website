import { mkdir, readFile, writeFile } from "node:fs/promises";
import { rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ORIGIN = "https://www.kmatvision.com";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TODAY = "2027-01-02";

const products = [
  {
    slug: "optical-color-sorter",
    path: "/products/optical-color-sorter/",
    title: "AI Optical & Color Sorter Machine | KMAT",
    description:
      "Explore KMAT AI optical sorters and color sorter machines for food and industrial materials. Remove defects and foreign matter on the production line.",
    h1: "AI Optical & Color Sorter Machines",
    shortTitle: "AI Optical & Color Sorter",
    summary:
      "Belt-fed vision sorters for foreign-material removal, defect rejection and quality grading across food and industrial materials.",
    eyebrow: "Optical sorting equipment",
    image: "/assets/korea/hero_shot_white.jpg",
    imageAlt: "KMAT AI optical and color sorter machine",
    lede:
      "KMAT designs and manufactures belt-fed AI optical sorters that combine continuous vision capture, real-time classification and air ejection on the production line.",
    highlights: [
      ["Material-matched vision", "Camera, lighting and viewing positions are selected around the product, defect type and line layout."],
      ["Real-time classification", "The trained model identifies defects and foreign matter as material moves continuously through the viewing zone."],
      ["Configurable outputs", "Ejection and grading lanes are set up for the separation needed by your quality standard."],
    ],
    intro: [
      "An optical color sorter does more than compare surface color. It combines imaging, lighting and trained AI models to recognise foreign material, discoloration, shape defects and out-of-grade pieces. KMAT configures the machine around the material, the required separation and the production environment.",
      "The range covers light and corrosive-material lines, multi-view belt sorting, piece grading, multi-function separation and dedicated meat-floss handling. Each configuration is based on the product to be sorted and the result the line must achieve.",
    ],
    sections: [
      {
        id: "applications",
        title: "Materials and sorting tasks",
        paragraphs: [
          "KMAT optical sorters are used for dehydrated vegetables and fruits, nuts, seeds, coffee, tea and herbs, nori and laver, pickled and fresh-cut produce, meat, seafood, pet food, confectionery, recycled glass and plastic, battery materials, catalysts, metal fasteners and mineral granules.",
          "The task can be foreign-material removal, rejection of defective or off-color product, grading into quality classes, or a combination of all three. A material outside the published list can be reviewed from representative samples.",
        ],
      },
      {
        id: "selection",
        title: "How a machine is configured",
        paragraphs: [
          "Machine selection starts with the material and the target outputs. Important considerations include piece size and shape, whether the product is wet, oily, frozen or fragile, the type and scale of the defects, and how many output categories the line needs.",
          "The working environment also matters. Stainless and corrosion-conscious builds are available where acidic residues, washdown or aggressive material affect equipment selection. KMAT reviews all of these factors before proposing a model and lane layout.",
        ],
        bullets: [
          "Representative conforming product and each defect or foreign-material class",
          "Expected output categories and the priority between purity and product retention",
          "Material condition, handling before the sorter and available line layout",
          "Destination, power, compressed-air and maintenance requirements for the final site",
        ],
      },
      {
        id: "how-it-works",
        title: "Vision capture, AI identification and separation",
        paragraphs: [
          "Material is presented to the viewing zone on a belt or plate line. Continuous imaging captures each item while the AI model matches it to the approved classes. The control system then signals the ejection or grading stage.",
          "KMAT does not publish a single accuracy figure for every product because results depend on the material, defect definition, presentation and rejection settings. Final configuration is validated against sample material instead of relying on a generic specification.",
        ],
      },
      {
        id: "grading-standard",
        title: "A grading standard built from your samples",
        paragraphs: [
          "For each project, quality requirements are turned into repeatable definitions. Conforming product is kept on the line while each foreign-material and out-of-grade class is identified by samples and decision thresholds.",
          "The agreed rules are then locked into the vision system and checked during trial running. This gives the operator a documented basis for sorting rather than a loosely described color threshold.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between an optical sorter and a color sorter?",
        a: "The terms overlap in industrial use. A color sorter separates product by color and appearance, while an AI optical sorter can also evaluate defects, shape, foreign material and quality classes using multiple image features. KMAT configures both functions on the same platform where the material requires it.",
      },
      {
        q: "Can KMAT sort a material that is not listed on the website?",
        a: "Yes, new materials can be reviewed from representative samples. KMAT combines conforming product and typical rejects with every important defect or foreign-material class so the application and model can be assessed.",
      },
      {
        q: "How do I choose between KMD, KMF, KMHT, KMT and KMZ-RS?",
        a: "The choice depends on the material and separation task. KMD covers light or corrosive loose material, KMF provides multi-view belt sorting, KMHT is configured for piece grading, KMT handles configurable multi-output sorting and KMZ-RS is set up for meat floss and fine fragmented product.",
      },
      {
        q: "Is a fixed sorting accuracy guaranteed for every product?",
        a: "No single figure applies to every application. Defect definition, material presentation, feed rate and rejection settings all affect results, so the proposed configuration is checked against the customer's own samples and acceptance criteria.",
      },
    ],
    related: [
      "kmd-light-material-sorter",
      "kmf-multiview-belt-sorter",
      "applications/dehydrated-vegetables",
      "applications/glass-and-plastic-recycling",
    ],
  },
  {
    slug: "kmd-light-material-sorter",
    path: "/products/kmd-light-material-sorter/",
    title: "KMD Light-Material Optical Sorter | KMAT",
    description:
      "KMD Series belt-fed optical sorter for light, loose product, including dehydrated vegetables, nuts, tea, herbs and pickled materials.",
    h1: "KMD Series Light-Material Optical Sorter",
    shortTitle: "KMD Light-Material Sorter",
    summary: "Belt-fed optical sorting for light, loose product such as dried vegetables, nuts, tea, herbs and fragmented foods.",
    eyebrow: "KMD Series",
    image: "/assets/lines/kmd-light.png",
    imageAlt: "KMD light-material optical sorter",
    lede:
      "A belt-fed optical sorter for light, loose product where the line must remove foreign matter, reject defects or separate product by quality.",
    highlights: [
      ["Light, loose product", "Designed around the presentation needs of dry, small or low-density material moving on a belt."],
      ["Foreign-material focus", "Configured to identify hair, string, plastic, insects, shells, fibers and other contaminants relevant to the product."],
      ["Flexible quality classes", "Decision rules are built from approved samples and the customer's grade definitions."],
    ],
    intro: [
      "The KMD Series is KMAT's light-material line. It brings vision capture, AI classification and ejection together in a belt-fed machine for loose product that may be small, fragile, dry or irregular in shape.",
      "Typical work includes dried vegetables and fruits, nuts and kernels, tea and herbal flowers, granulated food and other fragmented materials. Selection is based on representative samples because product size, surface condition and defect contrast directly affect configuration.",
    ],
    sections: [
      {
        id: "tasks",
        title: "Typical sorting tasks",
        paragraphs: [
          "KMD sorters can be set up to reject foreign material, remove discolored or damaged pieces, or grade conforming product into defined quality classes. Multiple detection classes can be combined within one line.",
        ],
        bullets: [
          "Scallion, carrot, garlic, chili, spinach and other dehydrated pieces",
          "Walnut kernels, peanuts, coffee beans, seeds and selected grains",
          "Green tea, white tea, jasmine, chrysanthemum and other dried flowers",
          "Pickled pieces, crumbs and other loose, small or fragmented food",
        ],
      },
      {
        id: "sample-review",
        title: "Defining the sorting job from real samples",
        paragraphs: [
          "We ask for conforming product and examples of every important reject. The classes may include foreign objects, color defects, burnt or clumped pieces, broken or misshapen product and mixed material.",
          "After reviewing the samples, KMAT proposes the viewing arrangement and separation logic. The final rule set is validated on the actual material rather than described only by generic pass/fail wording.",
        ],
      },
      {
        id: "operation",
        title: "On-line operation and production support",
        paragraphs: [
          "Product passes continuously through the viewing zone and the accepted material keeps flowing while selected rejects are removed. The line layout, feed presentation and output categories are agreed before commissioning.",
          "KMAT supports installation, operator guidance and maintenance, and provides export packing for ocean or multimodal shipment. Site preparation can also include sample training and clear grade definitions.",
        ],
      },
    ],
    faqs: [
      {
        q: "What type of material is the KMD light-material sorter designed for?",
        a: "It is intended for light, loose product handled on a belt, including many dried vegetables, nuts, tea leaves, herbal flowers and fragmented food materials.",
      },
      {
        q: "Can the KMD separate more than good and bad product?",
        a: "Yes. The sorting and ejection setup can be discussed around the quality classes you need, such as foreign material, a major defect class and conforming product.",
      },
      {
        q: "How do I know whether the KMD or another series is suitable?",
        a: "Start with representative samples and the output categories required by the line. KMAT uses those details to compare KMD with KMF, KMHT, KMT or another configuration.",
      },
    ],
    related: [
      "kmd-corrosive-material-sorter",
      "optical-color-sorter",
      "applications/dehydrated-vegetables",
      "applications/tea-and-herbs",
    ],
  },
  {
    slug: "kmd-corrosive-material-sorter",
    path: "/products/kmd-corrosive-material-sorter/",
    title: "KMD Corrosive-Material Optical Sorter | KMAT",
    description:
      "KMD corrosive-material optical sorter with a stainless build for acidic, aggressive or washed materials in food and industrial sorting.",
    h1: "KMD Series Corrosive-Material Optical Sorter",
    shortTitle: "KMD Corrosive-Material Sorter",
    summary: "A stainless-built KMD configuration for acidic, aggressive, wet or corrosion-sensitive sorting environments.",
    eyebrow: "KMD Series",
    image: "/assets/lines/kmd-corrosive.png",
    imageAlt: "KMD optical sorter for corrosive or aggressive materials",
    lede:
      "A stainless-built optical sorter for acidic, aggressive or corrosion-sensitive material where the machine surface and surrounding equipment must suit the process environment.",
    highlights: [
      ["Stainless construction", "A corrosion-conscious build for applications where ordinary equipment finishes are unsuitable."],
      ["Wet and aggressive product", "Configured for material such as washed or pickled product, recycled plastics, glass and selected industrial granules."],
      ["Application-led layout", "Feed, viewing, ejection and discharge details are reviewed around the material and site requirements."],
    ],
    intro: [
      "KMAT's KMD corrosive-material configuration is intended for applications where acidic residue, moisture, salts or aggressive product contact make material selection and surface protection part of the sorting decision.",
      "It shares the belt-fed AI vision and ejection approach of the KMD range, with a stainless build suited to more demanding product environments. Exact contact materials, seals and washdown requirements should be confirmed during engineering review.",
    ],
    sections: [
      {
        id: "suitable-processes",
        title: "Where a corrosion-conscious build matters",
        paragraphs: [
          "Corrosive and aggressive materials can appear in food plants as well as recycling and industrial processes. The correct configuration depends on the material, residue, cleaning method and surroundings, not on one universal specification.",
        ],
        bullets: [
          "Washed, pickled or salted food pieces and residues",
          "Recycled plastic flakes, granules and other polymer streams",
          "Glass cullet and selected mineral or abrasive material",
          "Catalyst, battery-material and other dry or lightly damp industrial feeds",
        ],
      },
      {
        id: "engineering-review",
        title: "Confirm the environment before build",
        paragraphs: [
          "A project review should identify what the product contains, whether it is wet, what cleaning agents are used, and where spray or dust will collect. KMAT can then confirm the appropriate stainless finish and component protection.",
          "Where a process involves corrosive vapors or washdown outside the machine's intended operating conditions, those details should be disclosed before quotation so the protection strategy can be reviewed.",
        ],
      },
      {
        id: "sorting-capability",
        title: "AI sorting with industrial material handling",
        paragraphs: [
          "The machine is configured for foreign-material detection, defect rejection or quality grading in the same way as other KMD applications. Camera position, lighting and output lanes are chosen around the specific product.",
          "KMAT supports sample review, model definition, trial validation, export packing and on-site commissioning so the deliverable includes the sorting rule and line setup, not only hardware.",
        ],
      },
    ],
    faqs: [
      {
        q: "What makes this KMD configuration different?",
        a: "It uses a stainless build for acidic or aggressive product and process environments. The exact contact parts, seals and finish are confirmed against the application before order.",
      },
      {
        q: "Can it sort recycled glass or plastic?",
        a: "Yes. Glass cullet, waste glass, plastic flakes and plastic granules are representative applications. Feed condition and target output purity determine the final configuration.",
      },
      {
        q: "What do I need to tell KMAT about the process environment?",
        a: "Describe the material, moisture or chemical residues, cleaning method, temperature and any washdown or dust conditions. Representative samples and site photos help the engineering review.",
      },
    ],
    related: [
      "kmd-light-material-sorter",
      "optical-color-sorter",
      "applications/glass-and-plastic-recycling",
      "applications/industrial-materials",
    ],
  },
  {
    slug: "kmf-multiview-belt-sorter",
    path: "/products/kmf-multiview-belt-sorter/",
    title: "KMF Multi-View Belt Optical Sorter | KMAT",
    description:
      "KMF multi-view belt sorter uses top and bottom vision for meat, frozen products, fragmented material, gummies and other shaped food.",
    h1: "KMF Series Multi-View Belt Optical Sorter",
    shortTitle: "KMF Multi-View Belt Sorter",
    summary: "Top-and-bottom belt vision for meat, frozen and fragmented product, formed foods and other items that require multi-angle inspection.",
    eyebrow: "KMF Series",
    image: "/assets/lines/kmf-hero.png",
    imageAlt: "KMF multi-view belt optical sorter",
    lede:
      "A multi-view belt sorter that examines product from more than one side to detect defects and foreign objects that may not be visible from above.",
    highlights: [
      ["Multi-angle vision", "Top and bottom inspection is used to expose surfaces that a single-sided belt view would miss."],
      ["Meat and frozen product", "Configured for diced meat, shreds, nuggets, pellets and frozen or freeze-dried pieces."],
      ["Formed and fragmented foods", "Also suited to gummies, confectionery and irregular pieces where shape, color and foreign matter matter together."],
    ],
    intro: [
      "A single overhead camera cannot always see contamination or defects on the underside of a piece. The KMF multi-view belt sorter addresses that limitation by inspecting material from more than one viewing position as it moves through the machine.",
      "The layout is especially relevant to meat, poultry, seafood, frozen pet-food ingredients, formed confections and fragmented products. The final camera and lighting arrangement is chosen after reviewing the product and the reject classes.",
    ],
    sections: [
      {
        id: "multi-view",
        title: "Why multi-view inspection matters",
        paragraphs: [
          "Foreign material can sit under a meat cube, inside a folded piece or on the side of a shaped gummy. A top-only image can miss those cases or produce a low-contrast view.",
          "Multiple views create more evidence for the model. KMAT selects the viewing positions and illumination to reveal the defects, color differences and contaminants that matter for the line.",
        ],
      },
      {
        id: "applications",
        title: "Typical materials",
        paragraphs: [
          "The KMF series is used where pieces are shaped, layered, frozen or broken and where more than one face must be assessed. It is not limited to a single food category.",
        ],
        bullets: [
          "Diced chicken, duck, beef and other meat pieces",
          "Chicken shreds, meat floss, crumbs and fragmented product",
          "Frozen meatballs, fish balls, crab sticks and prepared seafood",
          "Diced and freeze-dried pet-food ingredients",
          "Gummies and other formed confectionery products",
        ],
      },
      {
        id: "workflow",
        title: "From material trial to production line",
        paragraphs: [
          "For a multi-view project, KMAT first reviews the product, defect examples and feed presentation. This determines the view positions and the classes the model must recognise.",
          "The approved setup is checked on real material before shipment. Installation, commissioning and operator guidance are then planned around the customer's line and maintenance routine.",
        ],
      },
    ],
    faqs: [
      {
        q: "When is a multi-view sorter better than a single-view color sorter?",
        a: "Multi-view sorting is useful when defects or foreign material can appear on more than one side of the product, or when the underside contains visual evidence needed for an accurate decision.",
      },
      {
        q: "Can the KMF sort frozen or freeze-dried food?",
        a: "Yes. Frozen and freeze-dried pieces, including pet-food ingredients, are representative applications. Feed condition and piece shape should be reviewed during selection.",
      },
      {
        q: "Does the machine support custom defect classes?",
        a: "Yes. The defect and foreign-material classes are defined from customer samples and the target quality standard before the operating model is approved.",
      },
    ],
    related: [
      "optical-color-sorter",
      "kmz-rs-meat-floss-sorter",
      "applications/meat-seafood-pet-food",
      "applications/candy-and-confections",
    ],
  },
  {
    slug: "kmht-grader",
    path: "/products/kmht-grader/",
    title: "KMHT Piece Grader & Quality Sorting Machine | KMAT",
    description:
      "KMHT is a compact KMAT grading machine for piece sorting by appearance, shape and quality criteria configured with the customer.",
    h1: "KMHT Series Piece Grading Machine",
    shortTitle: "KMHT Piece Grader",
    summary: "A compact grading machine that separates pieces against custom quality criteria instead of using only a simple pass-or-reject rule.",
    eyebrow: "KMHT Series",
    image: "/assets/lines/kmht-grader.png",
    imageAlt: "KMHT piece grading machine",
    lede:
      "A compact grading machine for piece sorting, configured around the visual characteristics and quality classes that define your product.",
    highlights: [
      ["Quality grading", "Conforming product can be separated into agreed grades instead of sending every acceptable piece to one outlet."],
      ["Visual criteria", "Color, appearance, surface condition and shape characteristics can be combined in the grading definition."],
      ["Compact line integration", "A focused grading format for producers who need piece-by-piece classification within an existing process."],
    ],
    intro: [
      "Not every sorting problem is about removing waste. Many lines need to preserve value by dividing conforming product into different quality levels. The KMHT Series is KMAT's compact grading machine for this task.",
      "A grading project starts with the customer's customer specification or quality standard. Samples are then used to define each class and the visual characteristics that lead a piece to one grade or another.",
    ],
    sections: [
      {
        id: "grading-task",
        title: "From pass/fail to defined quality classes",
        paragraphs: [
          "The KMHT can be considered when the line needs to distinguish several acceptable grades as well as reject material. Examples include color uniformity, surface appearance, shape regularity and the presence of smaller blemishes.",
          "The exact classes must be agreed because a length or color threshold that makes one piece premium may be normal in another target market. KMAT uses samples and agreed reference images rather than inventing a universal grade.",
        ],
      },
      {
        id: "standard",
        title: "Build a repeatable grading standard",
        paragraphs: [
          "KMAT turns the quality requirement into a class definition sheet. Each class receives sample references and a threshold, and the decision rules are locked into the vision system.",
          "A trial run checks the approved standard against the real product and confirms the output lanes. This is particularly important when adjacent grades sit close to each other in appearance.",
        ],
      },
      {
        id: "applications",
        title: "Possible grading applications",
        paragraphs: [
          "The machine is not restricted to one food category. It can be evaluated for small processed foods, dried pieces, nuts and kernels, confectionery and other uniformly presented items where visual grading creates commercial value.",
          "Send representative examples of every grade and every borderline condition. For some products a belt sorter or multi-view model may be more suitable, so KMAT confirms the final format after reviewing the material.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between a grader and a sorter?",
        a: "A sorter typically removes rejects or separates selected defects. A grader can divide conforming product into multiple quality classes according to a more detailed visual standard. Many KMAT machines can perform both functions depending on configuration.",
      },
      {
        q: "Can the grading standard be changed later?",
        a: "The grading rules are built from agreed samples and reference criteria. Later changes should be treated as a controlled update and validated on material before production release.",
      },
      {
        q: "What samples are needed for a grading assessment?",
        a: "Provide representative conforming product from each intended grade, plus borderline examples and any material that should be rejected. Include enough pieces to reflect normal variation.",
      },
    ],
    related: [
      "optical-color-sorter",
      "applications/nuts-seeds-coffee",
      "applications/candy-and-confections",
      "applications/dehydrated-vegetables",
    ],
  },
  {
    slug: "kmt-multi-function-sorter",
    path: "/products/kmt-multi-function-sorter/",
    title: "KMT Multi-Function Optical Sorting Machine | KMAT",
    description:
      "KMT multi-function sorter offers configurable ejection and grading lanes for multi-category AI sorting of food and industrial materials.",
    h1: "KMT Series Multi-Function Optical Sorter",
    shortTitle: "KMT Multi-Function Sorter",
    summary: "A configurable sorter for projects that combine several defect classes, quality grades or output categories in one machine.",
    eyebrow: "KMT Series",
    image: "/assets/lines/kmt-multi.png",
    imageAlt: "KMT multi-function optical sorter",
    lede:
      "A configurable platform for applications that need more than a single accept-or-reject decision, with ejection and grading lanes arranged around the product.",
    highlights: [
      ["Multiple output lanes", "Material can be divided into several categories instead of being limited to good product and one reject stream."],
      ["Configurable platform", "The line layout is adapted to different food and industrial sorting tasks rather than fixed to one commodity."],
      ["Combined detection classes", "Foreign material, appearance defects and quality differences can be handled in the same sorting workflow."],
    ],
    intro: [
      "Real production lines often produce more than two useful streams. Foreign material may need one outlet, one grade of defect another, and differing quality grades separate outputs. The KMT multi-function sorter is configured for this kind of flexibility.",
      "The correct lane arrangement is determined by the material, the number of required classes, the value of recovering borderline product and the layout available beside the line.",
    ],
    sections: [
      {
        id: "configuration",
        title: "Configured around the output map",
        paragraphs: [
          "Before machine selection, define every stream you want to collect. A project may require reject streams for foreign material and severe defects, plus one or more conforming quality grades.",
          "KMAT then reviews whether the product is better presented on a standard belt, multi-view belt or another feeding arrangement, and how ejection and grading lanes should be arranged.",
        ],
      },
      {
        id: "materials",
        title: "Broad material coverage",
        paragraphs: [
          "The KMT platform can be considered for food pieces, pickled and fresh-cut produce, nuts, coffee and grains, confectionery and selected industrial granulates. Every application still requires sample validation.",
        ],
        bullets: [
          "Multi-grade food and ingredient sorting",
          "Separation of several defect or foreign-material categories",
          "Recovery of a lower-grade stream that would otherwise be rejected",
          "Industrial granules and recycled materials with several output classes",
        ],
      },
      {
        id: "commissioning",
        title: "Validation before the rules go live",
        paragraphs: [
          "Each class is defined with samples and reference thresholds. During validation, the outputs are checked against those definitions and the trade-off between accepted product and residual contamination is reviewed.",
          "Once approved, the rules and lane assignment are documented for operators. KMAT then supports installation, commissioning, training and maintenance of the installed line.",
        ],
      },
    ],
    faqs: [
      {
        q: "When do I need a multi-function sorter instead of a standard color sorter?",
        a: "Consider a multi-function configuration when one machine must produce several distinct streams, such as foreign material, major defects, secondary-grade product and premium product.",
      },
      {
        q: "Can output lanes be chosen for my quality grades?",
        a: "The grading and ejection arrangement is configured during project engineering. The number and meaning of output streams must be agreed before the machine layout is finalised.",
      },
      {
        q: "Can it sort both food and industrial materials?",
        a: "The platform is used across food and industrial applications, subject to a material and environment review. Stainless and corrosion-conscious options should be discussed where appropriate.",
      },
    ],
    related: [
      "optical-color-sorter",
      "applications/pickled-and-fresh-produce",
      "applications/nuts-seeds-coffee",
      "applications/industrial-materials",
    ],
  },
  {
    slug: "kmz-rs-meat-floss-sorter",
    path: "/products/kmz-rs-meat-floss-sorter/",
    title: "KMZ-RS Meat Floss Sorting Machine | KMAT",
    description:
      "KMZ-RS is a dedicated KMAT sorter for meat floss, shreds and fine fragmented product, configured to remove foreign matter and defects.",
    h1: "KMZ-RS Series Meat Floss Sorting Machine",
    shortTitle: "KMZ-RS Meat Floss Sorter",
    summary: "A dedicated sorter for meat floss, fine shreds and fragmented product where fibers, color and foreign matter must be inspected.",
    eyebrow: "KMZ-RS Series",
    image: "/assets/lines/kmz-rs.png",
    imageAlt: "KMZ-RS meat floss sorting machine",
    lede:
      "A sorting line set up for meat floss and fine fragmented product, where loose fibers and small pieces must be inspected for foreign material and quality.",
    highlights: [
      ["Fine fragmented material", "Configured around the feed and vision needs of floss, shreds and small irregular pieces."],
      ["Foreign-material inspection", "Supports rejection decisions for contaminants and abnormal pieces that are difficult to separate consistently by manual inspection."],
      ["Food-sector builds", "Designed for meat-floss processors and food plants seeking a more repeatable quality-control step."],
    ],
    intro: [
      "Meat floss, chicken shreds and similar fragmented products are light, fibrous and easily dispersed. Manual inspection struggles to keep every piece visible and to apply the same standard across shifts.",
      "The KMZ-RS Series is KMAT's dedicated configuration for meat-floss sorting. It is evaluated for beef floss, chicken floss and comparable shredded or fragmented products, with the final setup based on the customer's material and defect examples.",
    ],
    sections: [
      {
        id: "inspection",
        title: "What the line needs to separate",
        paragraphs: [
          "The project definition may include foreign material, discolored fibers, dark or burnt particles and other appearance defects. The relevance of each class depends on the recipe, process and finished-product specification.",
          "Because the product is fine and irregular, the feed presentation and viewing arrangement are important. KMAT reviews representative material before defining the rule set.",
        ],
      },
      {
        id: "line-choice",
        title: "KMZ-RS or KMF multi-view sorter?",
        paragraphs: [
          "The KMZ-RS is focused on meat floss and fine fragmented product. A KMF multi-view belt sorter may be more appropriate for diced meat, frozen pieces, fish balls, pellets or gummies where more than one face must be inspected.",
          "KMAT can compare the configurations after reviewing samples, material condition and the required reject classes.",
        ],
      },
      {
        id: "support",
        title: "Implementation and operator support",
        paragraphs: [
          "The agreed classes are checked during trial running and then locked into the vision system. KMAT supplies commissioning support, operation guidance and maintenance assistance to help the plant integrate the machine into an existing production routine.",
          "Export packing, documentation and destination requirements are confirmed in the quotation and signed contract.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which products is the KMZ-RS intended for?",
        a: "It is configured for meat floss and closely related fine, shredded or fragmented products. Representative samples should be shared before model recommendation.",
      },
      {
        q: "Can it inspect frozen diced meat as well?",
        a: "Frozen diced meat is normally reviewed against the KMF multi-view belt sorter because it requires a different feed and viewing setup. KMAT will compare both options using the project details.",
      },
      {
        q: "Can sorting rules be adjusted for different recipes?",
        a: "Rule changes should be handled as a controlled update based on approved samples. The original criteria and any revised setting should be documented for the production team.",
      },
    ],
    related: [
      "kmf-multiview-belt-sorter",
      "optical-color-sorter",
      "applications/meat-seafood-pet-food",
      "applications/dehydrated-vegetables",
    ],
  },
];

const applications = [
  {
    slug: "dehydrated-vegetables",
    path: "/applications/dehydrated-vegetables/",
    title: "AI Sorting Machines for Dehydrated Vegetables | KMAT",
    description:
      "AI optical sorting for dehydrated vegetables, dried fruit and herbs—remove foreign material, discoloration and defective pieces on the line.",
    h1: "AI Optical Sorting for Dehydrated Vegetables & Dried Foods",
    shortTitle: "Dehydrated Vegetables",
    summary: "Remove foreign material, discoloration and defective pieces from dried vegetables, fruit, herbs and mushrooms.",
    eyebrow: "Food application",
    image: "/assets/applications/prod_dehydrated.jpg",
    imageAlt: "Dehydrated vegetable samples for optical sorting",
    lede:
      "Sort dried and dehydrated pieces for foreign material, color consistency and defect classes while keeping conforming product in the accepted stream.",
    highlights: [
      ["Dried pieces", "Scallion, carrot, garlic, chili, spinach, tomato, apple, strawberry, banana, sweet potato, onion and other dried pieces."],
      ["Foreign material", "Detection can target hair, fibers, string, plastic, insects, shells and lightweight debris relevant to the product."],
      ["Quality and color", "Reject discolored, burnt, clumped, broken, misshapen or mixed pieces according to agreed criteria."],
    ],
    intro: [
      "Dehydrated vegetables and fruits arrive at the sorter in many forms: diced, sliced, flaked, shredded or fragmented. The pieces are often light and irregular, while the defects that matter include both foreign objects and visual quality differences.",
      "KMAT configures its light-material optical sorters around the specific product and grading standard. The objective may be purity, uniform color, removal of a particular defect or several outputs at once.",
    ],
    sections: [
      {
        id: "materials",
        title: "Representative materials",
        paragraphs: [
          "The application covers a wide range of dried food pieces. Existing KMAT demonstrations and project records include the products below, while other dried materials can be evaluated from samples.",
        ],
        bullets: [
          "Dried scallion, carrot slices or dice, garlic slices and chili pieces",
          "Spinach, tomato, cabbage, eggplant, onion and sweet-potato pieces",
          "Dried apple, banana and strawberry pieces",
          "Dried shiitake, morel and other mushroom products",
          "Basil, coriander and other dried herbs and seasonings",
        ],
      },
      {
        id: "defects",
        title: "Typical rejects and foreign material",
        paragraphs: [
          "The exact reject definitions depend on the product and destination specification. A typical project reviews multiple foreign-material categories alongside poor appearance and non-conforming product.",
        ],
        bullets: [
          "Hair, fibers, string, cotton thread, plastic pieces and lightweight debris",
          "Insects, shells and other contaminants relevant to the material",
          "Burnt particles, clumps, black spots and discoloration",
          "Broken, misshapen, mixed or out-of-grade pieces",
        ],
      },
      {
        id: "machine-fit",
        title: "Suitable KMAT configurations",
        paragraphs: [
          "Dehydrated pieces are commonly reviewed on the KMD light-material line. Where the project needs several quality classes or multiple defect streams, the KMT multi-function sorter may be more appropriate.",
          "If the piece must be inspected from more than one side, KMAT can assess a multi-view arrangement. Final selection always follows a sample review and line discussion.",
        ],
      },
      {
        id: "grading",
        title: "Bring your grading definition",
        paragraphs: [
          "KMAT creates a class-definition sheet from customer samples. Each foreign-material or defect class receives sample references and a threshold, and the approved rules are locked into the vision system.",
          "This is especially valuable when different customers accept different color or defect levels. The sorter can then apply the agreed standard consistently shift after shift.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can one sorter remove foreign material and grade color at the same time?",
        a: "Yes. Foreign material and visual quality classes can be combined in one sorting workflow, provided the output lanes and decision rules are defined clearly before validation.",
      },
      {
        q: "Which samples should I send for a dehydrated-vegetable assessment?",
        a: "Send enough representative good material plus examples of each foreign object, defect and borderline piece. Include product from different lots where normal variation is significant.",
      },
      {
        q: "Can a material with several colors be sorted?",
        a: "A multi-colored material can be assessed when the target quality classes are clear. The model is trained around the agreed good product and reject examples rather than a single color value.",
      },
    ],
    related: [
      "kmd-light-material-sorter",
      "kmt-multi-function-sorter",
      "applications/tea-and-herbs",
      "applications/nuts-seeds-coffee",
    ],
  },
  {
    slug: "nuts-seeds-coffee",
    path: "/applications/nuts-seeds-coffee/",
    title: "Optical Sorting for Nuts, Seeds & Coffee Beans | KMAT",
    description:
      "AI sorting for walnuts, peanuts, cashews, coffee beans, seeds and grains—remove shells, discoloration, broken kernels and foreign matter.",
    h1: "AI Optical Sorting for Nuts, Seeds & Coffee",
    shortTitle: "Nuts, Seeds & Coffee",
    summary: "Sort kernels, seeds, beans and selected grains by color, appearance, defect and foreign-material criteria.",
    eyebrow: "Food application",
    image: "/assets/lines/walnut-kernel.jpg",
    imageAlt: "Walnut kernel optical sorting application",
    lede:
      "Inspect nuts, kernels, coffee beans, seeds and selected grain products for foreign material, off-color pieces and quality defects.",
    highlights: [
      ["Kernels and whole nuts", "Walnut kernels, peanuts, cashews and comparable products can be reviewed against custom quality classes."],
      ["Coffee and beans", "AI sorting can evaluate color, surface appearance and foreign pieces in coffee and similar bean-shaped material."],
      ["Multi-grade output", "Machines can separate rejects, secondary product and premium product when the output map justifies it."],
    ],
    intro: [
      "Nuts, seeds and coffee are high-value products where small appearance differences can change the grade and sale price. Manual sorting is labor-intensive and difficult to apply with the same threshold on every shift.",
      "AI optical sorting provides a repeatable inspection step. It can remove shells, foreign matter and clearly defective pieces while separating acceptable product into commercial grades defined by the customer.",
    ],
    sections: [
      {
        id: "materials",
        title: "Materials KMAT can assess",
        paragraphs: [
          "The KMAT application experience includes a range of nut kernels, legumes, coffee beans and grains. The final machine format depends on piece size, feed behavior and the number of output streams.",
        ],
        bullets: [
          "Walnut kernels and walnuts for color, shell and defect sorting",
          "Peanuts and cashews for appearance, defect and foreign-material removal",
          "Coffee beans for color and visual defect classes",
          "Common beans, corn and selected grain or seed products",
        ],
      },
      {
        id: "defects",
        title: "Common quality and contamination issues",
        paragraphs: [
          "A project can define classes for color differences, dark or discolored pieces, broken or misshapen kernels, residual shell or skin and foreign material. The model learns from the actual material rather than from a generic defect list.",
          "Dark or glossy surfaces can create lighting challenges, so KMAT reviews the imaging arrangement together with the product and defect types.",
        ],
      },
      {
        id: "machine-fit",
        title: "Matching the sorting machine",
        paragraphs: [
          "Most light, loose kernel and bean applications are evaluated on the KMD light-material sorter. If the process needs multiple quality grades and more than one reject stream, the KMT or KMHT models can be considered.",
          "For products where the defect appears on several faces, KMAT may evaluate a multi-view configuration. The recommendation is based on samples and the required outputs, not only the material name.",
        ],
      },
      {
        id: "validation",
        title: "Validate purity against product retention",
        paragraphs: [
          "Every reject rule trades some conforming product against residual defects. KMAT validates the setting on customer samples so that both the accepted stream and each reject or grade stream can be assessed.",
          "The approved setting should be documented with sample references and used as the baseline for routine production runs.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the sorter remove shells from nut kernels?",
        a: "Shell fragments and other foreign material are typical sorting targets. Whether a given shell or skin fragment can be separated reliably depends on contrast, size and presentation, so sample testing is required.",
      },
      {
        q: "Can I produce more than one commercial grade?",
        a: "Yes, multi-grade sorting is possible when the classes are visually distinguishable and the desired output categories are agreed in advance. KMT and KMHT configurations are relevant to this type of project.",
      },
      {
        q: "Do you support coffee and grain applications?",
        a: "Coffee beans and selected grains and seeds are representative applications. Share product images, handling conditions and reject examples for an initial configuration recommendation.",
      },
    ],
    related: [
      "kmd-light-material-sorter",
      "kmht-grader",
      "applications/tea-and-herbs",
      "videos",
    ],
  },
  {
    slug: "tea-and-herbs",
    path: "/applications/tea-and-herbs/",
    title: "Tea Color Sorter & Herbal Sorting Machine | KMAT",
    description:
      "AI sorting for green tea, white tea, jasmine, chrysanthemum, wolfberry and dried herbal flowers—inspect leaves, flowers and foreign matter.",
    h1: "AI Optical Sorting for Tea & Herbal Flowers",
    shortTitle: "Tea & Herbal Flowers",
    summary: "Inspect green and white tea leaves, jasmine, chrysanthemum, wolfberry and other dried botanical material by appearance and defect class.",
    eyebrow: "Food application",
    image: "/assets/office/office_sample_shelf.jpg",
    imageAlt: "Material samples at KMAT used for sorting application review",
    lede:
      "Sort dried tea leaves, flowers and herbal material for color consistency, appearance defects and foreign matter with configurable grading rules.",
    highlights: [
      ["Leaf and flower forms", "Green tea, white tea, herbal leaves, jasmine and chrysanthemum each require an appropriate feed and vision setup."],
      ["Multi-pass potential", "Second-pass and finer separation can be considered when a process needs a cleaner or more uniform output."],
      ["Custom botanical criteria", "Color, shape, stem or foreign-material classes are defined from samples and the buyer's specification."],
    ],
    intro: [
      "Tea and herbal products are sold on appearance as much as on origin and aroma. Leaves and flowers can vary in size, color and form, while stalks, foreign material and off-color pieces reduce visual quality.",
      "KMAT's AI optical sorting approach is configured around the botanical material. Public trial videos show jasmine, chrysanthemum, green tea, white tea and herbal leaves being inspected on the sorter.",
    ],
    sections: [
      {
        id: "materials",
        title: "Leaves, flowers and herbal products",
        paragraphs: [
          "The sorter can be reviewed for a range of dried botanicals. The material's shape and handling behavior determine how it should be fed and viewed.",
        ],
        bullets: [
          "Green tea and white tea leaves",
          "Jasmine flower and chrysanthemum",
          "Dried herbal leaves and flower mixtures",
          "Wolfberry and other small dried botanical products",
        ],
      },
      {
        id: "criteria",
        title: "Defect and quality criteria",
        paragraphs: [
          "Typical specifications may focus on color uniformity, removal of stalks or off-type material, appearance defects and foreign matter. Because visual criteria differ between products, the exact classes are agreed from samples.",
          "A second-pass configuration can be evaluated when one sorting step does not meet the required quality or when several classes must be recovered.",
        ],
      },
      {
        id: "machine-fit",
        title: "A gentle, light-material workflow",
        paragraphs: [
          "Tea leaves and flowers are usually reviewed on the KMD light-material sorter, with the feed arrangement adapted to the product. Materials that need several output categories may be evaluated on the KMT platform.",
          "KMAT validates the settings on real material and provides operator guidance so that repeated batches can follow the approved class definitions.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can one machine sort different kinds of tea?",
        a: "A machine can be configured or re-tuned for different products, but each material needs a validated setting and approved class definitions. Keep product changeovers controlled and documented.",
      },
      {
        q: "Can herbs and flowers be sorted by both color and foreign material?",
        a: "Yes. Color differences, unwanted plant parts and foreign material can be combined into one model where the defects are visually distinguishable and the output classes are defined.",
      },
      {
        q: "Where can I see tea-sorting demonstrations?",
        a: "KMAT has published trial videos for jasmine, chrysanthemum, green tea and white tea. The public video library shows the materials and the machine used for each run.",
      },
    ],
    related: [
      "kmd-light-material-sorter",
      "kmt-multi-function-sorter",
      "videos",
      "applications/dehydrated-vegetables",
    ],
  },
  {
    slug: "meat-seafood-pet-food",
    path: "/applications/meat-seafood-pet-food/",
    title: "Optical Sorting for Meat, Seafood & Pet Food | KMAT",
    description:
      "AI visual sorting for diced meat, poultry, fish balls, seafood, shredded meat and pet food—remove defects and foreign matter on the line.",
    h1: "AI Optical Sorting for Meat, Seafood & Pet Food",
    shortTitle: "Meat, Seafood & Pet Food",
    summary: "Inspect meat pieces, seafood, shredded product and pet-food ingredients for defects, off-color pieces and foreign material.",
    eyebrow: "Food application",
    image: "/assets/lines/kmf-meat.jpg",
    imageAlt: "Belt sorter for meat and frozen product",
    lede:
      "Apply multi-view vision inspection to meat, poultry, seafood, floss and pet-food ingredients where defects and foreign objects can appear on any side.",
    highlights: [
      ["Diced and shredded meat", "Chicken, duck, beef and other pieces can be inspected for appearance, foreign matter and unwanted fragments."],
      ["Seafood and shaped products", "Fish balls, crab sticks, shrimp and comparable products can be reviewed by color, form and surface defect."],
      ["Frozen and freeze-dried food", "Pet-food ingredients, pellets and freeze-dried pieces can be configured for the product state and handling needs."],
    ],
    intro: [
      "Meat, seafood and pet-food plants deal with moist, frozen, shred-like or shaped material. Depending on the product, contamination or a defect may be visible on the top, bottom or side, making the feed and number of viewing positions critical.",
      "KMAT combines multi-view belt sorting with dedicated meat-floss handling so the line can inspect material that would be difficult to judge from a single overhead view.",
    ],
    sections: [
      {
        id: "materials",
        title: "Representative products",
        paragraphs: [
          "KMAT public trials and product evaluations include a wide range of meat, seafood and pet-food materials. The final machine depends on product shape, temperature, moisture and defect definition.",
        ],
        bullets: [
          "Diced chicken, duck, beef and other meat pieces",
          "Chicken shreds, beef floss, chicken floss and meat crumbs",
          "Fish balls, crab sticks, clams, shrimp and fried seafood",
          "Frozen, freeze-dried and dry pet-food pieces, pellets and kibble",
        ],
      },
      {
        id: "multi-view",
        title: "Why multi-view matters",
        paragraphs: [
          "A piece of diced meat or a shaped pet-food product can carry a defect on its underside. The KMF multi-view belt sorter evaluates product from more than one viewing position, giving the model more visual evidence.",
          "For fine fibrous meat floss, the dedicated KMZ-RS layout addresses the feed and presentation needs of shredded material.",
        ],
      },
      {
        id: "foreign-matter",
        title: "Defects and foreign material",
        paragraphs: [
          "Project definitions should list the actual contaminants seen in the plant, such as plastic, rubber, string, fibers, feathers, shells or other foreign objects, together with appearance defects and unwanted meat or fat fragments.",
          "Because the target classes depend on the product and process, KMAT validates the configuration on representative good product and reject examples.",
        ],
      },
      {
        id: "sanitation",
        title: "Food-plant configuration",
        paragraphs: [
          "Material condition, cleaning routine and site layout should be discussed before quotation. The machine build and component protection are selected for the line environment, while washdown or chemical exposure outside the intended conditions should be disclosed up front.",
          "KMAT supports installation, operation guidance and maintenance so the machine can be integrated into normal sanitation and production planning.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can frozen meat and freeze-dried pet food be sorted?",
        a: "Yes. Frozen and freeze-dried pieces are representative applications. Feed condition, network capacity and handling must suit the selected machine and site.",
      },
      {
        q: "Which machine sorts meat floss?",
        a: "The KMZ-RS Series is the dedicated configuration for meat floss and fine shredded product. Diced or shaped meat is more likely to be reviewed on the KMF multi-view belt sorter.",
      },
      {
        q: "Can fish balls and other shaped seafood be inspected?",
        a: "Fish balls, crab sticks and similar shaped seafood can be evaluated. Samples and site photos help confirm the feed method and the defects the model must identify.",
      },
    ],
    related: [
      "kmf-multiview-belt-sorter",
      "kmz-rs-meat-floss-sorter",
      "videos",
      "applications/candy-and-confections",
    ],
  },
  {
    slug: "nori-laver",
    path: "/applications/nori-laver/",
    title: "Nori & Laver Sheet Sorting Machine | KMAT",
    description:
      "AI optical sorting for nori and laver sheets, dried seaweed and flakes—detect surface and embedded foreign matter and grade by quality.",
    h1: "AI Optical Sorting for Nori & Laver Sheets",
    shortTitle: "Nori & Laver",
    summary: "Inspect striped laver, sushi nori and dried seaweed for surface or embedded foreign matter and quality defects.",
    eyebrow: "Food application",
    image: "/assets/lines/nori-plate.jpg",
    imageAlt: "Seaweed and nori sheet sorting line",
    lede:
      "Inspect nori and laver sheets on a plate line for surface contaminants, embedded foreign matter and visual quality differences.",
    highlights: [
      ["Sheet-line presentation", "A dedicated plate-line format presents sheets for consistent inspection."],
      ["Foreign material", "Classes can cover shells, feathers, threads, cotton and other visible or embedded contamination."],
      ["Sheet grading", "Color, holes, damaged areas and other sheet-quality criteria can be defined from the customer's standard."],
    ],
    intro: [
      "Nori and laver sheets have a large, flat surface and a high visual quality requirement. Contaminants may sit on the surface or be embedded in the sheet, and customers also inspect for holes, tears, color differences and damaged areas.",
      "KMAT's seaweed and laver sheet sorter uses a plate-line presentation and AI vision to support grading based on the product's target specification.",
    ],
    sections: [
      {
        id: "inspection",
        title: "Sorting sheets and crumbs",
        paragraphs: [
          "For striped laver and sushi nori, the main task is sheet inspection and grading. Typical quality issues include surface contaminants, embedded foreign material, shells, feathers, threads, cotton, holes and damaged areas.",
          "KMAT also demonstrates dried seaweed and laver crumbs on belt sorting equipment. Sheet lines and crumb lines should be discussed separately because feed presentation is different.",
        ],
      },
      {
        id: "grading-standard",
        title: "Grade by the customer's standard",
        paragraphs: [
          "The customer's finished-product specification determines which contaminants and defects are unacceptable. KMAT uses reference samples and thresholds to create the grading standard, then locks the approved rules into the sorter.",
          "If different buyers receive different grades, the machine configuration can be reviewed for multiple output classes and separate reject or downgrade streams.",
        ],
      },
      {
        id: "machine-fit",
        title: "Choosing a sheet or belt configuration",
        paragraphs: [
          "The product card identifies a seaweed and laver sheet plate-line sorter for flat material. For dried flakes and crumbs, KMAT's belt-fed range and public trial videos are a better reference.",
          "Share sample sheets, crumb samples or both, together with target defects and output grades, so the correct feed format can be selected.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the machine detect foreign matter embedded in nori?",
        a: "Embedded foreign material is a stated focus for striped laver grading. Feasibility depends on the visibility, size and contrast of the contaminant, so samples must be tested.",
      },
      {
        q: "Can it sort both sheets and crumbs?",
        a: "These are different feed formats. Sheets are associated with a plate-line sorter, while dried seaweed and laver crumbs are shown on belt sorters. KMAT will recommend the appropriate format for the material.",
      },
      {
        q: "What information is needed for a nori sorting project?",
        a: "Provide representative sheets or crumbs, target output grades, examples of each defect and contaminant, sheet dimensions and production or cleaning requirements.",
      },
    ],
    related: [
      "optical-color-sorter",
      "kmd-light-material-sorter",
      "videos",
      "applications/dehydrated-vegetables",
    ],
  },
  {
    slug: "pickled-and-fresh-produce",
    path: "/applications/pickled-and-fresh-produce/",
    title: "Pickled Vegetable & Fresh-Cut Produce Sorter | KMAT",
    description:
      "AI sorting for pickled vegetables, chopped chili and fresh-cut leafy greens—remove foreign matter and grade product by custom standards.",
    h1: "AI Optical Sorting for Pickled & Fresh-Cut Produce",
    shortTitle: "Pickled & Fresh Produce",
    summary: "Sort pickled vegetables, chopped ingredients and fresh-cut leafy greens for foreign material, defects and agreed grade classes.",
    eyebrow: "Food application",
    image: "/assets/applications/prod_pickled.jpg",
    imageAlt: "Pickled vegetable sorting sample",
    lede:
      "Inspect wet or moist vegetable pieces for plastic, fibers, insects, discoloration and other defects that are difficult to apply consistently by hand.",
    highlights: [
      ["Pickled and chopped products", "Chopped chili, pickled peppers, pickled garlic, cabbage, mustard greens and related vegetable pieces can be reviewed."],
      ["Fresh-cut leafy greens", "Romaine, spinach, bok choy, chicory and other leaves can be inspected for foreign material and physical damage."],
      ["Grading standard support", "Defect classes such as foreign matter, holes, yellowing and bruising can be defined and locked into the machine."],
    ],
    intro: [
      "Pickled and fresh-cut vegetables are irregular, moist and easily clustered. Product may arrive as chopped pieces, strips, leafy leaves or mixed material, and contamination can look similar to the food at first glance.",
      "KMAT configures the sorter around the actual material state and the sorting goal. For fresh-cut greens, the deliverable can include a documented grading standard as well as the machine.",
    ],
    sections: [
      {
        id: "materials",
        title: "Pickled and chopped vegetable products",
        paragraphs: [
          "KMAT's application references cover a broad range of moist and chopped vegetables. The machine is selected around piece size, stickiness, feed behavior and the environment required for wet or acidic food.",
        ],
        bullets: [
          "Chopped chili and pickled chili products",
          "Pickled peppers, pickled garlic, pickled cabbage and mustard greens",
          "Pickled leafy greens and mixed vegetable pieces",
          "Fresh-cut romaine, spinach, bok choy, chicory and other leafy material",
        ],
      },
      {
        id: "foreign-material",
        title: "Foreign material and quality defects",
        paragraphs: [
          "Public KMAT trials show pickled leafy greens and vegetable pieces with plastic and other foreign-material rejection. Other project definitions can include fibers, insects, stones or unwanted plant parts.",
          "For fresh-cut greens, a grade standard may include critical foreign matter, lightweight debris, pest damage, yellowing or wilting, bruising and physical damage. Conforming leaves remain in the accepted stream.",
        ],
      },
      {
        id: "grading",
        title: "A documented standard for leafy greens",
        paragraphs: [
          "The homepage shows an example Romaine lettuce grading standard built from sample references and thresholds. It is a reference framework; actual classes and thresholds must be set for the product and destination specification.",
          "Once the standard is approved, it is locked into the vision system so the line applies the same rules throughout the run.",
        ],
      },
      {
        id: "machine-fit",
        title: "KMD fixtures and wet-material review",
        paragraphs: [
          "Pickled and fresh-cut applications are commonly evaluated on KMD light-material or corrosion-conscious configurations. The KMT multi-function sorter is relevant where several output categories are required.",
          "Site cleaning, drainage, feed method and residue all matter. KMAT discusses these details before final machine configuration.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the sorter handle wet or pickled vegetables?",
        a: "Wet and pickled materials are representative applications, but feed behavior, residue and cleaning requirements must be reviewed. A corrosion-conscious stainless build may be appropriate.",
      },
      {
        q: "Can KMAT create a grading standard for leafy greens?",
        a: "Yes. KMAT can turn sample references and quality requirements into defined foreign-material and defect classes with thresholds, then lock the approved rules into the machine.",
      },
      {
        q: "Are public trials available for pickled vegetables?",
        a: "Yes. The public video library includes pickled vegetable chunks, pieces and leafy greens, including a demonstration with plastic and foreign-material rejection.",
      },
    ],
    related: [
      "kmd-corrosive-material-sorter",
      "kmt-multi-function-sorter",
      "videos",
      "applications/dehydrated-vegetables",
    ],
  },
  {
    slug: "candy-and-confections",
    path: "/applications/candy-and-confections/",
    title: "Candy & Gummy Optical Sorting Machine | KMAT",
    description:
      "AI optical sorting for hard candy, gummies, chewing gum and formed confections—remove deformed, off-color pieces and foreign matter.",
    h1: "AI Optical Sorting for Candy & Confections",
    shortTitle: "Candy & Confections",
    summary: "Inspect gummies, hard candy, chewing gum and formed confections for color, shape, surface defects and foreign material.",
    eyebrow: "Food application",
    image: "/assets/applications/prod_candy.jpg",
    imageAlt: "Candy and confectionery sorting sample",
    lede:
      "Apply multi-view AI inspection to shaped confectionery where color, form and surface quality define the finished product.",
    highlights: [
      ["Gummies and soft candy", "Multi-category defect detection for shaped soft candy and gummies."],
      ["Hard and polished candy", "Color, misshapen pieces, surface defects and mixed material can be reviewed."],
      ["Formed products", "Chewing gum, milk candy, mint and other shaped items can be evaluated on belt or multi-view equipment."],
    ],
    intro: [
      "Confectionery is produced in many shapes and colors, and consumers notice defects quickly. Pieces may be misshapen, off-color, damaged, clustered or contaminated by foreign matter.",
      "KMAT's sorting configuration is defined around the candy type, surface finish and the defects that matter. Multi-view inspection is useful when a formed piece must be checked from more than one side.",
    ],
    sections: [
      {
        id: "materials",
        title: "Representative confectionery",
        paragraphs: [
          "KMAT project experience includes both hard and soft candies, along with shaped and polished products.",
        ],
        bullets: [
          "Gummies and other shaped soft candy",
          "Hard candy, fruit candy, mint and milk candy",
          "Chewing gum and polished candy",
          "Formed dairy bars and similar confectionery items",
        ],
      },
      {
        id: "defects",
        title: "What can be rejected",
        paragraphs: [
          "Classes should reflect the finished-product specification. Typical targets include incorrect color, deformation, surface damage, embedded foreign objects and accidental pieces from another product or run.",
          "Cosmetic differences can be subtle, especially on glossy or translucent pieces. Lighting and camera angles are therefore part of the engineering decision.",
        ],
      },
      {
        id: "machine-fit",
        title: "Multi-view or multi-function sorting",
        paragraphs: [
          "Gummies and formed confectionery are often reviewed on the KMF multi-view belt sorter, while KMT can be considered where several quality grades or reject categories are required.",
          "KMAT's public trial library includes gummy sorting examples. Send samples of each shape and color, together with borderline defect examples, for an application review.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why use multi-view sorting for gummies?",
        a: "A shaped gummy can have a defect on the side or underside. Multi-view inspection gives the model more than one view to detect deformation, foreign material or surface problems.",
      },
      {
        q: "Can different colors or flavors be separated?",
        a: "Color and appearance differences can be used as sorting classes where the material is visually distinguishable. The output map and acceptance criteria must be defined first.",
      },
      {
        q: "How do I arrange a gummy or candy trial?",
        a: "Provide representative good pieces and examples of every defect or foreign-material class. KMAT will review the material and recommend the machine and trial setup.",
      },
    ],
    related: [
      "kmf-multiview-belt-sorter",
      "kmt-multi-function-sorter",
      "kmht-grader",
      "videos",
    ],
  },
  {
    slug: "glass-and-plastic-recycling",
    path: "/applications/glass-and-plastic-recycling/",
    title: "Glass & Plastic Recycling Sorting Machine | KMAT",
    description:
      "AI optical sorting for glass cullet, waste glass, plastic flakes and granules—separate colors, inclusions and foreign contaminants.",
    h1: "AI Optical Sorting for Glass & Plastic Recycling",
    shortTitle: "Glass & Plastic Recycling",
    summary: "Separate recycled glass and plastic streams by color, composition appearance and foreign contamination on the production line.",
    eyebrow: "Industrial application",
    image: "/assets/lines/kmd-corrosive.png",
    imageAlt: "KMD corrosion-conscious optical sorter for industrial material",
    lede:
      "Inspect cullet, flakes and granules to remove off-color material, inclusions and other contaminants before the next recycling or manufacturing step.",
    highlights: [
      ["Glass cullet", "Discolored pieces, inclusions and contaminants can be sorted before the glass is reused."],
      ["Plastic flakes and granules", "Mixed colors and foreign pieces can be separated for recycling lines and compounding processes."],
      ["Corrosion-conscious options", "KMD stainless configurations are relevant where the feed or surroundings require additional protection."],
    ],
    intro: [
      "Recycled glass and plastic streams are rarely uniform. Color differences, inclusions, residual labels or foreign polymers reduce the value of the recycled material and can damage downstream equipment.",
      "AI optical sorting provides a continuous inspection step that uses visual evidence to remove or separate material. The configuration depends on feed size, cleanliness, target colors, contaminants and required output purity.",
    ],
    sections: [
      {
        id: "glass",
        title: "Glass cullet and waste glass",
        paragraphs: [
          "For glass, the sorting task may be to remove different colors, identify inclusions or reject other contaminants. Transparent and reflective surfaces need an appropriate lighting and imaging arrangement.",
          "Representative feed and target output examples are essential because the appearance of glass varies with thickness, reflection, contamination and lighting. KMAT reviews the application before proposing the configuration.",
        ],
      },
      {
        id: "plastic",
        title: "Plastic flakes, granules and mixed colors",
        paragraphs: [
          "For recycled plastics, projects can focus on off-color flakes or granules, mixed polymer appearance and visible foreign pieces. The feed should be presented evenly so individual particles can be seen.",
          "KMAT has published public trial footage for recyclable plastic sorting. As with any recycling stream, feed condition and required purity determine whether a single or multi-output setup is appropriate.",
        ],
      },
      {
        id: "machine-fit",
        title: "Suitable machine configurations",
        paragraphs: [
          "Light or granular material is commonly reviewed on KMD belt sorters, with the corrosion-conscious KMD build relevant for aggressive or more demanding environments. KMT can handle multiple output classes where required.",
          "Cleaning, dust control, abrasion and site maintenance should be discussed during project review so that the build and maintenance plan fit the actual plant.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the sorter separate glass by color?",
        a: "Color-based separation is a typical glass-sorting objective, subject to a review of cullet size, transparency, cleanliness and required output purity.",
      },
      {
        q: "Can reclaimed plastic flakes and granules be inspected?",
        a: "Yes. Plastic flakes and granules are representative applications, including off-color and foreign-piece separation. Representative feed samples are needed to confirm the configuration.",
      },
      {
        q: "Do I need a corrosion-conscious machine?",
        a: "It depends on the residue, moisture, cleaning method and surrounding environment. KMAT's KMD corrosive-material configuration is available for applications where a stainless corrosion-conscious build is appropriate.",
      },
    ],
    related: [
      "kmd-corrosive-material-sorter",
      "kmt-multi-function-sorter",
      "applications/industrial-materials",
      "videos",
    ],
  },
  {
    slug: "industrial-materials",
    path: "/applications/industrial-materials/",
    title: "Industrial Optical Sorting: Battery, Catalyst & Minerals | KMAT",
    description:
      "AI vision sorting for lithium battery materials, LFP, catalysts, steel nails, alumina and mineral granules—detect surface and material defects.",
    h1: "AI Optical Sorting for Industrial Materials",
    shortTitle: "Industrial Materials",
    summary: "Inspect battery material, catalyst granules, metal fasteners and mineral or abrasive particles by appearance and contaminant class.",
    eyebrow: "Industrial application",
    image: "/assets/lines/ind-lithium.jpg",
    imageAlt: "Vision inspection line for lithium battery materials",
    lede:
      "Apply the same AI vision and sorting workflow to industrial granules, fasteners and specialty materials where contamination and visual defects reduce value.",
    highlights: [
      ["Battery and energy materials", "Recycled lithium-ion material and LFP cells can be reviewed for appearance and surface defects."],
      ["Catalyst granules", "Black, white and zirconium catalyst materials can be separated by appearance and contamination class."],
      ["Metals and minerals", "Steel nails, alumina grinding media and mineral granules can be inspected for defects or mixed pieces."],
    ],
    intro: [
      "AI vision sorting is not limited to food. Industrial particles and components often have strict requirements for color, surface condition, shape and freedom from contamination.",
      "KMAT adapts the feed, viewing and ejection approach to the material. The model can classify visual defects such as discoloration, foreign pieces, mixed material and surface anomalies when those features are visible in the image.",
    ],
    sections: [
      {
        id: "materials",
        title: "Representative industrial applications",
        paragraphs: [
          "KMAT's industrial references cover several very different material forms, from small catalyst and battery-material particles to steel fasteners and abrasive media.",
        ],
        bullets: [
          "Recycled lithium-ion battery materials and LFP cells",
          "Black, white and zirconium catalyst granules",
          "Steel nails and selected metal fasteners",
          "Alumina grinding media and mineral or abrasive granules",
        ],
      },
      {
        id: "inspection",
        title: "What visual inspection can address",
        paragraphs: [
          "The machine can be configured for color or appearance differences, black spots, surface defects, deformed pieces, foreign matter and accidental mixing between materials.",
          "Physical properties that cannot be seen in an image are outside the scope of an optical sorter. The application should therefore start with a clear description of the measurable visual classes.",
        ],
      },
      {
        id: "machine-fit",
        title: "Selecting the industrial configuration",
        paragraphs: [
          "Granular or fragmented materials are commonly evaluated on KMD belt sorters. The corrosion-conscious build is relevant for aggressive or demanding environments, while KMT can produce several output streams.",
          "For particles or fasteners that need evaluation from more than one side, KMAT can review a multi-view arrangement. Feed rate, dust, abrasion, material density and maintenance access all form part of the discussion.",
        ],
      },
      {
        id: "validation",
        title: "Sample-based validation",
        paragraphs: [
          "The project standard should identify the good material and every reject or grade class with real samples. KMAT checks the resulting configuration against those examples before release.",
          "Any specification issued by the customer—such as dimensional range or acceptance criteria—should be agreed in writing together with the machine quotation.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can KMAT sort lithium battery materials and LFP cells?",
        a: "Yes. Recycled lithium-ion battery materials and LFP cells are representative vision-inspection applications, subject to sample review and process-safety requirements.",
      },
      {
        q: "Can catalyst granules be separated by color and contamination?",
        a: "Color and visual contamination classes can be reviewed for black, white and zirconium catalyst granules. The exact outputs depend on the feed and customer specification.",
      },
      {
        q: "Can steel nails and metal fasteners be inspected?",
        a: "Selected steel nails and metal fasteners can be evaluated for surface defects and mixed pieces. Multi-view imaging may be relevant where all sides must be seen.",
      },
    ],
    related: [
      "kmd-corrosive-material-sorter",
      "kmt-multi-function-sorter",
      "applications/glass-and-plastic-recycling",
      "videos",
    ],
  },
];

const pageMap = new Map();
for (const page of products) {
  pageMap.set(page.slug, page);
  pageMap.set(`products/${page.slug}`, page);
}
for (const page of applications) {
  pageMap.set(`applications/${page.slug}`, page);
}

const hubPages = [
  {
    key: "products",
    path: "/products/",
    title: "AI Optical Sorting Machines & Graders | KMAT",
    description:
      "Compare KMAT's KMD, KMF, KMHT, KMT and KMZ-RS AI optical sorters and graders for food and industrial materials.",
    h1: "AI Optical Sorting Machines & Graders",
    shortTitle: "Products",
    summary: "Explore KMAT's belt sorters, multi-view systems, graders and dedicated food-sorting machines.",
    eyebrow: "Product directory",
    image: "/assets/korea/kma_machine_std_full.jpg",
    imageAlt: "KMAT AI visual sorting machine",
    lede:
      "Compare the KMAT product families by material, viewing requirements and output categories, then choose a configuration with the sorting team.",
    highlights: [
      ["By material", "KMD for light and corrosive loose product, KMF for multi-view belt sorting and KMZ-RS for meat floss."],
      ["By output", "KMHT for grading and KMT for projects that need multiple reject or quality streams."],
      ["By application", "Application pages explain common defects, foreign-material risks and matching machine options."],
    ],
    intro: [
      "The product range is built around common sorting tasks rather than one fixed material. A model recommendation only becomes final after the material, defect classes, environment and required output streams are understood.",
      "Browse product pages for machine-family guidance, or start from the application directory if the material is already the main concern.",
    ],
    sections: [
      {
        id: "selection-guide",
        title: "Quick selection guide",
        paragraphs: [
          "Use this overview as a first filter. KMAT should confirm the final machine after reviewing samples and line details.",
        ],
        bullets: [
          "KMD Light-Material: light, loose product such as dried vegetables, kernels, tea and herbs",
          "KMD Corrosive-Material: acidic, aggressive or corrosion-sensitive product and surroundings",
          "KMF: meat, frozen and fragmented food, gummies or products needing more than one view",
          "KMHT: piece grading by quality criteria",
          "KMT: multi-output sorting with several defect or grade lanes",
          "KMZ-RS: meat floss, shreds and fine fragmented meat product",
        ],
      },
      {
        id: "samples",
        title: "What helps KMAT recommend a machine",
        paragraphs: [
          "Representative product samples are the most useful input. Share conforming material, every important reject class, images of the current line, the desired output categories and the main constraints such as space, washdown or available air.",
          "A pre-feasibility discussion can suggest the likely product family. Final configuration, acceptance criteria and commercial details are confirmed in the quotation and contract.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which KMAT sorter fits my material?",
        a: "Start with the product state, defects and output streams. KMD handles many light or corrosive loose materials, KMF adds multi-view inspection, KMHT is aimed at grading, KMT supports multiple output lanes and KMZ-RS is dedicated to meat floss.",
      },
      {
        q: "Can I start from an application instead of a machine model?",
        a: "Yes. Browse the applications directory by material category, then follow the linked KMAT machine options for a first comparison.",
      },
    ],
    related: products.map((item) => `products/${item.slug}`),
    collection: products.map((item) => `products/${item.slug}`),
  },
  {
    key: "applications",
    path: "/applications/",
    title: "Optical Sorting Applications for Food & Industry | KMAT",
    description:
      "Explore AI optical sorting applications for vegetables, nuts, tea, meat, seafood, nori, candy, glass, plastic and industrial materials.",
    h1: "Optical Sorting Applications for Food & Industry",
    shortTitle: "Applications",
    summary: "Find sorting risks, typical defects, relevant machine families and validation details by material category.",
    eyebrow: "Application directory",
    image: "/assets/showroom/showroom_dehydrated.jpg",
    imageAlt: "Food and industrial material samples at KMAT",
    lede:
      "Start from the material and the quality problem. Each application guide connects common foreign-material and defect classes to suitable KMAT sorting configurations.",
    highlights: [
      ["Food materials", "Dehydrated vegetables, nuts, tea, meat, seafood, nori, pickled produce and confectionery."],
      ["Industrial materials", "Recycled glass, plastic, battery and catalyst materials, metal fasteners and minerals."],
      ["Practical guidance", "Each guide explains material form, typical rejects, machine options and what samples are needed."],
    ],
    intro: [
      "Optical sorting decisions become easier when the material and the target output are defined first. A sorter's value comes from separating the classes that affect yield, purity, safety or customer grade.",
      "Use the application guides for a first assessment. Because visual criteria vary by product and destination, KMAT validates the proposed configuration on representative samples before production.",
    ],
    sections: [
      {
        id: "choose",
        title: "Choose by material",
        paragraphs: [
          "The nine application guides cover the primary food and industrial categories shown across KMAT's range. Each page links to the relevant machine families rather than treating the sorter as a universal black box.",
        ],
      },
      {
        id: "not-listed",
        title: "Material not listed?",
        paragraphs: [
          "The directory is representative, not a hard limit. If a material has visible defects or foreign contamination that can be photographed clearly, KMAT can review it from samples.",
          "Describe the material state, feed behavior, target defects and output categories when contacting the team.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I choose an optical sorting application page?",
        a: "Start from the material category closest to your product. Review the typical defects and machine options, then send samples so KMAT can confirm whether the application and configuration fit.",
      },
      {
        q: "My material does not exactly match one category. What should I do?",
        a: "Choose the closest category as a starting point or contact KMAT directly. Many outputs, by-products and new materials can be reviewed with representative samples.",
      },
    ],
    related: applications.map((item) => `applications/${item.slug}`),
    collection: applications.map((item) => `applications/${item.slug}`),
  },
];

const videos = JSON.parse(await readFile(path.join(ROOT, "data/videos.json"), "utf8"));

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function absoluteUrl(value) {
  return value.startsWith("http") ? value : `${ORIGIN}${value}`;
}

function jsonLd(data) {
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>`;
}

function breadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function orgSchema() {
  return {
    "@type": "Organization",
    "@id": `${ORIGIN}/#organization`,
    name: "KMAT",
    alternateName: ["KMAT Vision", "KMAT Vision Sorting", "KMAT Sorting", "Langfang Qianmu Technology"],
    legalName: "Langfang Qianmu Technology Co., Ltd.",
    url: `${ORIGIN}/`,
    logo: `${ORIGIN}/assets/logo-kmat-HD.png`,
    email: ["Davwill@foxmail.com", "orzwill@gmail.com"],
    telephone: "+86 188 7501 8254",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "Davwill@foxmail.com",
        telephone: "+8618875018254",
        availableLanguage: ["English", "Chinese", "Thai"],
        areaServed: "Worldwide",
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+660644832026",
        availableLanguage: ["English", "Thai"],
        areaServed: "TH",
      },
    ],
    sameAs: [
      "https://www.youtube.com/@kmat.vision",
      "https://x.com/kmatvision",
      "https://www.instagram.com/kmat.vision/",
      "https://t.me/kmatvision",
      "https://www.facebook.com/profile.php?id=61598033083511",
      "https://www.tiktok.com/@kmatvision",
    ],
    address: [
      {
        "@type": "PostalAddress",
        addressCountry: "CN",
        addressRegion: "Hebei",
        addressLocality: "Langfang",
        streetAddress: "Building #3, 29 Ruixue Road, Anci District",
      },
      {
        "@type": "PostalAddress",
        addressCountry: "TH",
        addressRegion: "Samut Sakhon",
        addressLocality: "Krathum Baen District",
        streetAddress: "139/9 Moo 6",
        postalCode: "74110",
      },
    ],
  };
}

function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${ORIGIN}/#website`,
    url: `${ORIGIN}/`,
    name: "KMAT",
    publisher: { "@id": `${ORIGIN}/#organization` },
    inLanguage: "en",
  };
}

function card(key) {
  let item;
  if (key === "videos") {
    item = {
      path: "/videos/",
      shortTitle: "Sorting Videos",
      summary: "Watch public trials on pet food, herbal tea, pickled produce, nori and other materials.",
      image: "/assets/how-it-works/poster.jpg",
      imageAlt: "KMAT sorter working on real material",
    };
  } else {
    const companyPath = `/${key}/`;
    item =
      pageMap.get(key) ??
      hubPages.find((page) => page.key === key) ??
      companyPages.find((page) => page.path === companyPath);
    if (!item) throw new Error(`Unknown related page: ${key}`);
  }
  return `<article class="card">
      <a class="card-media" href="${item.path}" aria-label="${escapeHtml(item.shortTitle)}">
        <img src="${item.image}" alt="${escapeHtml(item.imageAlt)}" width="640" height="400" loading="lazy" decoding="async">
      </a>
      <div class="card-body">
        <h3><a href="${item.path}">${escapeHtml(item.shortTitle)}</a></h3>
        <p>${escapeHtml(item.summary)}</p>
        <a class="text-link" href="${item.path}">Explore ${escapeHtml(item.shortTitle)} <span aria-hidden="true">→</span></a>
      </div>
    </article>`;
}

function pageHeader(current) {
  const nav = [
    ["Home", "/"],
    ["About", "/about/"],
    ["Products", "/products/"],
    ["Applications", "/applications/"],
    ["Videos", "/videos/"],
    ["Contact", "/contact/"],
  ];
  return `<header class="site-header">
    <div class="nav-wrap">
      <a class="brand" href="/" aria-label="KMAT home">
        <img src="/assets/logo-kmat.png" alt="KMAT" width="126" height="36">
        <span><strong>KMAT</strong><small>AI Visual Sorting</small></span>
      </a>
      <nav aria-label="Primary navigation">
        ${nav.map(([label, href]) => `<a href="${href}"${current === href ? ' aria-current="page"' : ""}>${label}</a>`).join("\n        ")}
        <a class="nav-cta" href="/#contact">Get a quote</a>
      </nav>
    </div>
  </header>`;
}

function pageFooter() {
  return `<footer class="site-footer">
    <div class="footer-wrap">
      <div>
        <strong>KMAT · AI Visual Sorting</strong>
        <p>Langfang Qianmu Technology Co., Ltd.</p>
      </div>
      <nav aria-label="Footer navigation">
        <a href="/about/">About</a>
        <a href="/factory/">Factory</a>
        <a href="/certifications/">Certifications</a>
        <a href="/products/">Products</a>
        <a href="/applications/">Applications</a>
        <a href="/videos/">Videos</a>
        <a href="/contact/">Contact</a>
        <a href="/contact/#sample-test">Sample test</a>
        <a href="/privacy.html">Privacy</a>
        <a href="/policies/returns.html">Returns</a>
        <a href="/policies/delivery.html">Delivery</a>
      </nav>
      <p class="copyright">© 2027 KMAT</p>
    </div>
  </footer>`;
}

const baseCss = `
  :root{--ink:#1d1d1f;--muted:#62626a;--line:#e5e5ea;--soft:#f5f5f7;--teal:#0e7077;--teal-d:#0a555b;--gold:#8a6d2f;--max:1180px}
  *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#fff;color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,"PingFang SC","Microsoft YaHei",sans-serif;line-height:1.65;-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}img{display:block;max-width:100%;height:auto}
  .skip{position:absolute;left:-9999px;top:0;background:#fff;padding:10px 16px;z-index:99}.skip:focus{left:16px;top:16px}
  .site-header{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.94);border-bottom:1px solid var(--line);backdrop-filter:blur(12px)}
  .nav-wrap{max-width:var(--max);margin:auto;min-height:72px;padding:10px 24px;display:flex;align-items:center;gap:28px}.brand{display:flex;align-items:center;gap:11px;flex:0 0 auto}.brand img{width:auto;height:34px}.brand span{display:flex;flex-direction:column;line-height:1.15}.brand strong{font-size:13px;letter-spacing:.14em}.brand small{font-size:10px;color:var(--muted);letter-spacing:.05em}
  nav{margin-left:auto;display:flex;align-items:center;gap:24px;flex-wrap:wrap}nav>a{font-size:14px;font-weight:550;color:var(--muted);padding:10px 0;border-bottom:2px solid transparent}nav>a:hover,nav>a[aria-current="page"]{color:var(--ink);border-color:var(--teal)}nav .nav-cta{background:var(--teal);color:#fff;border:0;padding:11px 18px;border-radius:12px}nav .nav-cta:hover{background:var(--teal-d);color:#fff}
  .breadcrumb{max-width:var(--max);margin:26px auto 0;padding:0 24px;color:var(--muted);font-size:13px}.breadcrumb ol{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0;padding:0;list-style:none}.breadcrumb li+li:before{content:"/";color:#aaa}.breadcrumb a:hover{color:var(--teal)}
  .hero{max-width:var(--max);margin:auto;padding:52px 24px 58px;display:grid;grid-template-columns:minmax(0,1.06fr) minmax(340px,.94fr);gap:56px;align-items:center}.eyebrow{text-transform:uppercase;letter-spacing:.19em;color:var(--gold);font-size:12px;font-weight:750}.hero h1{font-size:clamp(38px,5.2vw,64px);line-height:1.06;letter-spacing:-.045em;margin:14px 0 20px;max-width:16ch}.lede{font-size:19px;line-height:1.58;color:#3c3c43;max-width:61ch;margin:0 0 28px}.actions{display:flex;gap:12px;flex-wrap:wrap}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:12px;background:var(--teal);color:#fff;font-weight:650;font-size:14px}.btn:hover{background:var(--teal-d)}.btn.secondary{background:#fff;color:var(--ink);border:1px solid var(--line)}.btn.secondary:hover{border-color:var(--teal);color:var(--teal)}
  .hero-media{border:1px solid var(--line);background:var(--soft);border-radius:20px;padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.07)}.hero-media img{width:100%;aspect-ratio:4/3;object-fit:contain;background:#fff;border-radius:12px}
  .highlights{background:var(--soft);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.highlights-grid{max-width:var(--max);margin:auto;padding:30px 24px;display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.highlight strong{display:block;font-size:15px}.highlight p{margin:5px 0 0;color:var(--muted);font-size:14px}
  main{display:block}.content{max-width:var(--max);margin:auto;padding:16px 24px 72px}.intro{max-width:780px;margin-top:36px}.intro p{font-size:18px;color:#3c3c43}.section{display:grid;grid-template-columns:minmax(200px,.36fr) minmax(0,1fr);gap:42px;padding:44px 0;border-top:1px solid var(--line)}.section h2{font-size:clamp(26px,3vw,36px);line-height:1.2;letter-spacing:-.03em;margin:0;max-width:15ch}.section-body>p{font-size:17px;color:#3c3c43;margin:0 0 18px;max-width:78ch}.section-body ul{margin:18px 0 0;padding:0;list-style:none;display:grid;gap:11px}.section-body li{position:relative;padding-left:20px;color:#3c3c43}.section-body li:before{content:"";position:absolute;left:0;top:.66em;width:6px;height:6px;border-radius:50%;background:var(--teal)}
  .directory{padding:26px 0 12px}.card-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.card{border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#fff;display:flex;flex-direction:column}.card:hover{box-shadow:0 12px 35px rgba(0,0,0,.07);transform:translateY(-2px);transition:.2s}.card-media{display:block;background:var(--soft);aspect-ratio:16/10;overflow:hidden}.card-media img{width:100%;height:100%;object-fit:cover}.card-body{padding:20px;display:flex;flex-direction:column;flex:1}.card h3{font-size:18px;line-height:1.3;margin:0 0 9px}.card-body p{color:var(--muted);font-size:14px;margin:0 0 20px}.text-link{margin-top:auto;color:var(--teal);font-weight:650;font-size:14px}
  .faq{padding:46px 0}.faq h2{font-size:clamp(28px,3.2vw,40px);letter-spacing:-.03em;margin:0 0 24px}.faq-list{display:grid;gap:12px}.faq details{border:1px solid var(--line);border-radius:14px;padding:0 20px;background:#fff}.faq summary{cursor:pointer;font-weight:650;padding:18px 0;list-style:none;display:flex;justify-content:space-between;gap:18px}.faq summary:after{content:"+"}.faq details[open] summary:after{content:"−"}.faq details p{margin:0 0 18px;color:var(--muted);max-width:80ch}
  .cta{margin-top:20px;padding:42px;border-radius:22px;background:linear-gradient(130deg,#123c45,#0e7077);color:#fff;display:flex;align-items:center;gap:30px;justify-content:space-between}.cta h2{font-size:clamp(28px,3.5vw,42px);line-height:1.13;letter-spacing:-.035em;margin:0 0 9px}.cta p{margin:0;color:#dceff1;max-width:62ch}.cta .btn{background:#fff;color:#0a555b;flex:0 0 auto}.cta .btn:hover{background:#e9f5f5}
  .video-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:32px}.video-card{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#fff;display:flex;flex-direction:column}.video-thumb{position:relative;display:block;aspect-ratio:16/9;background:#111;overflow:hidden}.video-thumb img{width:100%;height:100%;object-fit:cover}.play{position:absolute;inset:50% auto auto 50%;transform:translate(-50%,-50%);width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.72);color:#fff;font-size:20px}.video-body{padding:16px 18px 18px}.video-body h2{font-size:16px;line-height:1.35;margin:0 0 7px}.video-body p{font-size:13px;color:var(--muted);margin:0 0 12px}.tag{display:inline-block;font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--teal);font-weight:750;margin-bottom:8px}.note{font-size:13px;color:var(--muted);margin-top:22px}
  .site-footer{border-top:1px solid var(--line);background:var(--soft);color:var(--muted);font-size:13px}.footer-wrap{max-width:var(--max);margin:auto;padding:34px 24px;display:flex;align-items:flex-start;justify-content:space-between;gap:26px;flex-wrap:wrap}.footer-wrap strong{color:var(--ink)}.footer-wrap p{margin:5px 0 0}.footer-wrap nav{margin:0;gap:16px;max-width:630px}.footer-wrap nav a{font-size:13px}.copyright{width:100%;border-top:1px solid var(--line);padding-top:18px;margin-top:2px}
  @media(max-width:960px){.hero{grid-template-columns:1fr;gap:30px;padding-top:38px}.hero h1{max-width:18ch}.nav-wrap{align-items:flex-start}.brand span{display:none}.section{grid-template-columns:1fr;gap:16px;padding:34px 0}.section h2{max-width:22ch}.card-grid,.video-grid{grid-template-columns:repeat(2,1fr)}.highlights-grid{grid-template-columns:1fr;gap:18px}.cta{align-items:flex-start;flex-direction:column}}
  @media(max-width:640px){.nav-wrap{padding:12px 18px;gap:16px}.brand img{height:28px}nav{margin-left:0;gap:6px 14px}.nav-wrap{flex-wrap:wrap}nav>a{font-size:13px;padding:6px 0}.breadcrumb,.hero,.content{padding-left:18px;padding-right:18px}.hero h1{font-size:38px}.lede{font-size:17px}.card-grid,.video-grid{grid-template-columns:1fr}.cta{padding:28px 24px}.footer-wrap{padding:28px 18px}.highlights-grid{padding:24px 18px}}
`;

function renderGenericPage(page, currentPath, breadcrumbs) {
  const canonical = `${ORIGIN}${page.path}`;
  const graph = [
    orgSchema(),
    websiteSchema(),
    {
      "@type": page.collection ? "CollectionPage" : "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      isPartOf: { "@id": `${ORIGIN}/#website` },
      about: page.schemaProduct
        ? { "@id": `${canonical}#product` }
        : page.schemaService
          ? { "@id": `${canonical}#service` }
          : { "@id": `${ORIGIN}/#organization` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: absoluteUrl(page.image),
      },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
      inLanguage: "en",
    },
    { ...breadcrumbSchema(breadcrumbs), "@id": `${canonical}#breadcrumb` },
  ];
  if (page.schemaProduct) {
    graph.push({
      "@type": "Product",
      "@id": `${canonical}#product`,
      name: page.schemaProduct,
      description: page.description,
      image: [absoluteUrl(page.image)],
      url: canonical,
      brand: { "@type": "Brand", name: "KMAT" },
      manufacturer: { "@id": `${ORIGIN}/#organization` },
      category: "AI optical sorting machine",
    });
  }
  if (page.schemaService) {
    graph.push({
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: page.schemaService,
      serviceType: "AI optical sorting",
      url: canonical,
      description: page.description,
      provider: { "@id": `${ORIGIN}/#organization` },
      areaServed: "Worldwide",
    });
  }
  if (page.collection) {
    graph.push({
      "@type": "ItemList",
      "@id": `${canonical}#list`,
      numberOfItems: page.collection.length,
      itemListElement: page.collection.map((key, index) => {
        const item = pageMap.get(key) ?? hubPages.find((candidate) => candidate.key === key);
        return {
          "@type": "ListItem",
          position: index + 1,
          url: `${ORIGIN}${item.path}`,
          name: item.shortTitle,
        };
      }),
    });
  }
  if (page.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: page.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/png" href="/assets/logo-kmat-HD.png">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="KMAT">
  <meta property="og:locale" content="en_US">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.description)}">
  <meta property="og:image" content="${absoluteUrl(page.image)}">
  <meta property="og:image:alt" content="${escapeHtml(page.imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@kmatvision">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.description)}">
  <meta name="twitter:image" content="${absoluteUrl(page.image)}">
  <style>${baseCss}</style>
  ${jsonLd({ "@context": "https://schema.org", "@graph": graph })}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${pageHeader(currentPath)}
  <nav class="breadcrumb" aria-label="Breadcrumb"><ol>${breadcrumbs
    .map((item, index) =>
      index === breadcrumbs.length - 1
        ? `<li aria-current="page">${escapeHtml(item.name)}</li>`
        : `<li><a href="${item.path}">${escapeHtml(item.name)}</a></li>`,
    )
    .join("")}</ol></nav>
  <main id="main">
    <section class="hero">
      <div>
        <div class="eyebrow">${escapeHtml(page.eyebrow)}</div>
        <h1>${escapeHtml(page.h1)}</h1>
        <p class="lede">${escapeHtml(page.lede)}</p>
        <div class="actions">
          <a class="btn" href="/#contact">Request a quote</a>
          <a class="btn secondary" href="/videos/">Watch material trials</a>
        </div>
      </div>
      <div class="hero-media">
        <img src="${page.image}" alt="${escapeHtml(page.imageAlt)}" width="900" height="675" fetchpriority="high" decoding="async">
      </div>
    </section>
    <section class="highlights" aria-label="Key information">
      <div class="highlights-grid">
        ${page.highlights
          .map(([heading, text]) => `<div class="highlight"><strong>${escapeHtml(heading)}</strong><p>${escapeHtml(text)}</p></div>`)
          .join("")}
      </div>
    </section>
    <div class="content">
      <div class="intro">${page.intro.map((text) => `<p>${escapeHtml(text)}</p>`).join("")}</div>
      ${page.sections
        .map(
          (section) => `<section class="section" id="${section.id}">
        <h2>${escapeHtml(section.title)}</h2>
        <div class="section-body">
          ${section.paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join("")}
          ${section.bullets?.length ? `<ul>${section.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : ""}
        </div>
      </section>`,
        )
        .join("\n")}
      ${
        page.faqs?.length
          ? `<section class="faq" id="faq">
        <h2>Frequently asked questions</h2>
        <div class="faq-list">
          ${page.faqs
            .map(
              (item) => `<details><summary>${escapeHtml(item.q)}</summary><p>${escapeHtml(item.a)}</p></details>`,
            )
            .join("")}
        </div>
      </section>`
          : ""
      }
      <section class="directory" aria-labelledby="related-title">
        <div class="eyebrow">Related pages</div>
        <h2 id="related-title">Continue by model or application</h2>
        <div class="card-grid">${page.related.map((key) => card(key)).join("")}</div>
      </section>
      <section class="cta">
        <div>
          <h2>Send samples or describe your material</h2>
          <p>KMAT will review the product, required output classes and line details, then recommend a configuration and next validation step.</p>
        </div>
        <a class="btn" href="/#contact">Start an inquiry</a>
      </section>
    </div>
  </main>
  ${pageFooter()}
</body>
</html>
`;
}

function renderVideosPage() {
  const canonical = `${ORIGIN}/videos/`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Videos", path: "/videos/" },
  ];
  const videoObjects = videos.map((video, index) => ({
    "@type": "VideoObject",
    "@id": `${canonical}#video-${index + 1}`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [video.thumbnail],
    uploadDate: video.uploadDate,
    duration: `PT${video.duration}S`,
    contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
    publisher: { "@id": `${ORIGIN}/#organization` },
    isFamilyFriendly: true,
    inLanguage: "en",
  }));
  const graph = [
    orgSchema(),
    websiteSchema(),
    {
      "@type": "CollectionPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: "AI Optical Sorting Videos & Material Tests | KMAT",
      description:
        "Watch public KMAT sorter trials on pet food, herbal tea, pickled vegetables, nori and other real materials.",
      isPartOf: { "@id": `${ORIGIN}/#website` },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${ORIGIN}/assets/how-it-works/poster.jpg`,
      },
      hasPart: videoObjects.map((video) => ({ "@id": video["@id"] })),
      inLanguage: "en",
    },
    { ...breadcrumbSchema(breadcrumbs), "@id": `${canonical}#breadcrumb` },
    ...videoObjects,
  ];
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AI Optical Sorting Videos & Material Tests | KMAT</title>
  <meta name="description" content="Watch public KMAT sorter trials on pet food, herbal tea, pickled vegetables, nori, seaweed crumbs and other real materials.">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/png" href="/assets/logo-kmat-HD.png">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="KMAT">
  <meta property="og:locale" content="en_US">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="AI Optical Sorting Videos & Material Tests | KMAT">
  <meta property="og:description" content="See KMAT AI vision sorters running on pet food, herbal tea, pickled vegetables, nori and other real materials.">
  <meta property="og:image" content="${ORIGIN}/assets/how-it-works/poster.jpg">
  <meta property="og:image:alt" content="KMAT sorter demonstration">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@kmatvision">
  <meta name="twitter:title" content="AI Optical Sorting Videos & Material Tests | KMAT">
  <meta name="twitter:description" content="Public KMAT material trials on pet food, herbal tea, pickled vegetables, nori and other products.">
  <meta name="twitter:image" content="${ORIGIN}/assets/how-it-works/poster.jpg">
  <style>${baseCss}</style>
  ${jsonLd({ "@context": "https://schema.org", "@graph": graph })}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${pageHeader("/videos/")}
  <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Videos</li></ol></nav>
  <main id="main">
    <section class="hero">
      <div>
        <div class="eyebrow">Public trial library</div>
        <h1>See KMAT Sorters Running on Real Materials</h1>
        <p class="lede">Watch public material trials on pet-food ingredients, herbal teas, pickled vegetables, nori and other products. Each video opens directly on KMAT's official YouTube channel.</p>
        <div class="actions">
          <a class="btn" href="/#contact">Discuss my material</a>
          <a class="btn secondary" href="/applications/">Browse applications</a>
        </div>
      </div>
      <div class="hero-media">
        <img src="/assets/how-it-works/poster.jpg" alt="KMAT sorting machine trial on real material" width="900" height="675" fetchpriority="high" decoding="async">
      </div>
    </section>
    <section class="highlights" aria-label="Video library summary">
      <div class="highlights-grid">
        <div class="highlight"><strong>${videos.length} public trials</strong><p>Real material shown on KMAT AI vision sorting equipment.</p></div>
        <div class="highlight"><strong>Material categories</strong><p>Pet food, herbal tea, pickled vegetables, nori and seaweed crumbs.</p></div>
        <div class="highlight"><strong>Official source</strong><p>Videos are hosted by KMAT on YouTube and linked without a form gate.</p></div>
      </div>
    </section>
    <div class="content">
      <section aria-labelledby="video-list-title">
        <div class="eyebrow" style="margin-top:38px">Material trials</div>
        <h2 id="video-list-title">Watch the sorting result</h2>
        <div class="video-grid">
          ${videos
            .map(
              (video, index) => `<article class="video-card" id="video-${index + 1}">
            <a class="video-thumb" href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener" aria-label="${escapeHtml(video.title)}">
              <img src="${video.thumbnail}" alt="${escapeHtml(video.title)}" width="480" height="360" loading="lazy" decoding="async">
              <span class="play" aria-hidden="true">▶</span>
            </a>
            <div class="video-body">
              <span class="tag">${escapeHtml(video.material)} trial</span>
              <h2>${escapeHtml(video.title)}</h2>
              <p>${escapeHtml(video.description)}</p>
              <a class="text-link" href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener">Watch on YouTube <span aria-hidden="true">↗</span></a>
            </div>
          </article>`,
            )
            .join("\n")}
        </div>
        <p class="note">The demonstrations show trial runs on representative material. Final sorting rules and acceptance criteria are configured and validated for each customer's product.</p>
      </section>
      <section class="directory" aria-labelledby="video-related-title">
        <div class="eyebrow">Find the matching solution</div>
        <h2 id="video-related-title">Continue from material to machine</h2>
        <div class="card-grid">
          ${["applications/meat-seafood-pet-food", "applications/tea-and-herbs", "applications/pickled-and-fresh-produce", "applications/nori-laver", "products/optical-color-sorter", "products/kmf-multiview-belt-sorter"]
            .map((key) => card(key))
            .join("")}
        </div>
      </section>
      <section class="cta">
        <div>
          <h2>Want a trial on your own material?</h2>
          <p>Share representative good product and the foreign-material or defect classes you need to remove.</p>
        </div>
        <a class="btn" href="/#contact">Send a material inquiry</a>
      </section>
    </div>
  </main>
  ${pageFooter()}
</body>
</html>
`;
}

function videoSlug(video) {
  const base = video.title
    .toLowerCase()
    .split("|")[0]
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
  return `${video.id.toLowerCase()}-${base}`.slice(0, 110).replace(/-+$/g, "");
}

function videoPageTitle(video) {
  const shortName = video.title.split("|")[0].trim();
  return `${shortName} | KMAT`.slice(0, 65).replace(/\s+\|\s+KMAT$/i, "") + " | KMAT";
}

const videoApplicationMap = {
  "pet food": "applications/meat-seafood-pet-food",
  meat: "applications/meat-seafood-pet-food",
  poultry: "applications/meat-seafood-pet-food",
  "herbal tea": "applications/tea-and-herbs",
  tea: "applications/tea-and-herbs",
  pickle: "applications/pickled-and-fresh-produce",
  nori: "applications/nori-laver",
  other: "applications/dehydrated-vegetables",
};

const videoProducts = [
  "products/optical-color-sorter",
  "products/kmf-multiview-belt-sorter",
  "products/kmd-light-material-sorter",
];

function renderVideoDetailPage(video) {
  const pagePath = `/videos/${videoSlug(video)}/`;
  const canonical = `${ORIGIN}${pagePath}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Videos", path: "/videos/" },
    { name: video.title, path: pagePath },
  ];
  const applicationKey = videoApplicationMap[video.material] ?? "applications/dehydrated-vegetables";
  const application = pageMap.get(applicationKey);
  const relatedKeys = Array.from(new Set([applicationKey, ...videoProducts]));
  const videoObject = {
    "@type": "VideoObject",
    "@id": `${canonical}#video`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [video.thumbnail],
    uploadDate: video.uploadDate,
    duration: `PT${video.duration}S`,
    contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
    url: canonical,
    publisher: { "@id": `${ORIGIN}/#organization` },
    isFamilyFriendly: true,
    inLanguage: "en",
  };
  const graph = [
    orgSchema(),
    websiteSchema(),
    {
      "@type": "VideoPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: video.title,
      description: video.description,
      isPartOf: { "@id": `${ORIGIN}/#website` },
      about: { "@id": `${ORIGIN}${application.path}#service` },
      primaryImageOfPage: { "@type": "ImageObject", url: video.thumbnail },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
      inLanguage: "en",
    },
    { ...breadcrumbSchema(breadcrumbs), "@id": `${canonical}#breadcrumb` },
    videoObject,
    {
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Can KMAT run a trial on my own material?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Send representative conforming product plus examples of the defects and foreign material you need to remove. KMAT will review the sample and discuss the validation steps.",
          },
        },
        {
          "@type": "Question",
          name: "Does this trial guarantee the same result for every production line?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Trial footage shows a representative run. Final sorting rules and acceptance criteria are confirmed after testing your own material, feed method and output requirements.",
          },
        },
      ],
    },
  ];
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(videoPageTitle(video))}</title>
  <meta name="description" content="${escapeHtml(video.description)} Watch the official KMAT material trial and explore the matching sorting solution.">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/png" href="/assets/logo-kmat-HD.png">
  <meta property="og:type" content="video.other">
  <meta property="og:site_name" content="KMAT">
  <meta property="og:locale" content="en_US">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${escapeHtml(videoPageTitle(video))}">
  <meta property="og:description" content="${escapeHtml(video.description)}">
  <meta property="og:image" content="${video.thumbnail}">
  <meta property="og:image:alt" content="${escapeHtml(video.title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@kmatvision">
  <meta name="twitter:title" content="${escapeHtml(videoPageTitle(video))}">
  <meta name="twitter:description" content="${escapeHtml(video.description)}">
  <meta name="twitter:image" content="${video.thumbnail}">
  <style>${baseCss}</style>
  ${jsonLd({ "@context": "https://schema.org", "@graph": graph })}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${pageHeader("/videos/")}
  <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/videos/">Videos</a></li><li aria-current="page">${escapeHtml(video.material)} trial</li></ol></nav>
  <main id="main">
    <section class="hero">
      <div>
        <div class="eyebrow">${escapeHtml(video.material)} trial · ${video.duration}s</div>
        <h1>${escapeHtml(video.title)}</h1>
        <p class="lede">${escapeHtml(video.description)} This public demonstration is hosted on KMAT's official YouTube channel.</p>
        <div class="actions">
          <a class="btn" href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener">Watch on YouTube</a>
          <a class="btn secondary" href="/contact/#sample-test">Test my material</a>
        </div>
      </div>
      <div class="hero-media">
        <a href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener" aria-label="${escapeHtml(video.title)}">
          <img src="${video.thumbnail}" alt="${escapeHtml(video.title)}" width="900" height="675" loading="lazy" decoding="async">
        </a>
      </div>
    </section>
    <div class="content">
      <section class="section" id="trial-context">
        <h2>About this material trial</h2>
        <div class="section-body">
          <p>The footage shows a KMAT AI vision sorting trial on ${escapeHtml(video.material)}. It is intended to illustrate how the material is fed, inspected and separated on a representative configuration.</p>
          <p>Explore the <a href="${application.path}">${escapeHtml(application.shortTitle)} application page</a> for typical defects, sample guidance and suitable machine families, or review the <a href="/videos/">full public trial library</a>.</p>
        </div>
      </section>
      <section class="faq" id="faq">
        <h2>Frequently asked questions</h2>
        <div class="faq-list">
          <details><summary>Can KMAT run a trial on my own material?</summary><p>Yes. Send representative conforming product plus examples of the defects and foreign material you need to remove. KMAT will review the sample and discuss the validation steps.</p></details>
          <details><summary>Does this trial guarantee the same result for every production line?</summary><p>No. Trial footage shows a representative run. Final sorting rules and acceptance criteria are confirmed after testing your own material, feed method and output requirements.</p></details>
        </div>
      </section>
      <section class="directory" aria-labelledby="related-title">
        <div class="eyebrow">Related pages</div>
        <h2 id="related-title">Continue by application or machine</h2>
        <div class="card-grid">${relatedKeys.map((key) => card(key)).join("")}</div>
      </section>
      <section class="cta">
        <div>
          <h2>Send samples or describe your material</h2>
          <p>KMAT will review the product, required output classes and line details, then recommend a configuration and next validation step.</p>
        </div>
        <a class="btn" href="/contact/#sample-test">Start an inquiry</a>
      </section>
    </div>
  </main>
  ${pageFooter()}
</body>
</html>
`;
}

const companyPages = [
  {
    path: "/about/",
    title: "About KMAT | AI Optical Sorter Manufacturer | Langfang Qianmu",
    description:
      "Learn about KMAT, the export brand of Langfang Qianmu Technology Co., Ltd., an AI optical sorting machine manufacturer based in Langfang, China.",
    h1: "About KMAT · AI Visual Sorting Specialist",
    shortTitle: "About KMAT",
    eyebrow: "Company",
    image: "/assets/facility/factory.jpg",
    imageAlt: "KMAT in-house manufacturing facility in Langfang",
    lede:
      "KMAT is the export brand of Langfang Qianmu Technology Co., Ltd., headquartered in Langfang, Hebei, China. We develop and manufacture AI optical sorting machines for food and industrial materials.",
    highlights: [
      ["Legal entity", "Langfang Qianmu Technology Co., Ltd."],
      ["Headquarters", "Building #3, 29 Ruixue Road, Anci District, Langfang, Hebei, China"],
      ["Regional office", "Samut Sakhon, Thailand"],
    ],
    intro: [
      "Headquartered in Langfang, Hebei, KMAT specializes in AI-powered visual inspection and sorting technology. Our AI sorters are used in dehydrated vegetables, nuts, herbs, fresh-cut produce, pre-made meals and meat processing, helping processors address labour shortages, low efficiency and inconsistent quality.",
      "KMAT keeps R&D, manufacturing and commissioning support in-house. Each application is configured around the customer's actual material, defect classes and output requirements rather than a single universal accuracy claim.",
    ],
    sections: [
      {
        id: "what-we-make",
        title: "What KMAT manufactures",
        paragraphs: [
          "KMAT builds belt-fed optical sorters, multi-view sorting systems, piece graders and dedicated configurations for difficult food and industrial materials.",
        ],
        bullets: [
          "KMD light-material and corrosive-material belt sorters",
          "KMF multi-view belt sorters for meat, frozen and fragmented products",
          "KMHT piece graders and KMT multi-output sorting systems",
          "KMZ-RS configurations for meat floss and fine shredded product",
        ],
      },
      {
        id: "how-we-work",
        title: "From sample review to commissioning",
        paragraphs: [
          "A project starts with representative conforming product and examples of each defect or foreign-material class. KMAT reviews the material, recommends a configuration, builds and validates the sorting model, then supports installation and operator training.",
        ],
      },
      {
        id: "official-channels",
        title: "Official KMAT channels",
        paragraphs: [
          "KMAT publishes material trials and company updates across its official media channels. All official profiles and product documentation point to kmatvision.com as the single company website.",
        ],
        bullets: [
          "YouTube: https://www.youtube.com/@kmat.vision",
          "Facebook: https://www.facebook.com/profile.php?id=61598033083511",
          "Instagram: https://www.instagram.com/kmat.vision/",
          "TikTok: https://www.tiktok.com/@kmatvision",
          "X: https://x.com/kmatvision",
          "Telegram: https://t.me/kmatvision",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the relationship between KMAT and Langfang Qianmu Technology Co., Ltd.?",
        a: "KMAT is the export brand of Langfang Qianmu Technology Co., Ltd. Certificates and patents are issued to the legal entity, while KMAT is the brand used across machines, documentation and official media channels.",
      },
      {
        q: "Where is the KMAT factory located?",
        a: "The headquarters and in-house manufacturing facility are at Building #3, 29 Ruixue Road, Anci District, Langfang, Hebei, China. KMAT also operates a Thailand office in Samut Sakhon.",
      },
      {
        q: "Which website is the official KMAT website?",
        a: "https://www.kmatvision.com/ is the official KMAT website for products, applications, material trial videos, company information and inquiries.",
      },
    ],
    related: ["factory", "certifications", "products/optical-color-sorter", "videos", "contact"],
  },
  {
    path: "/factory/",
    title: "KMAT Factory & In-House Manufacturing | Optical Sorter Supplier",
    description:
      "Explore KMAT's in-house R&D, manufacturing, AI model training, commissioning and operator training facilities in Langfang, China.",
    h1: "KMAT Factory & In-House Manufacturing",
    shortTitle: "Factory",
    eyebrow: "Manufacturing",
    image: "/assets/facility/factory.jpg",
    imageAlt: "KMAT production building in Langfang",
    lede:
      "KMAT handles R&D, assembly, AI model training and commissioning support in-house, giving customers one accountable team from sample review to handover.",
    highlights: [
      ["R&D and assembly", "In-house facility in Langfang, Hebei, China"],
      ["AI model workflow", "On-site sample capture, annotation, training and validation"],
      ["Field support", "Installation, commissioning and operator training"],
    ],
    intro: [
      "KMAT's manufacturing approach is built around real-material validation. Cameras capture customer samples, good and defective pieces are labeled, and the resulting training set is used to iterate the vision model for the specific application.",
      "The same team supports commissioning and handover training, so the operating standard agreed during sample validation carries through to production.",
    ],
    sections: [
      {
        id: "facility",
        title: "Inside the facility",
        paragraphs: [
          "The Langfang facility supports machine assembly, testing, hardware inspection and export preparation.",
        ],
        bullets: [
          "In-house manufacturing and assembly",
          "Sample capture and AI image annotation",
          "Machine commissioning and operator training",
          "Export packing and preparation",
        ],
      },
      {
        id: "quality-control",
        title: "Quality control and after-sales support",
        paragraphs: [
          "KMAT provides installation and commissioning, operation guidance, troubleshooting and maintenance support. Acceptance criteria are agreed with each customer before release.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can customers visit the KMAT factory?",
        a: "Contact the KMAT sales team to arrange a visit and confirm the material samples you would like to review during the trip.",
      },
      {
        q: "Does KMAT build the sorting model for each material?",
        a: "Yes. The model is built and refined from representative customer samples and the defect classes agreed for the application.",
      },
    ],
    related: ["about", "certifications", "products", "contact"],
  },
  {
    path: "/certifications/",
    title: "KMAT Certifications, Patents & Quality Standards",
    description:
      "Review KMAT certifications held by Langfang Qianmu Technology Co., Ltd., including ISO 9001, ISO 14001, ISO 45001, CE, high-tech enterprise status and patents.",
    h1: "Certifications, Patents & Quality Standards",
    shortTitle: "Certifications",
    eyebrow: "Trust & compliance",
    image: "/assets/certs/cert_iso9001.jpg",
    imageAlt: "ISO 9001 quality management certificate",
    lede:
      "Certificates and patents are issued to Langfang Qianmu Technology Co., Ltd., the legal entity behind the KMAT export brand.",
    highlights: [
      ["Management systems", "ISO 9001, ISO 14001, ISO 45001"],
      ["Product compliance", "CE Conformity Declaration"],
      ["Innovation", "National High-Tech Enterprise, patents and software copyright"],
    ],
    intro: [
      "KMAT documents its quality, environmental and occupational safety management systems, product conformity and proprietary sorting technology. Copies of certificates can be provided during commercial review.",
    ],
    sections: [
      {
        id: "certificates",
        title: "Certifications and recognition",
        paragraphs: [
          "The following credentials are held by Langfang Qianmu Technology Co., Ltd.",
        ],
        bullets: [
          "ISO 9001 Quality Management System",
          "ISO 14001 Environmental Management System",
          "ISO 45001 Occupational Health & Safety Management System",
          "CE Conformity Declaration",
          "National High-Tech Enterprise",
          "Hebei Sci-Tech SME and Hebei Innovative SME",
          "Registered Trademark Certificate",
        ],
      },
      {
        id: "ip",
        title: "Patents and software copyright",
        paragraphs: [
          "Utility-model patents cover sorting mechanisms, conveyors and detection assemblies. KMAT also holds software copyright for its AI Auto-Training System V1.0.",
        ],
      },
      {
        id: "verification",
        title: "Document verification",
        paragraphs: [
          "For tenders, distributor onboarding or regulatory review, request the current certificate package directly from Davwill@foxmail.com.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who holds the ISO and CE certificates?",
        a: "Certificates are issued to Langfang Qianmu Technology Co., Ltd. KMAT is the company's export brand.",
      },
      {
        q: "Can I receive copies of the certificates?",
        a: "Yes. Email Davwill@foxmail.com with your company details and the documents required for your review.",
      },
    ],
    related: ["about", "factory", "products/optical-color-sorter", "contact"],
  },
  {
    path: "/contact/",
    title: "Contact KMAT | Optical Sorter Quote & Sample Test",
    description:
      "Contact KMAT for an AI optical sorting machine quote, material sample test, factory visit or regional partnership inquiry. Email Davwill@foxmail.com.",
    h1: "Contact KMAT · Quote & Sample Test",
    shortTitle: "Contact",
    eyebrow: "Get in touch",
    image: "/assets/korea/hero_shot_white.jpg",
    imageAlt: "KMAT AI optical sorting machine",
    lede:
      "Tell us what you need to sort and share representative samples or line details. KMAT will recommend a configuration and next validation step.",
    highlights: [
      ["Email", "Davwill@foxmail.com"],
      ["WhatsApp / WeChat", "+86 188 7501 8254"],
      ["Thailand office", "+66 064 483 2026"],
    ],
    intro: [
      "Use the inquiry form on the homepage or contact the sales team directly. For the fastest recommendation, describe the product, target output grades, defects or foreign material, approximate capacity and destination port.",
    ],
    sections: [
      {
        id: "sample-test",
        title: "How to prepare a material sample test",
        paragraphs: [
          "A useful sample package includes conforming product from normal production lots plus examples of every defect and foreign-material class that must be removed.",
        ],
        bullets: [
          "Good product from each expected grade or recipe",
          "Typical rejects, borderline pieces and foreign contaminants",
          "Photos or a short video of the current feeding and discharge points",
          "Target throughput, acceptance criteria, destination port and timeline",
        ],
      },
      {
        id: "offices",
        title: "Offices",
        paragraphs: [
          "Headquarters: Building #3, 29 Ruixue Road, Anci District, Langfang, Hebei, China.",
          "Thailand office: 139/9 Moo 6, Krathum Baen District, Samut Sakhon 74110, Thailand.",
        ],
      },
      {
        id: "official-channels",
        title: "Official channels",
        paragraphs: [
          "YouTube @kmat.vision · Facebook KMAT Vision Sorting · Instagram @kmat.vision · TikTok @kmatvision · X @kmatvision · Telegram @kmatvision.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I get a quote for an optical sorting machine?",
        a: "Send your material description, sample details, target output classes, capacity and destination port to Davwill@foxmail.com or submit the homepage inquiry form.",
      },
      {
        q: "Can KMAT test material that is not listed on the website?",
        a: "Yes. New materials are reviewed from representative samples before a configuration is recommended.",
      },
    ],
    related: ["about", "products/optical-color-sorter", "applications", "videos", "factory"],
  },
];

for (const page of products) {
  page.schemaProduct = page.slug === "optical-color-sorter" ? "KMAT AI optical and color sorter machine" : `KMAT ${page.shortTitle}`;
}
for (const page of applications) {
  page.schemaService = page.h1;
}

for (const page of hubPages) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: page.shortTitle, path: page.path },
  ];
  const output = path.join(ROOT, page.path, "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, renderGenericPage(page, page.path, crumbs), "utf8");
}

for (const page of products) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products/" },
    { name: page.shortTitle, path: page.path },
  ];
  const output = path.join(ROOT, page.path, "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, renderGenericPage(page, "/products/", crumbs), "utf8");
}

for (const page of applications) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Applications", path: "/applications/" },
    { name: page.shortTitle, path: page.path },
  ];
  const output = path.join(ROOT, page.path, "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, renderGenericPage(page, "/applications/", crumbs), "utf8");
}

await mkdir(path.join(ROOT, "videos"), { recursive: true });
await rm(path.join(ROOT, "videos"), { recursive: true, force: true });
await mkdir(path.join(ROOT, "videos"), { recursive: true });
await writeFile(path.join(ROOT, "videos/index.html"), renderVideosPage(), "utf8");

for (const page of companyPages) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: page.shortTitle, path: page.path },
  ];
  const output = path.join(ROOT, page.path, "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, renderGenericPage(page, page.path, crumbs), "utf8");
}

const videoDetailPaths = [];
for (const video of videos) {
  const pagePath = `/videos/${videoSlug(video)}/`;
  const output = path.join(ROOT, pagePath, "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, renderVideoDetailPage(video), "utf8");
  videoDetailPaths.push(pagePath);
}

const staticPages = [
  "/",
  "/privacy.html",
  "/policies/returns.html",
  "/policies/delivery.html",
  ...hubPages.map((page) => page.path),
  ...products.map((page) => page.path),
  ...applications.map((page) => page.path),
  ...companyPages.map((page) => page.path),
  "/videos/",
  ...videoDetailPaths,
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages
  .map(
    (url) => `  <url>
    <loc>${ORIGIN}${url}</loc>
    <lastmod>${TODAY}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
await writeFile(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");

console.log(
  `Generated ${products.length} product pages, ${applications.length} application pages, ${hubPages.length} hubs, the videos page and a ${staticPages.length}-URL sitemap.`,
);
