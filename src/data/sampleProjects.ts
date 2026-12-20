import type {
  ClassLevel,
  ProjectDifficulty,
  ProjectSubject,
  ProjectType,
  PublicationStatus,
  SchoolProject,
} from '../types/project';

export const CLASS_LEVELS: readonly ClassLevel[] = [6, 7, 8, 9, 10, 11, 12];

export const PROJECT_SUBJECTS: readonly ProjectSubject[] = [
  'Science',
  'Physics',
  'Chemistry',
  'Biology',
  'Mathematics',
  'Social Science',
];

export const PROJECT_TYPES: readonly ProjectType[] = [
  'Working Model',
  'Chart',
  '3D Model',
  'Experiment',
];

export const PROJECT_DIFFICULTIES: readonly ProjectDifficulty[] = [
  'Beginner',
  'Intermediate',
  'Advanced',
];

export const PUBLICATION_STATUSES: readonly PublicationStatus[] = [
  'draft',
  'published',
  'archived',
];

export const SAMPLE_HOMEPAGE_PROJECTS: readonly SchoolProject[] = [
  {
    id: 'solar-water-purifier',
    slug: 'solar-water-purifier',
    title: 'Solar Water Purifier Model',
    shortDescription:
      'Multi-layer gravel, sand, and activated charcoal filtration column with pre-settling and a 6V solar DC pump to demonstrate turbidity separation (non-potable test water).',
    detailedDescription:
      'This working classroom filtration model combines solar-powered water circulation with gravity-fed physical filtration. Students first pre-settle and strain muddy test water to protect the submersible 6V DC pump and prevent rapid clogging, then pump the pre-strained water into transparent chambers containing coarse gravel, fine washed sand, and granular activated charcoal.',
    classes: [6, 7, 8],
    classLabel: 'Classes 6–8',
    subject: 'Science',
    projectType: 'Working Model',
    difficulty: 'Beginner',
    estimatedCompletionTime: '2–3 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 220,
      maxInr: 350,
      note: 'Estimated local stationery and electronics kit pricing in INR; assumes two reused household clear cups for side-by-side turbidity comparison (kept non-food after demonstration) and a sturdy reused carton collar/support stand at zero additional cost.',
    },
    materials: [
      {
        name: 'Transparent plastic bottles or clear containers (4 pieces: settling container, pump reservoir, filter column, and collection jar)',
        quantity: 4,
        unit: 'pieces',
        estimatedPriceInr: 40,
        alternativeMaterial: 'Four clean 1-liter PET water bottles or clear kitchen jars',
      },
      {
        name: 'Granular activated charcoal',
        quantity: 150,
        unit: 'grams',
        estimatedPriceInr: 60,
        alternativeMaterial: 'Aquarium filter carbon pellets',
      },
      {
        name: 'Washed fine river sand',
        quantity: 250,
        unit: 'grams',
        estimatedPriceInr: 25,
      },
      {
        name: 'Clean coarse gravel / pebbles',
        quantity: 250,
        unit: 'grams',
        estimatedPriceInr: 25,
      },
      {
        name: '6V mini solar panel with 3–6V submersible DC pump',
        quantity: 1,
        unit: 'kit',
        estimatedPriceInr: 150,
        alternativeMaterial: 'Separate 6V solar cell and 5V micro pump',
      },
      {
        name: 'Flexible vinyl tubing, cotton filter cloth, fine mesh pre-strainer, rubber bands, and stiff cardboard base with cutout ring-collar support stand',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 35,
        alternativeMaterial: 'Sturdy reused corrugated cardboard carton cut into a wide slotted collar stand at zero extra cost',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Prepare the filtration chamber and pump pre-strainer',
        instruction:
          'Cut the base cleanly off one transparent bottle (with adult supervision) and secure two layers of clean cotton cloth over the bottle neck using a rubber band to hold the filter media. Wrap a small piece of fine mesh or cotton cloth loosely around the pump intake as a pre-strainer.',
        tip: 'Wash the sand and gravel thoroughly in clean water beforehand so loose dust does not cloud the filtered output.',
      },
      {
        stepNumber: 2,
        title: 'Pack the filtration layers from bottom to top',
        instruction:
          'Add a 3 cm bottom layer of fine washed sand above the cloth, followed by a 4 cm layer of activated charcoal, a second 3 cm layer of fine sand, and a 4 cm top layer of coarse gravel.',
      },
      {
        stepNumber: 3,
        title: 'Build a stable carton stand and mount the inverted column above the jar',
        instruction:
          'Cut a snug circular collar opening into a wide-base sturdy cardboard carton stand (from reused carton stock or the flat cardboard support board) and tape the stand squarely onto the flat base directly over the clear collection jar labeled "Filtered Test Water — Do Not Drink". Seat the packed filter bottle inverted (neck pointing downward into the jar opening with its wider shoulder supported inside the cardboard collar ring—never balanced loosely on the jar rim) so the column stays stable and cannot easily tip over during pumping.',
      },
      {
        stepNumber: 4,
        title: 'Pre-settle, pre-strain, and submerge the solar pump',
        instruction:
          'Keep all four containers seated steadily on the flat base. Stir muddy test water in the settling jar and let coarse silt settle for 5–10 minutes, then decant through a cloth/mesh strainer into the supply reservoir to protect the pump impeller from grit. Submerge the 3–6V DC pump completely underwater inside its pre-strainer before connecting the leads to the 6V solar panel, and route the vinyl tubing securely to the top gravel layer.',
        tip: 'Never run the submersible pump dry—keep its intake fully underwater whenever the 6V solar panel faces direct sunlight (typical indoor desk lamps are often too weak to start the pump).',
      },
      {
        stepNumber: 5,
        title: 'Compare water clarity and clean up safely',
        instruction:
          'Run the pump for several minutes while keeping the supply tank topped up, pour small samples into two reused household clear cups (kept strictly non-food and labeled as test water—not additional purchases) to compare pre-settled input against filtered output water, then disconnect the panel and wash your hands thoroughly with soap and water.',
      },
    ],
    educationalExplanation:
      'Water filtration separates suspended solids and odor-causing impurities using settling, particle-size sieving, and adsorption. Pre-settling drops heavy mud before pumping so the micro-pump impeller does not jam and the filter bed does not clog immediately. Inside the column, coarse gravel traps larger debris first, fine sand traps smaller silt particles through narrow pore spaces, and activated charcoal provides a porous carbon surface that adsorbs dissolved organic pigments and odors—though physical and charcoal filtration alone do not remove dissolved mineral salts or microbial pathogens, so filtered output is strictly non-potable. The 6V solar photovoltaic cell converts light energy directly into low-voltage direct current to drive the pump.',
    learningObjectives: [
      'Explain how pre-settling, pre-straining, and multi-stage physical filtration remove progressively smaller suspended impurities.',
      'Describe the role of activated charcoal adsorption compared to mechanical sieving in sand and gravel—and why filtered water still is not safe to drink.',
      'Demonstrate energy conversion from sunlight to electrical energy and mechanical fluid pumping.',
    ],
    safetyInstructions: [
      'Demonstration only: filtered test water from a classroom model is not microbiologically sterile, may still contain dissolved salts or microbes, and must never be drunk.',
      'Never run the submersible DC pump dry; keep it completely submerged in pre-strained water whenever connected to the 6V solar panel to avoid motor overheating.',
      'Wash hands thoroughly with soap and clean water immediately after handling muddy test water, wet charcoal, and demonstration containers.',
      'An adult must perform all cutting of plastic bottles and mounting supports; never connect the water pump to household AC mains power.',
    ],
    imageReferences: [
      {
        visualKey: 'solar-purifier',
        alt: 'ILLUSTRATIVE ONLY, NOT PHYSICALLY VALIDATED: stacked-acrylic demonstration model depicting pre-settling chamber, pre-strainer, submersible DC pump, gravel, sand, activated charcoal layers, and non-potable filtered test water beaker (actual student build uses the four-bottle tubing arrangement)',
        caption: 'ILLUSTRATIVE ONLY — NOT PHYSICALLY VALIDATED. Illustrative stacked-acrylic demonstration setup depicting a rigid tiered acrylic tower with shared pre-strainer, gravel, sand, and charcoal stages; actual student builds use the four-bottle tubing arrangement listed below, not the depicted acrylic tower (non-potable test water only — filtered water must never be drunk).',
      },
    ],
    isFeatured: true,
    publicationStatus: 'published',
  },
  {
    id: 'electromagnetic-crane',
    slug: 'electromagnetic-crane',
    title: 'Electromagnetic Lifting Crane',
    shortDescription:
      'Three-pulley 28 SWG copper solenoid crane powered strictly by two 1.5V AA alkaline cells and toggle switch to demonstrate controllable magnetic attraction.',
    detailedDescription:
      'Students build a counterbalanced wooden (or laminated-cardboard) crane frame fitted with three guide pulleys, a fixed lower tie-off cleat, a suspension cord, and a lower-heating electromagnet wound with 20 m of 28 SWG insulated copper wire around an insulated M12 × 100 mm steel bolt. Powered strictly by two ordinary 1.5V AA alkaline cells (3V) through a toggle switch after adult-supervised physical testing, the crane demonstrates magnetic pick-up and release of light steel paperclips.',
    classes: [8, 9, 10],
    classLabel: 'Classes 8–10',
    subject: 'Physics',
    projectType: 'Working Model',
    difficulty: 'Intermediate',
    estimatedCompletionTime: '2–3 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 280,
      maxInr: 420,
      note: 'Estimated hardware and school electronics store pricing in INR; core insulating sleeves and washer discs use scrap paper/cardstock at zero added cost.',
    },
    materials: [
      {
        name: 'Wooden strips and base board',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 120,
        alternativeMaterial: 'Heavy corrugated cardboard layered and glued solid for rigidity',
      },
      {
        name: 'Enameled insulated copper wire (28 SWG, ~0.38 mm) with fine sandpaper strip',
        quantity: 20,
        unit: 'meters',
        estimatedPriceInr: 90,
      },
      {
        name: 'M12 × 100 mm mild steel / soft iron bolt with 3 nuts and 2 wide flat washers',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 25,
        alternativeMaterial: '10 cm soft iron nail with glued thick cardboard end washers (narrower ~4–5 mm shank yields higher turn count in extra layers for 20 m rather than ~380–430 turns)',
      },
      {
        name: '2 × AA (3V) battery holder with two ordinary non-rechargeable 1.5V AA alkaline cells only',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 70,
      },
      {
        name: 'Single-pole toggle switch, insulated connecting wires, and electrical insulating tape',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 40,
      },
      {
        name: 'Steel paperclips (test load)',
        quantity: 20,
        unit: 'pieces',
        estimatedPriceInr: 15,
      },
      {
        name: 'M4 machine bolts with nuts and wide flat washers (5 sets: 1 boom pivot, 3 pulley axles, and 1 fixed lower tie-off cleat bolt)',
        quantity: 5,
        unit: 'sets',
        estimatedPriceInr: 20,
        alternativeMaterial: 'Bamboo skewer axles (separate household/craft item, not included in the M4 bolt set) with glued collar washers cut from scrap cardboard',
      },
      {
        name: 'Small plastic or wooden craft pulleys (3 pieces: boom tip, upper upright tower, and lower boom guide) with 1 m nylon suspension cord',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 20,
        alternativeMaterial: 'Smooth plastic thread spools or layered cardboard disc pulleys with strong cotton twine',
      },
      {
        name: 'PVA craft glue (for wood or layered-cardboard frame joints)',
        quantity: 1,
        unit: 'bottle',
        estimatedPriceInr: 20,
        alternativeMaterial: 'Carpenter wood adhesive',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Assemble the crane base, upright tower, and bolted boom pivot',
        instruction:
          'Glue and gusset the twin upright support posts securely onto the weighted base board, then attach the angled boom arm between the twin posts using an M4 machine bolt, wide flat washers, and nut (or, if substituting bamboo skewer axles on a layered cardboard frame, obtain wooden skewers separately and lock them with glued scrap-cardboard collar washers—avoid wood screws in cardboard).',
      },
      {
        stepNumber: 2,
        title: 'Insulate the M12 bolt core and wind the 28 SWG solenoid coil',
        instruction:
          'Space two wide flat washers and nuts ~50 mm apart along the M12 × 100 mm bolt (leaving ~20 mm pole tip at the bottom and ~20 mm threaded shank at the top for Step 3 locknut). Protect the wire from sharp steel threads and washer burrs by wrapping 2–3 smooth layers of electrical insulating tape (or paper) around the 50 mm core span and fitting punched thin paper/cardstock discs inside both flat washers. Leave a 15 cm start lead, wind the 20 m of 28 SWG wire tightly and evenly in neat layers (~380–430 turns on the insulated M12 core; turn count varies with core diameter and liner thickness), leave a 15 cm end lead, and wrap a protective layer of electrical tape over the finished coil to prevent loosening.',
        tip: 'Gently sand enamel off ONLY the outer 1.5 cm tip of each 15 cm lead—never nick or strip enamel anywhere else along the wire—so the thin 0.38 mm copper does not snap or short.',
      },
      {
        stepNumber: 3,
        title: 'Mount all three pulleys, route the cord, and tie off at the lower cleat',
        instruction:
          'Install Pulley 1 at the boom tip, Pulley 2 on the upper upright tower, and Pulley 3 under the lower tail of the boom using M4 axle bolts. Trap a wire loop or cord collar tightly under the third locknut at the top of the electromagnet bolt, route the 1 m nylon cord over Pulley 1, across over Pulley 2, and down under Pulley 3, then wrap the free end securely around a fixed M4 tie-off cleat bolt on the lower tower/base to set hanging height.',
      },
      {
        stepNumber: 4,
        title: 'Wire the 3V alkaline holder, switch, and fully insulated joints (cells removed)',
        instruction:
          'With all AA cells removed from the holder, mount the battery holder and toggle switch on the base, route insulated connecting wires in a series loop with a small slack loop at the pivot, twist each stripped 1.5 cm coil tip cleanly to its matching connecting wire, and wrap every bare splice and terminal completely with electrical insulating tape so no exposed copper can touch the bolt, switch body, or adjacent lead. Ask an adult to inspect wiring and insulation before inserting two ordinary 1.5V AA alkaline cells.',
      },
      {
        stepNumber: 5,
        title: 'Verify adult-supervised physical test and check warmth strictly',
        instruction:
          'Before student classroom use, an adult must test the completed build briefly with two ordinary 1.5V AA alkaline cells to confirm joints stay cool and secure. Flip the switch ON only while testing whether the bolt picks up light steel paperclips one or a few at a time (actual pickup varies with cell condition, contact quality, and winding neatness and is not fixed or guaranteed), switch OFF immediately after lowering to release them, and remove one AA cell whenever checking warmth, adjusting parts, or finishing.',
      },
    ],
    educationalExplanation:
      'When electric current flows through a coiled conductor, each turn contributes magnetic flux along the steel bolt core. Using 20 m of 28 SWG copper wire (~0.376–0.38 mm diameter, cross-sectional area ~0.111 mm², assumed annealed copper resistivity ρ ≈ 1.724 × 10⁻⁸ Ω·m at 20 °C) gives ~3.1 Ω bare DC resistance (~3.3 Ω nominal external loop with leads/switch), fitting ~380–430 turns on an insulated M12 × 100 mm bolt (~50 mm span; narrower cores take more turns in extra layers). With two fresh 1.5V AA alkaline cells (3.0V nominal, ~0.3–0.6 Ω internal resistance), analytical design estimates are ~0.7–0.85 A, ~1.6–2.2 W coil heating, and ~0.2–0.35 W internal battery heating. However, theoretical calculations alone do NOT prove thermal safety or guarantee pickup capacity—voltage, cell state, and coil winding vary, and adult-supervised physical prototype testing is required before student use.',
    learningObjectives: [
      'Demonstrate Oersted’s principle that an electric current generates a magnetic field.',
      'Explain why winding 28 SWG wire over an insulated core increases resistance to reduce heating compared with thicker low-resistance wire.',
      'Compare temporary electromagnets with permanent magnets and apply safe alkaline-cell disconnection and joint-insulation practices.',
    ],
    safetyInstructions: [
      'An adult must perform enamel sanding, pivot-hole boring, insulated-splice inspection before inserting batteries, and the supervised physical temperature/insulation test before student classroom use (direct adult supervision is required throughout).',
      'Power strictly with two ordinary non-rechargeable 1.5V AA alkaline cells (3V nominal) only; never use 3.7V lithium-ion (14500) cells, rechargeable lithium-ion cells, higher-voltage battery packs, or AC supplies.',
      'Always switch OFF immediately after each lift test, gently touch-check the insulated coil and battery pack with the back of a finger, and remove one AA cell immediately if either feels warm, when unattended, or during storage.',
    ],
    imageReferences: [
      {
        visualKey: 'electromagnetic-crane',
        alt: 'ILLUSTRATIVE ONLY, NOT PHYSICALLY VALIDATED: wooden electromagnetic crane showing three guide pulleys, suspension cord, copper solenoid coil with exposed uninsulated leads, Duracell/BATTERY 3V pack label (actual build requires two ordinary non-rechargeable 1.5V alkaline AA cells), toggle switch, no visible lower tie-off cleat, and ~10–12 illustrative paperclips',
        caption: 'ILLUSTRATIVE ONLY — NOT PHYSICALLY VALIDATED. The illustration shows exposed uninsulated coil leads (actual builds must fully insulate splices/terminals), a Duracell/BATTERY 3V pack depiction (actual build requires strictly two ordinary non-rechargeable 1.5V alkaline AA cells), a lower tie-off cleat that is not visibly depicted, and approximately 10–12 paperclips that are illustrative and unvalidated; thermal safety and pickup performance are NOT PHYSICALLY VALIDATED.',
      },
    ],
    isFeatured: true,
    publicationStatus: 'published',
  },
  {
    id: 'natural-ph-indicator-lab',
    slug: 'natural-ph-indicator-lab',
    title: 'Natural Acid-Base pH Indicator Lab',
    shortDescription:
      'Controlled color-shift experiment using red cabbage anthocyanin extract to classify common household acids, neutrals, and bases.',
    detailedDescription:
      'Students prepare a safe plant-based pH indicator by steeping chopped red cabbage leaves in warm water to extract anthocyanin pigments. Testing 10 ml per sample of lemon juice, diluted white vinegar (1:1 with drinking water), drinking water, baking soda solution (½ tsp dissolved in 50 ml drinking water), and mild liquid soap solution (a few drops diluted in 20 ml water) produces a clear visual color gradient across acidic, neutral, and mildly alkaline solutions. For the baking soda and mild soap pair, 70 ml total liquid is prepared (50 ml + 20 ml), while 20 ml total is used for testing (10 ml per sample). Mild liquid soap is near-neutral to mildly alkaline, with actual pH varying by product—do not assume a fixed value without measurement.',
    classes: [7, 8, 9, 10],
    classLabel: 'Classes 7–10',
    subject: 'Chemistry',
    projectType: 'Experiment',
    difficulty: 'Beginner',
    estimatedCompletionTime: '1–2 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 120,
      maxInr: 180,
      note: 'Estimated kitchen-supply and basic stationery test-tube cost in INR; varies if school lab glassware is borrowed. Household preparation tools (heat-safe bowl, strainer, adult-only kitchen knife, measuring cup/spoon, white paper backdrop, and marker/labels) are reused items at ₹0 added cost.',
    },
    materials: [
      {
        name: 'Fresh red cabbage',
        quantity: 200,
        unit: 'grams',
        estimatedPriceInr: 45,
      },
      {
        name: 'Clear plastic or glass test tubes with rack',
        quantity: 5,
        unit: 'pieces',
        estimatedPriceInr: 60,
        alternativeMaterial: 'Five identical clear small glass jars or disposable cups',
      },
      {
        name: 'Fresh lemon juice and white vinegar (acidic samples; 10 ml per test sample, 20 ml total per pair; dilute vinegar 1:1 with drinking water)',
        quantity: 20,
        unit: 'ml',
        estimatedPriceInr: 20,
      },
      {
        name: 'Baking soda and mild liquid soap (70 ml total prepared: ½ tsp baking soda in 50 ml water + a few drops of mild soap diluted in 20 ml water; 20 ml total used—10 ml per sample; actual soap pH varies by product)',
        quantity: 20,
        unit: 'ml',
        estimatedPriceInr: 20,
      },
      {
        name: 'Clean drinking water and plastic droppers',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 15,
      },
      {
        name: 'Household preparation tools: heat-safe bowl, strainer, kitchen knife (adult-only), measuring cup/spoon, white paper backdrop, and marker/labels',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
        alternativeMaterial: 'Reused household or classroom tools at zero added cost',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Extract the natural anthocyanin indicator',
        instruction:
          'An adult must finely shred three red cabbage leaves using the kitchen knife and safely handle and pour 250 ml of warm water into a heat-safe bowl; let steep for 15 minutes until deep purple, and have an adult strain out the solid leaves once cooled enough to handle safely.',
      },
      {
        stepNumber: 2,
        title: 'Label five clean test containers',
        instruction:
          'Arrange five clear tubes or cups in order and label them: 1. Lemon Juice, 2. Diluted Vinegar, 3. Clean Water (Control), 4. Baking Soda Solution, and 5. Mild Soap Solution.',
      },
      {
        stepNumber: 3,
        title: 'Add equal sample volumes',
        instruction:
          'Pour 10 ml of each labeled test liquid into its matching container, keeping Clean Water as the neutral reference control.',
      },
      {
        stepNumber: 4,
        title: 'Introduce the indicator and swirl gently',
        instruction:
          'Use a clean dropper to add 5 ml of purple cabbage extract to each tube, gently swirl each container, and wait 30 seconds for the pigment equilibrium color to stabilize.',
        tip: 'Place a sheet of white paper behind the test tube rack so subtle pink, violet, blue, and green hues stand out clearly.',
      },
      {
        stepNumber: 5,
        title: 'Record colors and classify pH ranges',
        instruction:
          'Document each resulting color alongside its acid, neutral, or base classification on a structured observation chart.',
      },
    ],
    educationalExplanation:
      'Red cabbage leaves contain water-soluble flavonoid pigments called anthocyanins. The molecular structure of anthocyanin changes reversibly depending on hydrogen ion (H+) concentration in solution, which alters which wavelengths of visible light the molecule absorbs. In acidic solutions (low pH, higher H+ concentration), anthocyanin appears bright pink or red; near neutral pH 7 it remains purple-violet; and in basic/alkaline solutions (higher pH), it shifts toward blue and bluish-green. Mild liquid soap is typically near-neutral to mildly alkaline, with actual pH varying by product formulation, so do not assign a fixed pH value without measuring it (for example, with calibrated pH paper or a pH meter).',
    learningObjectives: [
      'Distinguish acids, neutral substances, and bases using repeatable colorimetric observations.',
      'Explain the role of a neutral control sample in a fair chemistry experiment.',
      'Relate hydrogen ion concentration (pH scale 0–14) to reversible natural indicator color changes.',
    ],
    safetyInstructions: [
      'An adult must perform all knife cutting and shredding of red cabbage leaves and control all handling, pouring, and straining of hot or warm water.',
      'Use only mild household food and soap samples—never mix strong mineral acids, drain cleaners, or bleach. If using glass test tubes or glass jars, an adult must handle, place, and remove them to prevent breakage.',
      'Wear splash-safe eye protection if available, avoid eye contact, never taste any test mixtures, protect the table against purple cabbage stains and wipe spills immediately, and wash hands thoroughly after completing the experiment.',
    ],
    imageReferences: [
      {
        visualKey: 'chemistry-diagram',
        alt: 'Technical diagram of natural acid-base pH indicator test tubes spanning illustrative household acidic, neutral, and mildly alkaline solutions (actual mild soap pH varies by product)',
        caption: 'Illustrative household pH color scale using red cabbage anthocyanin extract; mild soap is near-neutral to mildly alkaline (actual pH varies by product, not fixed without measurement).',
      },
    ],
    isFeatured: true,
    publicationStatus: 'published',
  },
  {
    id: 'plant-cell-3d-cross-section',
    slug: 'plant-cell-3d-cross-section',
    title: 'Plant Cell 3D Cross-Section',
    shortDescription:
      'Handcrafted straight-walled foam-board and opaque modeling clay cross-section highlighting chloroplasts, central vacuole, nucleus, and cell wall landmarks.',
    detailedDescription:
      'This tactile Biology 3D model depicts a eukaryotic plant cell in cutaway relief. Using a rigid chamfered octagonal 5 mm foam-board tray to represent the outer cell wall and plasma membrane, students sculpt distinct organelles from opaque air-dry modeling clay—including the nucleus, rough endoplasmic reticulum, large central vacuole, chloroplasts, mitochondria, and Golgi body—and tag each part with clean identification flags.',
    classes: [6, 7, 8, 9],
    classLabel: 'Classes 6–9',
    subject: 'Biology',
    projectType: '3D Model',
    difficulty: 'Beginner',
    estimatedCompletionTime: '3–4 hours assembly + 24–48 hours drying',
    estimatedBudget: {
      currency: 'INR',
      minInr: 180,
      maxInr: 260,
      note: 'Estimated craft stationery cost in INR; actual spending varies with clay pack size and reusable paints.',
    },
    materials: [
      {
        name: '5 mm foam board or heavy cardboard sheet (30 × 25 cm)',
        quantity: 1,
        unit: 'sheet',
        estimatedPriceInr: 60,
      },
      {
        name: 'Assorted air-dry modeling clay packs',
        quantity: 4,
        unit: 'packs',
        estimatedPriceInr: 100,
        alternativeMaterial: 'Homemade salt-dough colored with poster paint (shape and dry salt-dough organelles completely separately before gluing; air-dry 24–48 hours or optionally bake on parchment under adult supervision at low oven heat ~90–100 °C—never place the foam-board frame or PVA-glued assembly in an oven)',
      },
      {
        name: 'Non-toxic acrylic or poster paint set',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 50,
      },
      {
        name: 'Wooden toothpicks, white paper strips, and craft glue',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 25,
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Build the straight-walled cell wall tray and cytoplasm base',
        instruction:
          'From the single 30 × 25 cm (300 × 250 mm), 5 mm thick foam-board or heavy cardboard sheet, follow the proposed (mathematically laid out, not physically validated) 17-piece nesting using a conservative 3.0 mm total cutting lane (provisionally 0.5 mm unverified blade kerf plus 2.5 mm post-cut clearance; base touches the sheet’s left and bottom edges, assuming square factory edges): cut a chamfered octagonal (straight-sided beveled rectangle) base measuring 240 × 190 mm with four 25 × 25 mm, 45° corner chamfers; cut eight 15 mm-high straight mitered outer rim strips (22.5° end miters) glued ON TOP of the base edges for the outer cell wall (230 × 180 mm inner cavity); form the thinner inner plasma membrane border from sheet offcuts as eight 5 mm-thick strips standing 8 mm high against the inside of the outer rim (leaving a 220 × 170 mm clear cytoplasm cavity; or use rolled green clay); and paint the interior pale green for cytoplasm.',
      },
      {
        stepNumber: 2,
        title: 'Sculpt the opaque clay central vacuole and nucleus',
        instruction:
          'Shape a large opaque matte sky-blue flattened bean-shaped oval from air-dry modeling clay for the central vacuole occupying roughly one-third of the interior, and sculpt a spherical purple cutaway nucleus with a darker nucleolus beside it.',
      },
      {
        stepNumber: 3,
        title: 'Add rough ER, chloroplasts, mitochondria, and Golgi body',
        instruction:
          'Arrange folded clay ribbons dotted with tiny beads around the nucleus for the rough endoplasmic reticulum, then form green oval chloroplasts with stacked disc ridges (thylakoid grana), orange oval mitochondria with folded inner cristae ridges, and curved ribbon stacks for the Golgi body.',
        tip: 'Press air-dry clay shapes onto PVA craft glue on the tray and let dry flat for 24–48 hours. If choosing the optional homemade salt-dough alternative instead, dry or bake (adult-supervised ~90–100 °C on parchment) all salt-dough organelles separately until hard and cool BEFORE gluing them to the tray—never place the foam-board tray or PVA-glued assembly inside an oven.',
      },
      {
        stepNumber: 4,
        title: 'Attach clean organelle label flags',
        instruction:
          'Fold neat white paper strips over toothpicks, print each organelle name clearly (Nucleus, Rough ER, Chloroplast, Mitochondria, Vacuole, Golgi Body, Cell Wall, Cytoplasm, and Plasma Membrane), and insert each flag into its matching structure without obscuring adjacent labels.',
      },
      {
        stepNumber: 5,
        title: 'Prepare a one-page function key',
        instruction:
          'Write a brief companion card summarizing each organelle’s biological role to display beside the cured 3D model during classroom review.',
      },
    ],
    educationalExplanation:
      'A plant cell is a eukaryotic cell distinguished from an animal cell by a rigid cellulose cell wall, photosynthetic chloroplasts, and a prominent central vacuole. The straight-sided polygonal cell wall frame illustrates how cellulose walls give plant cells fixed structural support and resist osmotic bursting, chloroplasts capture sunlight energy to synthesize glucose during photosynthesis, the central vacuole maintains turgor pressure and stores water, the nucleus coordinates genetic expression, rough ER assists protein synthesis, and mitochondria carry out aerobic cellular respiration to supply ATP.',
    learningObjectives: [
      'Identify major eukaryotic plant cell organelles and describe their relative spatial proportions.',
      'Explain key structural differences between plant cells and animal cells (cell wall, chloroplasts, large central vacuole).',
      'Connect each organelle’s form—such as folded mitochondrial cristae or stacked grana—to its physiological function.',
    ],
    safetyInstructions: [
      'An adult must perform all scoring, straight cutting, and miter cutting of thick 5 mm foam board or cardboard whenever cutting tools or a craft knife are used.',
      'Optional salt-dough oven drying (~90–100 °C on parchment) requires adult supervision and applies strictly to unmounted dough organelles before cooling and gluing—never place the foam-board tray or PVA-glued assembly inside an oven.',
      'Use non-toxic, water-based modeling clay and poster/acrylic paints in a ventilated area, and handle pointed toothpicks carefully when inserting label flags.',
    ],
    imageReferences: [
      {
        visualKey: 'plant-cell',
        alt: 'Top-view Biology 3D model of a plant cell in a chamfered octagonal foam-board tray showing opaque matte sky-blue clay vacuole and labeled Nucleus, Rough ER, Chloroplast, Mitochondria, Golgi Body, Cell Wall, Cytoplasm, and Plasma Membrane',
        caption: 'Top-down 3D cutaway plant cell model on a straight-walled octagonal foam-board tray with opaque clay organelles and Rough ER label flag.',
      },
    ],
    isFeatured: true,
    publicationStatus: 'published',
  },
  {
    id: 'trigonometry-height-clinometer',
    slug: 'trigonometry-height-clinometer',
    title: 'Trigonometry Height Clinometer',
    shortDescription:
      'Cardboard protractor sighting instrument with weighted plumb line applying tangent ratios to measure campus buildings and trees.',
    detailedDescription:
      'Students construct an accurate angle-of-elevation clinometer from stiff cardboard, a 180-degree protractor scale (0°–180° centered at 90°), a straight sighting straw, and a weighted cotton plumb line suspended from a center brass split pin. By sighting the top of a school building or flagpole from a measured horizontal distance and adding observer eye height, students calculate real-world heights on a graph paper calculation sheet using right-triangle tangent ratios.',
    classes: [9, 10, 11, 12],
    classLabel: 'Classes 9–12',
    subject: 'Mathematics',
    projectType: 'Working Model',
    difficulty: 'Intermediate',
    estimatedCompletionTime: '1–2 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 80,
      maxInr: 140,
      note: 'Estimated stationery cost in INR; most components can be assembled from standard geometry box and household items.',
    },
    materials: [
      {
        name: 'Stiff corrugated cardboard (25 × 15 cm)',
        quantity: 1,
        unit: 'sheet',
        estimatedPriceInr: 20,
      },
      {
        name: 'Printed or hand-drawn 180-degree protractor scale (10–11 cm radius)',
        quantity: 1,
        unit: 'sheet',
        estimatedPriceInr: 10,
        alternativeMaterial:
          'Standard 180-degree plastic school protractor (~5–6 cm radius) centered on a 22 × 11 cm cardboard semicircle with 10° tick rays extended outward',
      },
      {
        name: 'Straight rigid drinking straw',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 5,
      },
      {
        name: 'Brass split pin (paper fastener), 25 cm cotton thread, small metal washer weight, and adhesive tape',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 25,
        alternativeMaterial:
          'Knotted cotton thread backed by a small cardboard washer button if a brass split pin is unavailable',
      },
      {
        name: 'Measuring tape (5 m fiberglass tape or 1.5 m tape with pre-measured cord) and graph paper calculation sheet',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 50,
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Cut and mark the 180-degree protractor semicircle',
        instruction:
          'Cut a clean semicircle of 10–11 cm radius (22 × 11 cm max) from the 25 × 15 cm stiff cardboard and mark clear monotonic graduations from 0° at the left straight edge through 90° along the vertical bottom perpendicular to 180° at the right straight edge. If using a smaller (~5–6 cm radius) plastic school protractor instead, center it flush along the top straight edge of the 22 × 11 cm cardboard semicircle, tape it down, and use a ruler to extend its 10° tick rays outward onto the cardboard rim.',
      },
      {
        stepNumber: 2,
        title: 'Mount the sighting straw along the straight top edge',
        instruction:
          'Tape the straight drinking straw firmly along the flat top diameter edge of the cardboard semicircle so your line of sight runs parallel to the 0°–180° baseline.',
      },
      {
        stepNumber: 3,
        title: 'Attach the center-vertex split pin and weighted plumb line',
        instruction:
          'Pierce a tiny hole at the exact center vertex just below the straw, insert the brass split pin cleanly (opening its legs flat on the back), tie a 25 cm cotton thread loop snugly around the pin shank on the front face, and tie the metal washer weight at the bottom so the string hangs straight down freely.',
        tip: 'Verify that when the sighting straw is held perfectly horizontal, the vertical plumb line crosses directly over the 90° center mark (meaning 0° elevation).',
      },
      {
        stepNumber: 4,
        title: 'Measure distance and angle of elevation outdoors',
        instruction:
          'Stand a measured horizontal distance d (for example 5.0 m or 10.0 m) from a wall or flagpole, sight its top edge upward through the straw, and have a partner read the protractor mark crossed by the vertical plumb line to find the elevation angle θ = |reading − 90°|.',
      },
      {
        stepNumber: 5,
        title: 'Compute total height on the graph paper calculation sheet',
        instruction:
          'Record d and θ on your graph paper calculation sheet, calculate height above eye level using x = d × tan(θ), measure your eye height h_eye from the ground, and add x + h_eye for the full structure height.',
      },
    ],
    educationalExplanation:
      'A clinometer applies right-triangle trigonometry to indirect measurement. When the observer looks at the top of a vertical building at horizontal distance d, the horizontal line at eye level, the vertical height segment x above eye level, and the line of sight form a right triangle. Because the tangent of the angle of elevation θ equals the ratio of the opposite side to the adjacent side (tan θ = x / d), multiplying d by tan(θ) yields x, and adding eye-to-ground height gives the total vertical height.',
    learningObjectives: [
      'Apply tangent trigonometric ratios (tan θ = opposite / adjacent) to real-world indirect height measurement.',
      'Understand why observer eye height must be added to the calculated triangle leg.',
      'Evaluate measurement accuracy by comparing readings taken from two different horizontal distances.',
    ],
    safetyInstructions: [
      'Never point the sighting straw toward the sun or bright spotlights while taking elevation readings.',
      'Perform outdoor measurements on flat, traffic-free school grounds away from stairs or ledges.',
      'An adult must pierce the cardboard pivot hole using a pin or awl before student assembly.',
    ],
    imageReferences: [
      {
        visualKey: 'clinometer',
        alt: 'Technical diagram of a 0°–180° semicircular trigonometry clinometer with sighting straw along the top edge, brass split-pin vertex, vertical plumb line with washer weight, and right-triangle height formula',
        caption: '0°–180° clinometer geometry showing horizontal reference, vertical center-vertex plumb line, and tangent height formula.',
      },
    ],
    isFeatured: true,
    publicationStatus: 'published',
  },
  {
    id: 'rainwater-watershed-chart',
    slug: 'rainwater-watershed-chart',
    title: 'Rainwater Harvesting & Watershed Chart',
    shortDescription:
      'Annotated civic-geography chart mapping rooftop catchment runoff, silt traps, percolation pits, and local groundwater recharge.',
    detailedDescription:
      'Designed for senior secondary Geography and Environmental Studies, this annotated cross-section chart illustrates the full hydrological path of urban and rural rainwater harvesting. Students map catchment roof area, guttering, first-flush diverters, multi-media gravel-sand percolation pits, and the underground water table, supported by local annual rainfall runoff calculations.',
    classes: [10, 11, 12],
    classLabel: 'Classes 10–12',
    subject: 'Social Science',
    projectType: 'Chart',
    difficulty: 'Beginner',
    estimatedCompletionTime: '2–3 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 100,
      maxInr: 160,
      note: 'Estimated stationery chart board and marker cost in INR; varies with chart size and lamination choice.',
    },
    materials: [
      {
        name: 'Heavyweight white or pastel chart board (56 × 71 cm)',
        quantity: 1,
        unit: 'sheet',
        estimatedPriceInr: 35,
      },
      {
        name: 'Fine-tip low-odor water-based markers and colored pencils',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 75,
      },
      {
        name: '30 cm ruler, compass, and pencil',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 25,
      },
      {
        name: 'Index card callout labels and glue stick',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 15,
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Plan the chart layout with light pencil guides',
        instruction:
          'Divide the chart board cleanly into a main cross-section diagram area (top two-thirds), a legend key, and a sample catchment runoff calculation panel at the bottom.',
      },
      {
        stepNumber: 2,
        title: 'Draw the catchment structure and conveyance pipes',
        instruction:
          'Sketch a building roof catchment sloped toward gutter channels, a vertical downspout, and a simple first-flush diverter branch that discards initial dusty roof runoff.',
      },
      {
        stepNumber: 3,
        title: 'Illustrate the percolation filter pit and aquifer',
        instruction:
          'Draw a subsurface recharge pit showing top-down filtration layers—coarse sand at the top, gravel in the middle, and boulders at the bottom—leading down into porous soil and the local groundwater aquifer.',
        tip: 'Use consistent directional blue arrows for water flow and clear color coding for soil strata.',
      },
      {
        stepNumber: 4,
        title: 'Add concise callout annotations and runoff formula',
        instruction:
          'Label each stage clearly and include the standard estimation formula: Potential Harvested Water (litres) = Roof Area (m²) × Annual Rainfall (mm) × Runoff Coefficient (since 1 m² × 1 mm rainfall = 1 litre). Note that runoff coefficients are site-specific—not a single universal number—varying with roof material, slope, and surface condition, and account for water losses including evaporation, splash, absorption, and first-flush diversion.',
      },
      {
        stepNumber: 5,
        title: 'Ink final lines and review readability',
        instruction:
          'Trace clean guidelines with low-odor water-based markers, erase stray pencil marks, and verify every heading is legible from at least 1.5 meters away for classroom display.',
      },
    ],
    educationalExplanation:
      'Impervious urban roofs and paved roads accelerate surface stormwater runoff while preventing natural soil infiltration, contributing to localized flooding and falling groundwater tables. Rooftop rainwater harvesting captures precipitation at the source, diverts initial airborne dust via a first-flush pipe, passes water through gravel and sand percolation beds to trap silt, and recharges unconfined aquifers—improving local water security and soil moisture sustainability.',
    learningObjectives: [
      'Trace each functional component of a rooftop rainwater harvesting and groundwater recharge system.',
      'Calculate potential annual rainwater capture using roof area, regional rainfall, and runoff coefficient.',
      'Evaluate how decentralized watershed management reduces urban runoff and supports groundwater conservation.',
    ],
    safetyInstructions: [
      'Work on a flat, well-lit desk and use scissors carefully if trimming paper callout labels.',
      'Use low-odor water-based markers rather than solvent-based permanent markers in enclosed rooms.',
    ],
    imageReferences: [
      {
        visualKey: 'watershed-chart',
        alt: 'Annotated schematic chart showing rooftop rainwater catchment, filtration tank, and underground aquifer recharge',
        caption: 'Cross-section diagram of rooftop catchment, multi-layer percolation pit, and groundwater recharge.',
      },
    ],
    isFeatured: true,
    publicationStatus: 'published',
  },
  {
    id: 'periscope-reflection-model',
    slug: 'periscope-reflection-model',
    title: 'Dual-Mirror Optical Periscope',
    shortDescription:
      'Cardboard optical tube fitted with two parallel 45-degree plane mirrors to demonstrate the law of reflection around obstacles.',
    detailedDescription:
      'Students build a sturdy rectangular periscope from corrugated cardboard and two small plane mirrors mounted at exact 45-degree angles facing opposite viewing windows. Light entering the top aperture strikes the upper mirror, reflects vertically down the shaft, and reflects horizontally off the lower mirror into the viewer’s eye, demonstrating image formation without lenses or batteries.',
    classes: [6, 7],
    classLabel: 'Classes 6–7',
    subject: 'Science',
    projectType: 'Working Model',
    difficulty: 'Beginner',
    estimatedCompletionTime: '1–2 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 90,
      maxInr: 150,
      note: 'Estimated stationery and craft mirror pricing in INR; reused tall milk cartons or cereal boxes can lower cost.',
    },
    materials: [
      {
        name: 'Stiff corrugated cardboard sheet (45 × 36 cm)',
        quantity: 1,
        unit: 'sheet',
        estimatedPriceInr: 30,
        alternativeMaterial:
          'Two clean 1-liter cardboard milk cartons joined end to end, plus spare carton panels for double-ply wedges, backing bridges, and end caps',
      },
      {
        name: 'Rectangular plane acrylic mirrors (7 × 5 cm)',
        quantity: 2,
        unit: 'pieces',
        estimatedPriceInr: 50,
        alternativeMaterial:
          'Small pocket glass mirrors with taped edges (shatter-resistant acrylic preferred)',
      },
      {
        name: 'Protractor template card and ruler (for 45-degree guides)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 15,
      },
      {
        name: 'Masking tape roll and PVA craft glue',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 25,
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Mark flat panels, cut windows, and draw 45-degree internal guides',
        instruction:
          'On the 45 × 36 cm corrugated cardboard sheet (~2.5–3 mm thick), mark four 6.0 cm external panels (Front, Right, Back, Left) × 36 cm height plus a 1.5 cm exterior overlap tab (25.5 × 36 cm strip yielding a ~5.4 × 5.4 cm internal cavity and ~7.64 cm internal 45-degree diagonal when folded), setting aside the 19.5 × 36 cm offcut. While flat, cut a 4.4 × 4.4 cm viewing window centered 0.8 cm from the top edge of the Front panel and an identical 4.4 × 4.4 cm window 0.8 cm from the bottom edge of the opposite Back panel (leaving 0.8 cm exterior borders). Flip to the interior side and use a protractor to draw parallel 45-degree guide lines across the Left and Right side panels behind both windows.',
      },
      {
        stepNumber: 2,
        title: 'Cut and laminate double-ply cradle wedges, backing bridges, and end caps',
        instruction:
          'From the 19.5 × 36 cm leftover stock, cut four 5.0 × 5.0 cm squares and slice each diagonally into 8 right-triangle wedges (7.07 cm hypotenuse); glue pairs face-to-face with PVA craft glue and press flat for ~5–10 minutes until initial setting holds the plies together, forming four double-ply cradle wedges targeting 4.0 mm total thickness per side (using ~2 mm single-ply stock; acrylic mirrors remain the default). Also cut two 5.0 × 6.8 cm continuous backing bridges and two 6.0 × 6.0 cm light-blocking end caps.',
      },
      {
        stepNumber: 3,
        title: 'Glue double-ply side wedges flat, then fold and seal the tube',
        instruction:
          'Glue one 4.0 mm double-ply 5 × 5 cm wedge onto each Left and Right interior side panel aligned with the top-back 45-degree guide lines, and glue the second pair along the bottom-front 45-degree guide lines (forming 4.0 mm seating ledges per side behind the default acrylic mirror path, yielding 46 mm expected inner clear width inside the 54 mm column and +1 mm clearance margin per side against the 44 mm [4.4 cm] optical aperture target; verify actual corrugated-stock thickness during dry-fit). Score cleanly along the panel crease lines, fold into a rigid ~5.4 × 5.4 cm internal square column with the 1.5 cm overlap tab on the outside, and tape the exterior seam tightly.',
      },
      {
        stepNumber: 4,
        title: 'Install continuous backing bridges and allow adhesive to cure',
        instruction:
          'Reach gently inside each open end before capping and glue one 5.0 × 6.8 cm cardboard backing bridge flat across the 45-degree hypotenuse ledges of the two mounted double-ply side wedges—creating a full-width 5.0 cm cradle platform designed to prevent the mirror from slipping between the side supports. Hold lightly for 1–2 minutes until initial setting grabs, then wait at least 30–60 minutes before installing mirrors or applying load (follow the PVA adhesive manufacturer’s label; damp or humid conditions require longer curing).',
        tip: 'Sight through both viewing windows to confirm the two 45-degree backing bridges sit parallel to each other; even a 5-degree tilt shifts the reflected view.',
      },
      {
        stepNumber: 5,
        title: 'Mount acrylic mirrors with pre-placed back contact and edge tabs',
        instruction:
          'Inspect both shatter-resistant 7 × 5 cm acrylic mirrors before installation and never use a cracked, chipped, or damaged mirror (handle edges carefully, and wrap glass borders with tape if substituting thin glass). Before inserting each mirror, attach two folded masking-tape loops (sticky side out) or a thin PVA bead onto its accessible non-reflective back, then slide the mirror through the open end and press it firmly flat onto the cured 5.0 × 6.8 cm backing bridge (~4 mm width and ~4–6 mm diagonal assembly clearance). Reinforce retention by pressing short masking-tape edge tabs strictly across the mirror’s outer 2–3 mm perimeter onto the inner tube borders and backing bridge—never place tape across the central reflective viewing area.',
      },
      {
        stepNumber: 6,
        title: 'Attach light-blocking end caps and verify vertical alignment',
        instruction:
          'Fit one 6.0 × 6.0 cm cardboard end cap flush over the top tube opening and the second 6.0 × 6.0 cm cap over the bottom opening, sealing all four perimeter edges with masking tape to block stray ambient light as shown in the diagram. Hold the periscope vertically behind a desk or wall edge, look through the bottom window, and verify an upright, unobstructed view of objects ahead of the top window.',
      },
    ],
    educationalExplanation:
      'A periscope relies on the two laws of reflection at plane surfaces: the angle of incidence equals the angle of reflection (θi = θr), and the incident ray, normal, and reflected ray lie in the same plane. Because incoming horizontal light hits a mirror tilted at 45° to the horizontal, the angle of incidence relative to the mirror normal is 45°, producing a 45° reflection—turning the beam 90° downward. A second parallel 45° mirror turns the beam another 90° horizontally so the upright virtual image reaches the eye.',
    learningObjectives: [
      'Demonstrate the law of reflection (θi = θr) using parallel plane mirrors.',
      'Explain why mounting both mirrors at 45° redirects light by two 90° turns without inverting the image.',
      'Construct an accurate optical instrument using geometric protractor measurements.',
    ],
    safetyInstructions: [
      'Use shatter-resistant 7 × 5 cm acrylic mirrors wherever possible and inspect them carefully—never assemble or handle a cracked, chipped, or damaged mirror.',
      'Handle acrylic mirror edges carefully; if substituting thin glass mirrors, an adult must handle the glass pieces and sharp edges and wrap all sharp edges completely in masking tape before student assembly.',
      'Never point the top viewing window toward the sun or bright spotlights while looking through the eyepiece.',
      'An adult must cut the viewing windows and triangular wedges in thick corrugated cardboard.',
    ],
    imageReferences: [
      {
        visualKey: 'periscope-optics',
        alt: 'Cross-section diagram of a dual-mirror Z-shaped optical periscope with closed top and bottom end caps, reinforced 45-degree corner cradles, parallel mirrors, and reflected light path',
        caption: 'Closed end caps and reinforced 45-degree cradles support two parallel mirrors inside the Z-shaped periscope shaft.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'solar-oven-box-cooker',
    slug: 'solar-oven-box-cooker',
    title: 'Cardboard Box Solar Thermal Demonstrator',
    shortDescription:
      'Nested insulated cardboard box lined with aluminum foil and clear film, using an upper rear-wall bracketed reflector prop and a single covered 100 ml water cup with sealed probe routing.',
    detailedDescription:
      'This environmental sustainability project builds a passive solar thermal box from two nested cardboard cartons (outer carton roughly 36 × 32 × 22–25 cm with at least 3 cm insulation gap), crumpled newspaper insulation, a hinged foil reflector flap braced from an upper rear-wall bracket below the hinge, a matte-black absorber tray, and a clear transparent glazing window. A digital probe thermometer (sensor rated at least 0–110 °C, using a probe cable rated by its manufacturer for warm chamber temperatures) routes through a tape-cushioned upper rim notch into one covered 150 ml test cup holding 100 ml water so students can record the starting water temperature before placing the cup inside and track external shaded LCD readings every 10 minutes over 40 minutes without opening the cooker. This is strictly an educational temperature-measurement experiment, not a guarantee of safe food cooking or water pasteurization.',
    classes: [6, 7, 8],
    classLabel: 'Classes 6–8',
    subject: 'Science',
    projectType: 'Working Model',
    difficulty: 'Beginner',
    estimatedCompletionTime: '2–3 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 205,
      maxInr: 305,
      note: 'Estimated stationery, single test cup, and 0–110 °C digital probe thermometer pricing in INR; reusable kitchen/classroom supplies (100 ml measuring cup, 25–30 cm wooden/bamboo prop stick or corrugated cardboard brace strip, adult-supervised cutting tools, ruler, pencil, and cloth potholder) are assumed at ₹0 added cost (buying any missing items separately may raise spend within ₹205–₹305).',
    },
    materials: [
      {
        name: 'Nested outer (~36 × 32 × 22–25 cm) and inner corrugated cardboard boxes leaving ≥ 3 cm wall gap',
        quantity: 2,
        unit: 'pieces',
        estimatedPriceInr: 40,
        alternativeMaterial: 'Reused shipping cartons (~22–25 cm outer height) with at least 3 cm gap between walls',
      },
      {
        name: 'Aluminum foil roll (reflective lining)',
        quantity: 1,
        unit: 'roll',
        estimatedPriceInr: 45,
      },
      {
        name: 'Black chart paper (solar absorber base and cup wrap)',
        quantity: 2,
        unit: 'sheets',
        estimatedPriceInr: 30,
      },
      {
        name: 'Clear OHP transparency or cellophane film',
        quantity: 2,
        unit: 'sheets',
        estimatedPriceInr: 25,
      },
      {
        name: 'Old newspaper sheets, PVA craft glue, and masking tape',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 35,
      },
      {
        name: 'One covered test cup (150 ml, steel or dark-wrapped with pierced lid)',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 15,
      },
      {
        name: 'Digital probe thermometer (sensor rated at least 0–110 °C, cable jacket manufacturer-rated for warm chamber temperatures, external LCD readout)',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 65,
      },
      {
        name: 'Reusable household/classroom tools and shared supplies: 100 ml measuring cup, 25–30 cm wooden dowel or bamboo prop stick (blunt ends), adult-supervised craft knife or heavy scissors, metric ruler, pencil, and cloth potholder',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
        alternativeMaterial: 'Reused kitchen 100 ml measuring cup, double-ply corrugated cardboard brace strip, shared school cutting/measuring tools, and kitchen cloth at zero added cost',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Insulate the gap between nested boxes',
        instruction:
          'Have an adult help with any carton trimming using a craft knife or heavy scissors and a metric ruler. Verify the outer carton (~36 × 32 × 22–25 cm) leaves at least a 3 cm gap around the inner box. Place a 3 cm layer of loosely crumpled newspaper inside the bottom of the larger outer box, center the smaller inner box inside it, and pack crumpled newspaper around all four side gaps.',
      },
      {
        stepNumber: 2,
        title: 'Line the absorber, reflector flap, and upper rear-wall prop bracket',
        instruction:
          'Line the inner box floor with matte black chart paper using PVA craft glue, and glue smooth aluminum foil onto the inner walls and a hinged top cardboard reflector flap. On the outside back face of the hinged reflector flap (~20–24 cm above the hinge), tape a folded corrugated-cardboard rear pocket with masking tape. Directly beneath the reflector hinge on the outer rear wall of the 22–25 cm tall outer box (about 3–5 cm below the top rim), tape a matching stepped cardboard upper rear-wall anchor bracket securely so a 25–30 cm blunt wooden/bamboo prop stick (or corrugated cardboard brace) bridges cleanly between the upper rear-wall bracket and the flap’s rear pocket for rear/outside angle adjustment without reaching over the glazing.',
      },
      {
        stepNumber: 3,
        title: 'Cut a protected probe notch and seal the transparent glazing',
        instruction:
          'With an adult’s help, cut a rectangular window frame in the inner box lid and cut one small (~5–6 mm) notch on the upper side rim for the thermometer cable. Line the notch edges smoothly with folded masking tape so sharp cardboard edges cannot nick or pinch the cable, then tape clear transparency film tightly across the window frame.',
        tip: 'Keep the foil reflector smooth rather than crinkled so reflected sunlight directs evenly toward the dark floor.',
      },
      {
        stepNumber: 4,
        title: 'Record starting water temperature, place the cup, route the probe safely, and brace the reflector',
        instruction:
          'Before routing the thermometer, verify from the cable manufacturer’s specification that the probe cable jacket is rated for warm chamber temperatures—a 0–110 °C probe sensor range alone does not establish cable-jacket temperature suitability; do not use a thermometer with an unknown or unsuitable cable rating. Use the 100 ml measuring cup to pour 100 ml of tap water into the single covered 150 ml test cup. Thread the sensing tip through a small slit in the cup lid (secured with a small masking-tape collar so the tip hangs centered in the water off the cup bottom) and record the starting water temperature on the external LCD before placing the cup inside the cooker. Next, place and center the single cup on the black absorber floor well below the clear glazing, suspend the probe cable neatly above the black absorber floor and hot inner walls (never letting the cable rest on the dark floor), guide the cable smoothly out through the tape-lined rim notch, seal the lid edge lightly around the cushioned notch with masking tape, and place the external LCD readout in the shade beside the box. From behind the outer rear wall without reaching over the glazing, seat the 25–30 cm prop stick between the upper rear-wall bracket and the reflector’s rear pocket.',
      },
      {
        stepNumber: 5,
        title: 'Read external LCD every 10 minutes and cool completely before dismantling',
        instruction:
          'Keep the cooker closed and read the external shaded LCD readout every 10 minutes over 40 minutes without opening the lid or touching interior surfaces (adjust the prop stick strictly from behind the outer rear-wall bracket if needed; note that achieved temperature rise depends on local sunlight and weather and has not been physically bench-validated, and do not treat this thermal demonstrator as a safe food-cooking guarantee). After the final reading, move the cooker into shade and let the entire box, cup, and water cool completely before opening the lid, removing the probe, or dismantling.',
      },
    ],
    educationalExplanation:
      'A solar thermal box combines reflection, absorption, insulation, and the greenhouse effect. Aluminum foil reflects additional sunlight through the clear window onto the matte-black bottom, which absorbs visible light across wavelengths and converts it into thermal energy. Because the clear plastic film transmits shortwave sunlight in while blocking convective heat loss—and crumpled newspaper limits conduction through the cardboard walls—the temperature of the 100 ml water sample rises gradually using renewable solar energy. Routing the probe through a cushioned rim notch to an external LCD readout prevents repeated lid opening and convective heat loss during 10-minute interval measurements.',
    learningObjectives: [
      'Explain how dark matte surfaces absorb solar radiation while shiny foil reflects light.',
      'Describe how transparent glazing and paper insulation reduce convective and conductive heat loss.',
      'Record and interpret water temperature rise over 10-minute intervals using a single-chamber solar thermal setup.',
    ],
    safetyInstructions: [
      'Adult supervision is required for all cardboard cutting, notch shaping, and prop-brace assembly; never use mains electricity, open flames, or hazardous heating methods.',
      'Verify the thermometer probe cable jacket is rated for warm enclosed chamber temperatures by following the cable manufacturer’s rating (a 0–110 °C sensor range alone does not verify cable jacket rating); keep the cable suspended off the matte-black absorber floor and hot inner surfaces, and never use a thermometer with an unknown or unsuitable cable rating.',
      'Use outdoors in open daylight only; never look directly into concentrated sunlight reflected off the foil flap.',
      'Never touch the hot dark absorber floor, inner walls, or warmed test cup during measurement—read temperatures strictly from the external shaded LCD and adjust the reflector prop only from behind the outer rear-wall bracket without reaching over the glazing.',
      'Allow the solar box, cup, and water sample to cool completely in the shade before opening the lid, removing the probe, or dismantling; handle any warmed cup only with a cloth or potholder, keep plastic glazing off the cup rim, and never drink test water (this is an educational temperature experiment, not a guarantee of safe food cooking).',
    ],
    imageReferences: [
      {
        visualKey: 'solar-oven',
        alt: 'Cutaway diagram of an insulated cardboard solar thermal box with an upper rear-wall reflector bracket, single covered 100 ml water cup, suspended probe cable through a cushioned notch, and external shaded LCD readout',
        caption: 'Upper rear-wall bracket braces the foil reflector while one 100 ml test cup feeds a suspended probe cable to a shaded external LCD.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'hydraulic-syringe-lift',
    slug: 'hydraulic-syringe-lift',
    title: 'Pascal’s Law Hydraulic Lift Platform',
    shortDescription:
      'Needle-free 10 ml and 20 ml water-filled syringes driving a 2-stage craft-stick scissor platform with captured sliding guides to demonstrate fluid pressure transmission.',
    detailedDescription:
      'Students assemble a hinged 2-stage craft-stick scissor lift powered by a closed hydraulic circuit built from two differently sized needle-free plastic syringes connected by clamped vinyl tubing. Pressing the 10 ml master syringe pushes water into a horizontally clamped 20 ml slave syringe aligned collinearly with the bottom-left sliding cross-axle inside captured guide channels—while an inverted top-left guide channel under the moving platform allows free horizontal contraction without locking the linkage.',
    classes: [8, 9, 10],
    classLabel: 'Classes 8–10',
    subject: 'Physics',
    projectType: 'Working Model',
    difficulty: 'Intermediate',
    estimatedCompletionTime: '2–3 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 160,
      maxInr: 240,
      note: 'Estimated pharmacy (needle-free syringes) and craft stationery pricing in INR.',
    },
    materials: [
      {
        name: 'Needle-free plastic syringes (one 10 ml master, one 20 ml slave)',
        quantity: 2,
        unit: 'pieces',
        estimatedPriceInr: 35,
      },
      {
        name: 'Snug flexible vinyl tubing (3–4 mm ID, 50 cm) with 2 mini cable zip ties or electrical tape',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 30,
      },
      {
        name: 'Wooden ice-cream craft sticks (18 active: 8 uncut 10 cm-span linkage arms, 4 bottom & 4 top trimmed guide-slot sticks [~6.5–7.0 cm], 2 optional spacer caps + 7 spares)',
        quantity: 25,
        unit: 'pieces',
        estimatedPriceInr: 35,
      },
      {
        name: 'Thin wooden skewers (~3 mm assumed diameter; cut into 12 short 2.5 cm pivot pins [8 active + 4 spares] and 4 full-width 10 cm cross-axles)',
        quantity: 6,
        unit: 'pieces',
        estimatedPriceInr: 25,
        alternativeMaterial: 'Small split brass paper fasteners for side-arm X-links paired with 4 skewer cross-axles',
      },
      {
        name: 'Stiff corrugated cardboard sheet (40 × 30 cm for base, platform, fixed hinge tabs, guide-slot risers, stacked 1.5 cm starting rest spacer, flange thrust stop, push-collar, and punched washer end-stops), PVA craft glue, and masking tape',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 55,
      },
      {
        name: 'Food-colored tap water in small mixing cup (plus a light ~100 g empty cardboard box test load)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 20,
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Assemble the 2-stage scissor frame with washer-retained pins and cross-axles',
        instruction:
          'Keep 8 craft sticks completely uncut (full-length—do not shorten these linkage arms) and pierce small center (5.7 cm) and end (0.7 cm from tips, giving 10.0 cm effective pivot-to-pivot length) holes for 2 X-links per side (4 pairs = 8 arm sticks; set aside 8 sticks for trimmed top/bottom guide channels, 2 as optional spacer caps, and 7 spares). From the ~3 mm assumed-diameter wooden skewers, cut 12 short 2.5 cm pivot pins (8 active at Stage 1/2 centers and middle side joints + 4 spares) and 4 full-width 10.0 cm cross-axles linking left and right sides (~8 cm clear inner span) at Bottom-Left, Bottom-Right, Top-Left, and Top-Right. Retain every pin and axle tip with 1 cm punched cardboard washer discs glued only on the outer tip with ~1 mm axial play so joints pivot freely without binding.',
      },
      {
        stepNumber: 2,
        title: 'Build the bottom fixed anchor (Bottom-Right) and captured sliding guide (Bottom-Left)',
        instruction:
          'Cut a 28 × 14 cm base and a 13 × 11 cm top platform from the 40 × 30 cm cardboard sheet. On the base right side, glue two layered cardboard hinge tabs (Bottom-Right fixed pivot) holding the bottom-right cross-axle centerline ~12 mm above the base. For the bottom guide, trim 4 craft sticks to ~6.5–7.0 cm (2 lower runner rails + 2 overhead retaining bridges—sized to frame the 4.5 cm travel slot plus 4 mm end-spacers while clearing the 20 ml syringe flange on the left and the Bottom-Right hinge tabs ~9.4 cm away on the right). Mount these two parallel captured guide slots inboard of the scissor arms (leaving the middle 4 cm clear for the actuator push-collar): glue stacked cardboard risers (~10.5 mm tall) topped with the trimmed lower runner rail, place 4 mm tall cardboard end-spacers at both ends of the 4.5 cm slot, and glue the second trimmed stick across the top as a retaining bridge. This enclosed 4 mm vertical slot gives an assumed ~3 mm cross-axle 1 mm total vertical clearance (~0.5 mm per side when centered) and ~4.2 cm of usable center-to-center travel without lifting out.',
      },
      {
        stepNumber: 3,
        title: 'Build the top fixed hinge (Top-Right), inverted top guide (Top-Left), and 1.5 cm rest spacer',
        instruction:
          'Never fix both top cross-axles to the platform or the scissor frame will lock rigidly. Glue two layered cardboard hinge tabs beneath the right underside of the 13 × 11 cm platform (Top-Right fixed pivot, ~12 mm below platform underside). For the top guide, trim the other 4 guide craft sticks to ~6.5–7.0 cm (2 upper runner rails + 2 underside retaining bridges—sized to clear the Top-Right hinge tabs ~9.4 cm away) and build two matching inverted 4.5 cm captured guide slots on the left platform underside inboard of the scissor arms to capture the Top-Left cross-axle using 4 mm end-spacers (~1 mm total vertical clearance, ~0.5 mm per side). Next, construct a 1.5 cm-tall starting rest spacer from stacked corrugated cardboard layers glued together (one flat ~2 mm craft stick cannot provide 1.5 cm height; optionally cap top/bottom with the 2 reserved spacer sticks). Place this un-glued 1.5 cm spacer flat on the base beneath the lower Stage 1 arms ~2.3–2.5 cm inward from the Bottom-Right fixed pivot—well clear of the Bottom-Left sliding guide and syringe push-collar—so the frame rests at ~20° before actuation; note that this 1.5 cm spacer contact position depends directly on your measured craft-stick width (do not treat an assumed stick width as a verified physical dimension—adjust placement by dry-fitting your actual sticks). Leave the spacer un-glued as a rest/reset stop so the arms lift cleanly off it during travel and settle back to ~20° when retracted.',
      },
      {
        stepNumber: 4,
        title: 'Prime syringes bubble-free and mount the collinear horizontal 20 ml actuator',
        instruction:
          'Fill the 10 ml master syringe completely with colored water, push snug 3–4 mm ID vinyl tubing 1.2–1.5 cm onto its nozzle under water, attach the depressed 20 ml slave syringe, and clamp both nozzle joints tightly with mini cable zip ties or 3–4 tight wraps of electrical tape. Measure your actual 20 ml syringe barrel outside diameter (assumed ~22 mm, though barrel OD varies by brand) and actual ~3 mm skewer diameter before cutting the support pad and straps. Shim the 20 ml barrel horizontally on a thin cardboard pad (e.g., ~1 mm thick for a 22 mm OD barrel) so its plunger centerline aligns collinearly with your Bottom-Left axle height (~12 mm above the base), strap the barrel down snugly with two saddle loops sized to your measured barrel, brace a glued U-slotted cardboard thrust block flush against the syringe finger-flange so the barrel cannot slip backward, and join the plunger thumb-pad to the center of the Bottom-Left cross-axle using a taped U-slotted cardboard push-collar.',
        tip: 'Eliminate trapped air bubbles before clamping and measure your real syringe barrel OD so the pad centers the plunger cleanly at the Bottom-Left axle height without bending.',
      },
      {
        stepNumber: 5,
        title: 'Verify smooth unloaded travel first, then test a conservative ~100 g analytical load',
        instruction:
          'Confirm Stage 1 arms are resting on the 1.5 cm spacer (~20°), then press the 10 ml master plunger slowly with steady, gentle pressure: displacing 9.6 ml (based on assumed ~14.7 mm / ~19.9 mm syringe bores) drives ~3.1 cm of collinear horizontal slave stroke, contracting pivot span from ~9.4 cm to ~6.3 cm for a canonical ideal calculated vertical lift of 8.6747 cm (20° to ~51°). In practice, slight air compression, tubing compliance, or incomplete stroke typically yields lower displaced volumes—ideal calculated lifts for practical estimates are 8.3527 cm at 9.0 ml and 8.4618 cm at 9.2 ml. Test smooth movement empty first, then center a light ~100 g empty cardboard box on the top platform—never force a stalled plunger; the ~100 g load calculation is ideal and NOT PHYSICALLY VALIDATED, so verify your build’s practical capacity gradually.',
      },
    ],
    educationalExplanation:
      'Pascal’s law transmits fluid pressure uniformly throughout an enclosed incompressible liquid (P = F₁ / A₁ = F₂ / A₂). Using assumed disposable syringe bores (~14.7 mm for 10 ml, A₁ ≈ 1.70 cm²; ~19.9 mm for 20 ml, A₂ ≈ 3.11 cm²; actual dimensions vary by brand), the slave piston delivers roughly ~1.83× the master linear force over ~55% of the stroke (~3.1 cm horizontal travel from ~9.6 ml displaced). In a symmetric 2-stage scissor linkage with link length L = 10.0 cm, x = L cos θ and y = 2 L sin θ, so virtual work gives ideal lift capacity W_load = F_slave · (tan θ / 2); maintaining a single fixed pivot and a captured sliding guide on both the base and top platform preserves one degree of freedom while keeping the platform horizontal.',
    learningObjectives: [
      'Demonstrate Pascal’s principle of uniform pressure transmission in an enclosed, bubble-free liquid.',
      'Explain why a scissor lift requires one fixed hinge and one captured sliding guide on both base and platform to avoid kinematic lock.',
      'Relate hydraulic piston area ratio (A₂ / A₁ ≈ 1.83×), collinear actuator alignment, and scissor linkage leverage (tan θ / 2).',
    ],
    safetyInstructions: [
      'Use strictly needle-free plastic syringes intended for oral/craft measurement and secure tubing collars firmly.',
      'Press plungers slowly and smoothly—never pull plungers out under load or force a stalled/blocked plunger, which can pop tubing loose and spray water.',
      'An adult must perform all piercing and trimming of craft sticks and cut or trim wooden skewer ends cleanly; wipe up any spilled water promptly.',
    ],
    imageReferences: [
      {
        visualKey: 'hydraulic-lift',
        alt: 'Schematic mid-lift (~31°) cross-section diagram of a 10 ml master syringe driving a horizontally braced, collinear 20 ml actuator and 2-stage craft-stick scissor lift with captured bottom and top sliding slots; the 1.5 cm 20° rest spacer is omitted in this active pose',
        caption: 'Schematic active mid-lift (~31°) pose showing collinear 12 mm actuator alignment and fixed/captured sliding pivots (1.5 cm 20° starting spacer omitted during lift).',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'ohms-law-series-parallel-board',
    slug: 'ohms-law-series-parallel-board',
    title: 'Series & Parallel DC Circuit Display Board',
    shortDescription:
      'Qualitative 3V alkaline battery display board comparing bulb brightness and open-circuit fault behavior across series and parallel circuit branches.',
    detailedDescription:
      'Students wire a dual-circuit demonstration board powered strictly by two ordinary, non-rechargeable 1.5V alkaline AA cells (never 3.7V rechargeable lithium-ion 14500 or higher-voltage batteries) after assembling and inspecting all wiring with batteries removed. Two independent single-pole switches (SW1 and SW2) let students compare two miniature 2.5V–3V bulbs wired in series against two identical bulbs wired in parallel—providing a qualitative classroom demonstration of brightness differences, current sharing, and open-circuit fault isolation without requiring a multimeter.',
    classes: [10, 11, 12],
    classLabel: 'Classes 10–12',
    subject: 'Physics',
    projectType: 'Working Model',
    difficulty: 'Intermediate',
    estimatedCompletionTime: '2–3 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 260,
      maxInr: 360,
      note: 'Estimated school electronics shop pricing in INR for base board, 3V alkaline holder/cells, bulbs, switches, hook-up wire, terminal clips, and PVC electrical tape; reusable classroom/household tools and shared bench supplies (wire strippers, screwdriver for plywood screws, water-based markers/labels, ruler, and shared PVA glue/double-sided mounting tape or small wood screws) are assumed at ₹0 added cost (buying consumables separately may raise spend within ₹260–₹360).',
    },
    materials: [
      {
        name: 'Heavy foam board or thin plywood display base (35 × 25 cm)',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 50,
      },
      {
        name: '2 × AA (3V) battery holder with two ordinary, non-rechargeable 1.5V alkaline AA cells only (do not substitute 3.7V rechargeable lithium-ion 14500, other rechargeable Li-ion, or higher-voltage batteries)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 70,
      },
      {
        name: '2.5V–3V miniature screw bulbs with plastic holders',
        quantity: 4,
        unit: 'sets',
        estimatedPriceInr: 90,
      },
      {
        name: 'Single-pole slide or toggle switches',
        quantity: 2,
        unit: 'pieces',
        estimatedPriceInr: 40,
      },
      {
        name: 'Insulated multi-strand hook-up wire, terminal clips, and electrical-grade insulating tape (PVC)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 50,
        alternativeMaterial: 'Appropriately sized heat-shrink tubing may substitute for PVC electrical tape on wire splices',
      },
      {
        name: 'Household/classroom tools and shared bench fasteners/markers: wire strippers, screwdriver (if driving small wood screws into plywood), water-based markers with paper labels, metric ruler, and shared PVA craft glue, double-sided mounting tape, or small wood screws',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
        alternativeMaterial: 'Reused classroom stationery, workshop tools, and shared lab-bench fasteners/adhesives at zero added cost',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Keep batteries removed and sketch circuit schematics on the board',
        instruction:
          'Remove both batteries from the 2 × AA holder before starting any work and set them aside until Step 5 adult inspection (do not treat turning switches OFF as a substitute for removing the batteries). Using a ruler and water-based markers, divide the board into left ("Series Circuit") and right ("Parallel Circuit") halves beneath a top-center 3V battery position, sketching schematic paths with positive (+) and negative (−) supply rails, Switch 1 (SW1), and Switch 2 (SW2).',
      },
      {
        stepNumber: 2,
        title: 'Mount the empty battery holder, switches, and bulb sockets',
        instruction:
          'With the batteries still out of the holder, mount the empty 3V battery holder at the top center using double-sided mounting tape or PVA craft glue on foam board (strictly away from exposed switch pins, metal contacts, and electrical terminals), or fasten it to plywood with small wood screws using a screwdriver. Mount SW1 on the left half and SW2 on the right half, then mount bulbs A1 and A2 in line on the left and bulbs B1 and B2 on separate parallel rungs on the right.',
      },
      {
        stepNumber: 3,
        title: 'Strip ends and wire the left series loop (batteries removed)',
        instruction:
          'Confirm batteries remain removed before stripping, connecting, or changing any wires. Have an adult supervise stripping short ~1 cm wire ends with wire strippers, follow the battery holder’s marked positive (+) and negative (−) polarity terminals, connect the positive (+) holder lead to Switch 1 (SW1), continue through Bulb A1 into Bulb A2 in a single continuous loop, and return to the negative (−) holder bus. Insulate every exposed splice separately with electrical-grade insulating tape (PVC) so bare wire ends or terminals cannot touch each other accidentally.',
      },
      {
        stepNumber: 4,
        title: 'Wire the right parallel branches cleanly (batteries still removed)',
        instruction:
          'With batteries still removed, connect the positive (+) holder lead through Switch 2 (SW2) to a split junction feeding both Bulb B1 and Bulb B2 on separate rungs across the supply rails before rejoining at the negative (−) return bus. Keep bare copper ends neatly clipped or secured under terminal posts with zero stray strands, ensure exposed wire ends and terminals cannot touch adjacent conductors accidentally, and wrap any splice joints separately in electrical-grade PVC insulating tape.',
        tip: 'Keep bare copper wire ends neatly trimmed and fully seated under terminal posts or insulated with PVC electrical tape so stray strands cannot touch adjacent tracks.',
      },
      {
        stepNumber: 5,
        title: 'Complete adult inspection, insert 1.5V alkaline AA cells, and test circuits',
        instruction:
          'Keep batteries removed while inspecting or correcting any loose connections, and have an adult inspect all wiring, holder polarity markings, switch terminal clearance, and splice insulation before reinserting batteries. Once approved, insert strictly two ordinary, non-rechargeable 1.5V alkaline AA cells matching the holder’s (+) and (−) markings (never 3.7V rechargeable lithium-ion 14500 cells or other rechargeable lithium-ion/higher-voltage substitutes), close SW1 and SW2 separately to compare relative bulb brightness qualitatively, then gently unscrew one bulb in each circuit to observe why the second parallel bulb stays lit while the series loop opens. Always remove batteries before modifying or re-wiring any connection.',
      },
    ],
    educationalExplanation:
      'In a series circuit, current follows a single path so total equivalent resistance increases (R_eq = R₁ + R₂) and the 3V supply divides across both bulbs—making bulbs A1 and A2 glow dimmer and breaking the entire loop if either bulb is unscrewed. In a parallel circuit, each branch connects independently across the 3V supply rails (1/R_eq = 1/R₁ + 1/R₂), reducing total resistance and keeping each branch lit at full brightness even when the other branch opens. This display board demonstrates these principles qualitatively via bulb brightness and fault isolation; quantitative Ohm’s law (V = IR) verification requires separate voltmeter and ammeter measurements.',
    learningObjectives: [
      'Contrast qualitative bulb brightness in series versus parallel 3V DC branches.',
      'Explain why household electrical circuits use parallel wiring rather than series loops.',
      'Observe voltage division and open-circuit fault isolation experimentally.',
    ],
    safetyInstructions: [
      'Use strictly two ordinary, non-rechargeable 1.5V alkaline AA cells (3V nominal) matching the battery holder’s (+) and (−) polarity markings—do not substitute 3.7V rechargeable lithium-ion 14500 cells, other rechargeable lithium-ion cells, higher-voltage battery packs, or AC wall power (this restriction is a design safety requirement, not a claim of physical bench testing).',
      'Always remove the batteries from the holder before assembling, stripping, connecting, inspecting, correcting, or changing wires—do not treat switching SW1 or SW2 OFF as a substitute for removing batteries, and never allow exposed wire ends or terminals to touch each other accidentally.',
      'Have an adult inspect the complete circuit, polarity, and electrical-grade insulating tape before reinserting batteries; an adult must perform wire stripping and any screwdriver operations requiring tool handling, and handle small glass bulbs gently (avoid touching warm bulbs immediately after operation).',
    ],
    imageReferences: [
      {
        visualKey: 'ohms-circuit-board',
        alt: 'Side-by-side 3V DC circuit schematic with central 3V AA battery symbol, closed switches SW1 and SW2, dimmer series bulbs A1 and A2, and brighter parallel bulbs B1 and B2',
        caption: 'Qualitative 3V DC demonstration board comparing dimmer series bulbs (SW1 closed) and brighter parallel bulbs (SW2 closed).',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'faraday-lenz-induction-coil',
    slug: 'faraday-lenz-induction-coil',
    title: 'Faraday’s & Lenz’s Law Electromagnetic Induction Lab',
    shortDescription:
      'Hand-wound 100/200-turn tapped copper pickup coil and 40-turn compass galvanometer demonstrating induced EMF, speed dependence, and Lenz’s law polarity.',
    detailedDescription:
      'Built for senior secondary electromagnetism without mains power or fragile bench meters, this experiment pairs a horizontal 200-turn center-tapped copper pickup coil (with Turn 0, Turn 100, and Turn 200 taps accessible right at the coil) with a 40-turn compass-coil galvanometer connected via 95 cm twisted extension leads so the compass sits 85 cm away and switches cleanly between Turn 200 and Turn 100. Observed needle kick varies with magnet strength, plunge speed, compass pivot friction, and snug coil wrapping.',
    classes: [11, 12],
    classLabel: 'Classes 11–12',
    subject: 'Physics',
    projectType: 'Experiment',
    difficulty: 'Advanced',
    estimatedCompletionTime: '2–3 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 255,
      maxInr: 360,
      note: 'Estimated hardware and school science stationery pricing in INR; uses no batteries or external power. Required wire cutters/scissors, metric ruler, folded towel, and observation notebook use reused household or classroom tools at zero added cost.',
    },
    materials: [
      {
        name: 'Cardboard mailing tube (25 cm long, 2.5 cm inner diameter)',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 25,
      },
      {
        name: 'Enameled insulated copper wire (26 SWG, 35 meters)',
        quantity: 1,
        unit: 'spool',
        estimatedPriceInr: 150,
      },
      {
        name: 'Magnetic pocket compass (~4.5 cm diameter, for 40-turn compass galvanometer)',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 45,
      },
      {
        name: 'Encased bar magnet with labeled N and S poles (≤ 1.8 cm width/thickness for ≥ 5 mm tube clearance)',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 60,
      },
      {
        name: 'Fine sandpaper strip and electrical tape',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 20,
      },
      {
        name: 'Classroom/household tools: wire cutters or sturdy scissors, metric ruler, folded towel/mat, and notebook with pencil',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
        alternativeMaterial: 'Reused household or classroom tools at zero added cost',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Wind the horizontal 200-turn pickup coil with Turn 0, 100, and 200 taps',
        instruction:
          'First confirm the encased bar magnet (≤ 1.8 cm wide/thick) slides freely through the 2.5 cm inner-diameter tube with ≥ 5 mm clearance. Leave a ~15 cm lead at Turn 0, wind 100 neat tight turns (~8.2–9.4 m depending on 2.6–3.0 cm tube outer diameter), pull out a short ~5 cm continuous twisted tap loop at Turn 100 (keeping its enamel insulated until Step 5), wind turns 101–200 (~8.2–9.4 m), tape windings securely, and cut a ~15 cm Turn 200 lead (~17–19.3 m total, leaving ~15.7–18 m on the 35 m spool). Tape the coil tube horizontally flat onto a folded towel/mat on the table.',
      },
      {
        stepNumber: 2,
        title: 'Build the 40-turn compass galvanometer with 95 cm leads forked at the coil',
        instruction:
          'From the remaining ~15.7–18 m on the spool, cut one ~7.7 m wire leaving a ~95 cm start lead, wrap 40 snug vertical turns (~5.8 m) around the compass casing, leave a matching ~95 cm return lead, and secure the compass coil along two edges of the housing with narrow electrical tape tabs (keeping the dial clear). Twist the two ~95 cm compass leads together over ~75–80 cm along the bench—leaving the final ~15–20 cm nearest the pickup coil untwisted and forked so each lead reaches its coil tap cleanly without tugging the compass 85 cm away—and tape the twisted section lightly to the table. Orient the needle parallel to the coil plane pointing North, have an adult lightly sand enamel off the outer 1.5 cm tips of the ordinary outer coil (Turn 0 and Turn 200) and both ~95 cm compass leads (leaving the Turn 100 tap loop undisturbed until Step 5), twist one bare compass lead tightly onto bare Turn 0 and the other onto bare Turn 200, verify solid copper-to-copper contact on both active splices first, and wrap a small strip of electrical insulating tape over both the active Turn 0 splice and the active Turn 200 splice (avoiding covering the copper before twisting) so both active connections remain insulated throughout the Steps 3–4 winding and testing sequence.',
        tip: 'Leaving the final ~15–20 cm untwisted at the pickup-coil end lets one compass lead stay insulated on Turn 0 while the other switches cleanly between Turn 200 and Turn 100 without pulling the compass.',
      },
      {
        stepNumber: 3,
        title: 'Test stationary vs. horizontal moving magnetic flux at Turn 200',
        instruction:
          'Hold the bar magnet stationary inside the horizontal pickup tube and confirm zero compass needle deflection (dΦB/dt = 0). Then plunge the North pole horizontally inward and withdraw it onto the folded towel, recording opposite kick directions on insertion versus withdrawal. (Peak deflection depends on magnet strength, plunge speed, compass pivot friction, and winding tightness, and is not pre-calibrated or guaranteed.)',
      },
      {
        stepNumber: 4,
        title: 'Compare plunge speed and North vs. South polarity',
        instruction:
          'Repeat with slow versus brisk horizontal magnet plunges to check whether faster motion yields a stronger kick, then reverse the magnet to insert the South pole and confirm that both insertion and withdrawal deflections reverse sign.',
      },
      {
        stepNumber: 5,
        title: 'Safely tap Turn 100, tape Turn 200 clear, and insulate active splices',
        instruction:
          'With adult help, gently flatten/untwist just the outer U-bend of the ~5 cm continuous Turn 100 tap loop against the tube or folded sandpaper backing and lightly sand the enamel off a ~1 cm contact patch without creasing, nicking, or snapping the thin 26 SWG copper wire. Unwrap the insulating tape from the active Turn 200 splice, disconnect the second 95 cm compass lead from Turn 200, fold Turn 200’s unused 1.5 cm bare copper tip back, and wrap a fresh strip of electrical insulating tape completely over it separately so it remains insulated and cannot brush Turn 0 or Turn 100. Twist the freed compass lead tightly onto the bare Turn 100 tap right at the pickup coil first—confirming clean bare copper-to-copper contact before taping—and then wrap electrical insulating tape over the active Turn 100 splice (as well as verifying the Turn 0 splice remains taped). Repeat the same steady horizontal plunge speed and compare peak deflection against Turn 200.',
      },
    ],
    educationalExplanation:
      'Faraday’s law states that induced electromotive force in a closed loop is proportional to the number of coil turns N and the time rate of change of magnetic flux through the coil (ε = −N dΦB / dt). A stationary magnet inside the horizontal solenoid produces zero deflection because dΦB / dt = 0, whereas faster magnet motion or doubling turns from 100 to 200 increases induced EMF and expected compass kick. By Lenz’s law (the minus sign), induced current reverses whenever magnetic flux switches from increasing (insertion) to decreasing (withdrawal) or when magnet polarity is inverted.',
    learningObjectives: [
      'Explore Faraday’s law experimentally by comparing magnet velocity and coil turn count (N = 100 vs 200) at constant bench distance.',
      'Demonstrate Lenz’s law polarity reversal between inserting and withdrawing North and South poles.',
      'Construct a zero-battery current detector using magnetic field superposition in a secured 40-turn compass coil.',
    ],
    safetyInstructions: [
      'Rest the horizontal pickup coil tube flat on a folded towel or desk mat so the tube cannot roll and any slipped magnet lands softly without chipping.',
      'Keep springy freshly cut 26 SWG enameled copper wire tips away from eyes and face, coil unused wire neatly on the spool, and bend or tape sharp cut ends.',
      'An adult must perform all wire cutting and light sanding/removal of enamel insulation from copper wire ends and the Turn 100 tap loop; keep magnets away from mechanical watches, bank/ID cards, and young children.',
    ],
    imageReferences: [
      {
        visualKey: 'faraday-induction',
        alt: 'Diagram of a bar magnet moving horizontally into a multi-turn tapped copper coil connected via twisted leads to a 40-turn compass-coil galvanometer',
        caption: 'Moving magnet induces current in the horizontal 100/200-turn pickup coil, deflecting the 85 cm-distant compass galvanometer.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'paper-chromatography-pigments',
    slug: 'paper-chromatography-pigments',
    title: 'Ink Dye Paper Chromatography Lab',
    shortDescription:
      'Capillary separation of water-soluble sketch-pen ink mixtures on filter paper strips to measure component Rf values.',
    detailedDescription:
      'Using completely water-safe washable sketch-pen inks and clean water as the mobile phase, students separate dark composite inks—black, dark green, and brown for the three required trials, plus purple as an optional fourth trial using spare strips—into their constituent colored dyes via ascending paper chromatography. Students mark the solvent front, measure dye travel distances, and calculate each pigment’s Retention Factor (Rf).',
    classes: [9, 10, 11],
    classLabel: 'Classes 9–11',
    subject: 'Chemistry',
    projectType: 'Experiment',
    difficulty: 'Beginner',
    estimatedCompletionTime: '1–2 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 110,
      maxInr: 170,
      note: 'Estimated stationery and lab filter paper pricing in INR; safe household water replaces flammable solvents. Ordinary household scissors (if cutting coffee filter paper into strips) use reused home or classroom tools at ₹0 added cost.',
    },
    materials: [
      {
        name: 'Filter paper strips (2 × 14 cm, Whatman or coffee filter)',
        quantity: 10,
        unit: 'strips',
        estimatedPriceInr: 40,
      },
      {
        name: 'Water-soluble sketch pens (black, green, and brown for the 3 required trials; purple optional for a 4th trial using spare strips)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 45,
      },
      {
        name: 'Tall clear glass jars or plastic cups (one per trial: 3 for the required trials, plus a 4th container if running the optional purple trial)',
        quantity: 3,
        unit: 'pieces',
        estimatedPriceInr: 30,
      },
      {
        name: 'Wooden pencils, paper clips, and metric ruler',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 20,
      },
      {
        name: 'Ordinary household scissors (reused; if cutting coffee filter paper into 2 × 14 cm strips)',
        quantity: 1,
        unit: 'pair',
        estimatedPriceInr: 0,
        alternativeMaterial: 'Reused household or classroom scissors at zero added cost (omit if using pre-cut strips)',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Mark the pencil baseline on filter strips',
        instruction:
          'Draw a faint horizontal baseline with a graphite pencil (never ink pen) 2 cm above the bottom edge of three clean filter paper strips.',
      },
      {
        stepNumber: 2,
        title: 'Spot concentrated ink dots along each baseline',
        instruction:
          'Place a neat 2 mm dot of black, dark green, or brown water-soluble sketch-pen ink in the center of each strip’s pencil baseline, let dry 30 seconds, and repeat once for a vivid spot.',
      },
      {
        stepNumber: 3,
        title: 'Suspend strips above a shallow water layer',
        instruction:
          'Pour 1 cm depth of clean water into each glass jar, clip the top of each paper strip over a pencil resting across the jar rim, and adjust height so only the bottom 0.5 cm touches water—keeping the ink dot strictly above water level.',
        tip: 'Ensure the paper strip hangs vertically without touching the wet glass sides to keep dye bands straight.',
      },
      {
        stepNumber: 4,
        title: 'Observe ascending capillary separation',
        instruction:
          'Allow water to rise by capillary action for 15–20 minutes until the solvent front approaches 2 cm from the top, then remove strips and immediately mark the wet solvent front in pencil.',
      },
      {
        stepNumber: 5,
        title: 'Measure bands and compute Retention Factors (Rf)',
        instruction:
          'Once dry, measure baseline-to-band-center distance (d_dye) and baseline-to-solvent-front distance (d_solvent) in millimeters, and compute Rf = d_dye / d_solvent for every separated color.',
      },
    ],
    educationalExplanation:
      'Paper chromatography separates dissolved mixtures based on differential partitioning between a stationary phase (water trapped in cellulose paper fibers) and a mobile phase (water climbing by capillary action). Water-soluble dyes that dissolve strongly in the moving water travel rapidly near the solvent front (higher Rf near 0.8–0.9), while dyes that adsorb more strongly to the cellulose fibers lag behind (lower Rf). Meaningful Rf comparisons require controlled conditions—using the same paper type, solvent, temperature, and chamber conditions—under which each pure dye exhibits a reproducible Rf ratio between 0 and 1 (inclusive).',
    learningObjectives: [
      'Distinguish composite dye mixtures from pure single-pigment inks experimentally.',
      'Calculate and compare Retention Factor (Rf) values accurately using millimeter measurements.',
      'Explain how capillary action and relative solubility drive chromatographic separation.',
    ],
    safetyInstructions: [
      'Use only washable water-based sketch pens and clean water—avoid permanent alcohol markers or volatile organic solvents.',
      'Wash hands after handling ink strips and never taste ink or experiment water.',
      'Keep glass jars or plastic cups centered on a stable, spill-safe table; if using glass containers, an adult must handle, place, and remove them to prevent breakage.',
    ],
    imageReferences: [
      {
        visualKey: 'chromatography-strips',
        alt: 'Three paper chromatography strips suspended in water jars separating black, green, and brown ink spots into colored dye bands',
        caption: 'Ascending paper chromatography separates composite inks into distinct dye Rf bands.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'electrolyte-conductivity-tester',
    slug: 'electrolyte-conductivity-tester',
    title: 'Electrolyte Conductivity & Ionic Solutions Lab',
    shortDescription:
      'Current-limited 3V alkaline LED and graphite probe tester comparing electrical conductivity across ionic, weak acid, and non-electrolyte solutions.',
    detailedDescription:
      'Students build a low-risk conductivity probe powered strictly by two ordinary, non-rechargeable 1.5V alkaline AA cells (never 3.7V rechargeable lithium-ion 14500 or higher-voltage batteries), keeping batteries removed during assembly and adult inspection. Two double-sharpened HB pencils act as graphite contact probes wired in series with a 100-ohm current-limiting resistor and a red 5 mm LED indicator. Briefly dipping the probes into distilled water, sugar solution, white vinegar, fresh lemon juice, and baking soda solution compares dissolved-ion electrical conductivity without hazardous chemicals or high voltages.',
    classes: [10, 11, 12],
    classLabel: 'Classes 10–12',
    subject: 'Chemistry',
    projectType: 'Experiment',
    difficulty: 'Intermediate',
    estimatedCompletionTime: '1–2 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 155,
      maxInr: 230,
      note: 'Estimated approximate stationery, household kitchen sample, and basic 3V alkaline LED component pricing in INR (indicative estimates only, not live-verified quotes). Reusable classroom/household measuring and preparation tools are separated at ₹0 added cost when already owned or borrowed.',
    },
    materials: [
      {
        name: '2 × AA (3V) battery holder with two ordinary, non-rechargeable 1.5V alkaline AA cells only (do not substitute 3.7V rechargeable lithium-ion 14500, other rechargeable Li-ion, or higher-voltage batteries)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 70,
      },
      {
        name: 'Red 5 mm LED (1.8–2.0V), 100-ohm resistor (0.25 W standard rating), and alligator-clip leads',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 45,
      },
      {
        name: 'HB wooden pencils (sharpened both ends for graphite contact probes)',
        quantity: 2,
        unit: 'pieces',
        estimatedPriceInr: 15,
      },
      {
        name: 'Clear disposable plastic cups (5) and blotting tissue paper',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 20,
      },
      {
        name: 'Distilled water (at least 500 ml total: 400 ml for 5 × 80 ml cups plus rinse water), baking soda, cane sugar, white vinegar, and fresh lemon',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 45,
      },
      {
        name: 'Reusable classroom/household preparation tools (zero added cost when already owned or borrowed): 1 tsp (~5 ml) and 15 ml measuring spoons or graduated cup/cylinder (for 80 ml cup fills), 15 cm metric ruler (for 2 cm probe spacing), masking-tape labels and marker, and manual pencil sharpener (for adult use)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Wire the current-limited LED tester with batteries removed',
        instruction:
          'Remove both batteries from the 2 × AA holder before assembling, connecting, or changing any wires or alligator clips—do not treat an open probe gap or switching OFF as a substitute for removing batteries. Follow the battery holder’s marked positive (+) and negative (−) polarity terminals: connect the positive (+) battery-holder lead through the 100 Ω series resistor to the longer anode (+) leg of the red LED, clip the shorter cathode (−) leg to Graphite Probe 1, and connect the negative (−) battery-holder lead to Graphite Probe 2. Keep exposed alligator clips, wire ends, and LED/resistor legs separated so they cannot touch each other accidentally.',
      },
      {
        stepNumber: 2,
        title: 'Inspect with an adult, insert 1.5V alkaline AA cells, and check continuity',
        instruction:
          'Keep batteries removed while inspecting or correcting any loose connections, and have an adult inspect the polarity, 100 Ω series resistor wiring, and lead separation before reinserting batteries. Once approved, insert strictly two ordinary, non-rechargeable 1.5V alkaline AA cells following the holder’s (+) and (−) markings (never 3.7V rechargeable lithium-ion 14500 cells or other rechargeable lithium-ion/higher-voltage substitutes), then briefly touch the dry graphite tips together for one second to verify the red LED lights clearly; never remove the 100 Ω resistor or LED from the loop.',
      },
      {
        stepNumber: 3,
        title: 'Prepare five labeled aqueous conductivity cups',
        instruction:
          'Fill five clean cups with 80 ml distilled water each: Cup 1 pure distilled water (control), Cup 2 1 tsp cane sugar, Cup 3 15 ml white vinegar, Cup 4 15 ml squeezed fresh lemon juice, and Cup 5 1 tsp baking soda (sodium bicarbonate).',
      },
      {
        stepNumber: 4,
        title: 'Perform brief 2–3 second conductivity checks',
        instruction:
          'Hold the two graphite probes 2 cm apart in each cup for 2–3 seconds only, observe relative LED brightness (unlit, dim, or bright), and lift out immediately. Remove the batteries from the holder if any alligator clip needs adjustment or tightening.',
        tip: 'Rinse both graphite tips in clean distilled water and blot dry with tissue paper between every cup to avoid cross-contamination.',
      },
      {
        stepNumber: 5,
        title: 'Classify strong, weak, and non-electrolytes and disconnect cells',
        instruction:
          'Remove the batteries from the holder when testing finishes, tabulate your brightness rankings, and connect LED intensity to mobile ion concentration across molecular sugar, weak organic acids, and ionic sodium bicarbonate.',
      },
    ],
    educationalExplanation:
      'Pure distilled water and aqueous sucrose (sugar) lack mobile charge carriers because covalent sugar molecules dissolve without forming ions, leaving the LED unlit. Weak organic acids—acetic acid in vinegar and citric acid in lemon juice—ionize only partially in water, giving lower ion concentrations and higher solution resistance; because the red LED already uses ~1.8–2.0 V of the 3 V battery supply (leaving only ~1.0–1.2 V headroom across the solution and probes), weak acids may produce only a very dim LED glow best observed in shaded light. Sodium bicarbonate (baking soda, NaHCO₃) dissociates strongly into mobile Na⁺ and HCO₃⁻ ions that carry current efficiently, lighting the series red LED brightly. Immersing the graphite probes only briefly for 2–3 seconds per reading keeps current exposure short to minimize electrode polarization and limit prolonged electrochemical surface reactions—without implying that electrode reactions cannot occur in a DC cell.',
    learningObjectives: [
      'Compare relative electrical conductivity across non-electrolytes, weak electrolytes, and strong ionic electrolytes.',
      'Relate degree of ionization in aqueous solution to qualitative circuit current indicated by LED brightness.',
      'Explain why a 100 Ω resistor and brief probe contact keep 3V conductivity testing safe and repeatable.',
    ],
    safetyInstructions: [
      'Use strictly two ordinary, non-rechargeable 1.5V alkaline AA cells (3V nominal) matching the battery holder’s (+) and (−) polarity markings with the 100 Ω current-limiting resistor and LED kept in series; do not substitute 3.7V rechargeable lithium-ion 14500 cells, other rechargeable lithium-ion cells, higher-voltage batteries, chargers, or AC wall power (this restriction is a design safety requirement, not a claim of physical testing).',
      'Always remove the batteries from the holder before assembling, connecting, inspecting, correcting, or changing any wires or alligator clips—do not treat leaving probes separated or switching OFF as a substitute for removing batteries, never allow exposed wire ends or terminals to touch each other accidentally, and have an adult inspect the circuit before reinserting batteries.',
      'Limit each cup dip to 2–3 seconds strictly for conductivity comparison—do not run continuous DC electrolysis of salt solutions or try to generate gases.',
      'An adult must sharpen both ends of the wooden pencils and handle the pencil sharpener blade; never taste any solution, and discard samples safely afterward.',
    ],
    imageReferences: [
      {
        visualKey: 'conductivity-tester',
        alt: 'Closed-loop schematic of a 3V battery, 100-ohm resistor, red LED, and two graphite pencil probes testing solution conductivity',
        caption: 'Illustrative schematic — not to scale and not physically validated. Current-limited 3V LED probe tester distinguishes ionic electrolytes from non-electrolyte sugar water.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'potato-osmosis-experiment',
    slug: 'potato-osmosis-experiment',
    title: 'Potato Osmometer & Tonicity Experiment',
    shortDescription:
      'Hollowed potato cups and measured potato strips in 0% water, 15% w/v salt, and 50% w/v sugar solutions demonstrating water transport across living semi-permeable membranes.',
    detailedDescription:
      'Students carve two flat-bottomed potato cups (Cup A and Cup B) from 2 of 3 raw potatoes and cut two uniform peeled rectangular strips (6.0 × 1.0 × 1.0 cm) from the 3rd potato across 4 standardized clear straight-sided containers (~8.0 cm internal diameter, ≥ 5.0 cm internal height) for a 90–120 minute osmosis experiment at room temperature. Cup A (50% w/v sugar stock inside the cavity; 0% plain tap water outside) tests endosmosis, Cup B (0% tap water inside; 15% w/v salt solution outside) tests exosmosis, and Strips 1 and 2 (submerged flat in 0% tap water vs. 15% w/v salt solution from a 250 ml batch made with 37.5 g salt) allow students to measure initial and final strip mass to the nearest 0.1 g, calculate percentage change in mass, and compare turgor versus limpness alongside isotonic equilibrium theory. This classroom experiment illustrates net water movement across select solute concentrations and does not establish every aspect of osmosis on its own.',
    classes: [8, 9, 10],
    classLabel: 'Classes 8–10',
    subject: 'Biology',
    projectType: 'Experiment',
    difficulty: 'Beginner',
    estimatedCompletionTime: '2–2.5 hours (30 min prep + 90–120 min osmosis soak)',
    estimatedBudget: {
      currency: 'INR',
      minInr: 80,
      maxInr: 130,
      note: 'Estimated approximate local pricing in INR for consumable items (potatoes, 100 g salt and 100 g sugar packs, toothpick markers, and optional cups/ruler); prices are approximate estimates and not live-verified quotes. Reusable school-lab or household measuring, weighing, mixing, and prep equipment (0.1 g-resolution digital kitchen scale or laboratory balance, small weighing boat/tare cup, 500 ml graduated measuring jug/beaker, 25–50 ml graduated cylinder or 10 ml syringe, clean dry ≥ 500 ml mixing pitcher, clean tap water, peeler, knife, chopping board, scooping spoon, paper towels, and labels) is separated at ₹0 added cost when borrowed or already owned (purchasing jars, measuring jugs, or a digital pocket scale separately increases spend).',
    },
    materials: [
      {
        name: 'Medium firm raw potatoes (2 potatoes for Cups A & B; 3rd potato reserved for Strips 1 & 2)',
        quantity: 3,
        unit: 'pieces',
        estimatedPriceInr: 25,
      },
      {
        name: 'Clear straight-sided cups or flat-bottomed cylindrical jars (~8.0 cm internal diameter, ≥ 5.0 cm internal height, stable flat base so 6.0 cm strips lie flat; Dish 1: Cup A; Dish 2: Cup B; Dish 3: Strip 1 water; Dish 4: Strip 2 salt)',
        quantity: 4,
        unit: 'pieces',
        estimatedPriceInr: 30,
        alternativeMaterial: 'Four reused clean straight-sided household glasses or jars (~8.0 cm inner diameter, ≥ 5.0 cm internal height) at zero added cost',
      },
      {
        name: 'Table salt (100 g small pack; 37.5 g needed for 250 ml of 15% w/v solution, leaving 62.5 g spare) and granulated cane sugar (100 g small pack; 10.0 g needed for 20 ml sugar stock)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 20,
      },
      {
        name: 'Wooden toothpick pin markers and 15 cm metric ruler (mm markings)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 15,
        alternativeMaterial: 'Existing household toothpicks and school metric ruler at zero added cost',
      },
      {
        name: 'Reusable school-lab or household measuring, mixing & prep equipment (zero added cost when borrowed/owned): digital kitchen scale or school laboratory balance (0.1 g resolution), weighing boat/small tare cup or folded parchment paper, 500 ml graduated measuring jug/beaker (with 50 ml and 250 ml markings for 250 ml salt solution), 25–50 ml graduated cylinder or 10 ml medicine syringe with 1–2 ml markings (for 20 ml sugar stock), clean dry ≥ 500 ml mixing pitcher and stirring spoon (if combining sequential batches), clean tap water, vegetable peeler, kitchen knife, chopping board, small scooping spoon, paper towels for gentle blotting, masking-tape labels, and marker',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
        alternativeMaterial: 'If a 0.1 g digital scale/balance is unavailable (or if buying one separately, which adds hardware cost outside consumables), omit the % mass-change calculation, use level kitchen measuring spoons (~15 ml tbsp / ~5 ml tsp; ~2 tsp sugar and ~1 tbsp salt per 15 g) solely as rough approximate guides, and record meniscus shift (mm), strip length (mm), and bendability without claiming laboratory-level mass precision. If no 500 ml graduated jug is available and only a 100 ml graduated cylinder (1 ml markings) is used, do not measure 250 ml in one operation—prepare two 100 ml batches (15.0 g salt topped up to 100 ml each) plus one 50 ml batch (7.5 g salt topped up to 50 ml) in the 100 ml cylinder and combine them in a clean dry ≥ 500 ml mixing pitcher.',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Carve Cup A and Cup B from 2 of the 3 potatoes',
        instruction:
          'Set the 3rd potato aside for Step 3. Using 2 of the 3 medium raw potatoes on a chopping board, have an adult peel the lower half of each, slice a flat bottom so each stands upright without wobbling, and carve/scoop a rounded spoon-scooped top cavity ~2.0–2.5 cm wide and ~2.5 cm deep—leaving at least 5–8 mm minimum wall and base thickness so you never pierce through (avoid carving a wider straight-sided cavity, which increases half-height fill volume beyond 4–6 ml). Confirm each potato cup (~5–6 cm wide) fits inside an ~8.0 cm internal-diameter straight-sided container with surrounding space for bath liquid. Rinse briefly, gently pat dry with a paper towel, and label them Cup A and Cup B.',
      },
      {
        stepNumber: 2,
        title: 'Label Dish 1–Dish 4 and prepare 50% w/v sugar (20 ml) and 15% w/v salt (250 ml) solutions',
        instruction:
          'Label four standardized clear straight-sided containers (~8.0 cm internal diameter, ≥ 5.0 cm internal height, stable flat base) Dish 1–Dish 4 with masking tape and marker. Always use a tared weighing boat, small cup, or folded parchment paper on the 0.1 g balance when weighing solutes, and prepare solutions distinguishing solute mass (g), total final solution volume (ml), and concentration (% w/v = [solute mass in g / total solution volume in ml] × 100): (a) 50% w/v sugar stock (20 ml final volume): weigh 10.0 g granulated sugar into a tared weighing boat, transfer into a 25–50 ml graduated cylinder or small mixing cup marked with a 10 ml syringe, dissolve in ~14 ml clean tap water, and top up with water to exactly 20 ml total solution volume (if using kitchen spoons without a scale, ~2 tsp sugar is only a rough approximation, not an exact mass). (b) 15% w/v salt solution (250 ml combined batch for Dish 2 and Dish 4): weigh 37.5 g table salt from the 100 g pack (leaving 62.5 g spare) into the tared weighing boat and transfer into a 500 ml graduated measuring jug/beaker—do not attempt to measure 250 ml final solution in a single operation inside a 100 ml vessel. Dissolve the 37.5 g salt completely in ~210 ml clean tap water, then top up with tap water directly to the 250 ml graduation mark ((37.5 g / 250 ml) × 100 = 15% w/v; ~1 tbsp per 15 g is only a rough spoon guide). Sequential-batch alternative if using a 100 ml graduated cylinder (1 ml markings): make two batches of 15.0 g salt topped up to 100 ml total volume each plus one half-batch of 7.5 g salt topped up to 50 ml total volume, and pour all three complete batches into a clean dry ≥ 500 ml mixing pitcher and stir; combining identical 15% w/v solutions yields 37.5 g in 250 ml with concentration unchanged at 15% w/v. Next, place Cup A in Dish 1 first, pour 0% plain tap water around the outside to ~2.0 cm depth (never above half Cup A’s height; ~44–61 ml net around a ~5–6 cm cup in an 8.0 cm jar), and spoon ~4–6 ml of 50% w/v sugar stock into Cup A’s rounded spoon-scooped (~2.0–2.5 cm wide) cavity to a maximum fill of approximately half the cavity height without exceeding the 20 ml stock (set aside excess stock). Place Cup B in Dish 2 first, pour 15% w/v salt solution around the outside to ~2.0 cm depth (never above half Cup B’s height; ~44–61 ml net, leaving ~189–206 ml of the 250 ml batch for Dish 4), and fill Cup B’s rounded spoon-scooped (~2.0–2.5 cm wide) cavity with ~4–6 ml of 0% plain tap water (at most approximately half the cavity height). Pin a toothpick horizontally inside each cavity at the starting meniscus and record initial cavity height (mm).',
        tip: 'In ~8.0 cm internal-diameter straight-sided containers, Dish 2 (~44–61 ml) and Dish 4 (~120–145 ml) require ~164–206 ml of 15% w/v salt solution combined; preparing 250 ml total (37.5 g salt topped up to 250 ml) covers both dishes with ~44–86 ml preparation margin.',
      },
      {
        stepNumber: 3,
        title: 'Cut, measure, and weigh 2 peeled strips from the 3rd potato for Dish 3 and Dish 4',
        instruction:
          'From the reserved 3rd potato, have an adult cut two uniform skin-free rectangular strips measuring 6.0 × 1.0 × 1.0 cm (60 × 10 × 10 mm) on the chopping board using the metric ruler. Gently blot surface moisture on a dry paper towel without squeezing, measure each strip’s initial length (60 mm), and weigh each strip separately on a tared weighing boat/parchment paper using the 0.1 g balance to record Initial mass (g) for Strip 1 and Strip 2 in your notebook (skip weighing only if no 0.1 g scale is available). Lay Strip 1 flat on the base of Dish 3 (~8.0 cm internal diameter; 6.0 cm strip sits cleanly flat with ~1.0 cm clearance on each end), then add 0% plain tap water until the 1.0 cm-high strip is completely submerged with a 1.5–2.0 cm liquid margin above it (2.5–3.0 cm total depth; in an 8.0 cm cylindrical dish, π × 4.0² × 2.5–3.0 cm = 125.7–150.8 ml empty, or ~120–145 ml net after 6.0 ml strip displacement). Lay Strip 2 flat in Dish 4 (~8.0 cm internal diameter), then pour the remaining 15% w/v salt solution from your 250 ml batch until the strip is completely submerged to 2.5–3.0 cm total depth (1.5–2.0 cm margin above the strip; ~120–145 ml net after 6.0 ml strip displacement, leaving ~44–86 ml spare margin from the 250 ml batch; turn or gently press once if dense brine buoys the strip).',
      },
      {
        stepNumber: 4,
        title: 'Leave undisturbed for 90–120 minutes, then measure meniscus, strip mass, and firmness',
        instruction:
          'Leave all 4 labeled dishes undisturbed at room temperature for 90–120 minutes (~30 min active prep + 90–120 min passive osmosis soak = 2–2.5 hours total). Without spilling, measure and record whether the liquid meniscus in Cups A and B rose, fell, or remained nearly unchanged relative to the toothpick markers (in mm). Next, remove Strip 1 (Dish 3) and Strip 2 (Dish 4), blot excess surface liquid gently with a dry paper towel (do not squeeze the tissue), immediately record each strip’s Final mass (g) on the tared 0.1 g balance, and measure final length (mm) and qualitative bendability/firmness.',
      },
      {
        stepNumber: 5,
        title: 'Calculate percentage change in mass and explain positive, negative, and isotonic results',
        instruction:
          'For each weighed strip, compute Percentage change in mass = ((Final mass − Initial mass) / Initial mass) × 100. Use your measured shifts and mass changes to interpret the tonicity of each setup: a positive percentage change in mass (Final mass > Initial mass, typically Strip 1 in 0% tap water, alongside Cup A’s cavity gaining fluid) means net water moved inward into potato cells by endosmosis from a hypotonic bath, raising internal turgor pressure and firmness; a negative percentage change in mass (Final mass < Initial mass, typically Strip 2 in 15% w/v salt solution, alongside Cup B’s cavity losing fluid) means net water moved outward by exosmosis into a hypertonic bath, reducing turgor pressure so tissue softens and shrinks slightly. Contrast both outcomes with an isotonic solution (zero net water flow and ~0% mass change), noting that this single-session test covers only these two solute contrasts at room temperature and does not prove every aspect of osmosis in isolation.',
      },
    ],
    educationalExplanation:
      'Osmosis is the net diffusion of water molecules across a selectively permeable membrane from a region of higher water potential (hypotonic, more dilute solution) to a region of lower water potential (hypertonic, higher solute concentration). Living potato cell membranes allow water to cross while restricting dissolved sucrose and salt ions: in hypotonic tap water (0% added solute), water enters cells, raising turgor pressure (producing a positive percentage change in mass in Strip 1 and raising Cup A’s meniscus against 50% w/v sugar); in hypertonic 15% w/v salt brine, water exits cells (producing a negative percentage change in mass, shrinkage, and limpness in Strip 2 and lowering Cup B’s meniscus); in an isotonic medium matching cell-sap water potential, water moves equally in both directions with zero net change. Because one school trial tests only a small set of solutions without a multi-concentration curve or controlled temperature bath, it demonstrates core osmotic direction rather than proving every quantitative aspect of membrane transport.',
    learningObjectives: [
      'Demonstrate endosmosis and exosmosis across living potato cell membranes using distinct solute concentrations (% w/v).',
      'Measure initial and final strip mass (0.1 g resolution) and compute Percentage change in mass = ((Final mass − Initial mass) / Initial mass) × 100.',
      'Interpret positive vs. negative mass changes, meniscus shifts, and turgor firmness in terms of hypotonic, hypertonic, and isotonic external solutions.',
    ],
    safetyInstructions: [
      'Have an adult peel and carve potato cups and rectangular strips on a flat chopping board with knife blades directed away from fingers.',
      'Discard all raw potato pieces and salt/sugar solutions immediately after recording measurements—never taste or eat experimental materials.',
      'Wash hands, knives, spoons, dishes, weighing boat, weighing scale pan, and work surfaces thoroughly with soap and water after handling raw potato starch and concentrated solutions.',
    ],
    imageReferences: [
      {
        visualKey: 'potato-osmosis',
        alt: 'Labeled 4-dish potato osmosis setup in ~8.0 cm diameter × ≥ 5.0 cm height straight-sided jars showing Dish 1 Cup A (50% w/v sugar cavity in 0% water), Dish 2 Cup B (0% water cavity in 15% w/v salt), Dish 3 Strip 1 (0% water, 2.5–3.0 cm depth), Dish 4 Strip 2 (15% w/v salt, 2.5–3.0 cm depth from 250 ml batch), 0.1 g balance, 500 ml graduated jug, and metric ruler',
        caption: 'Illustrative schematic — not to scale and not physically validated. Four standardized ~8.0 cm × ≥ 5.0 cm straight-sided dishes test Cup A endosmosis, Cup B exosmosis, and 6.0 × 1.0 × 1.0 cm strip mass/length changes using a 250 ml 15% w/v salt batch (37.5 g salt), 500 ml graduated jug, 0.1 g scale, and ruler.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'dna-double-helix-3d-model',
    slug: 'dna-double-helix-3d-model',
    title: 'DNA Double Helix & Base-Pairing 3D Model',
    shortDescription:
      'Twisted 3D macromolecular model illustrating antiparallel sugar-phosphate strands and complementary A–T and G–C base pairs.',
    detailedDescription:
      'Designed for senior secondary Genetics, this freestanding 3D model mounts 10 wire-threaded color-coded straw rungs inside an external 8–10 mm wooden dowel L-frame stand anchored to a ballasted 22 × 22 cm double-wall corrugated cardboard base. Two 65 cm craft-wire backbones remain separated by 8.5 cm at fixed 0.5 cm top and bottom spreader bars, carry 40 color-coded deoxyribose and phosphate beads (20 nucleotides), and build bottom-up via a Form-Then-Seat cycle on a removable cardboard Spacer-Bridge jig (a 3-part ±X 13.0 × 10.6 × 0.5 cm Ø 8.80 cm smooth-rim split collar with a flush-clear Drop-In Cross-Key 180° Key-Plug and two 1.3 × 1.35 × 0.4 cm radial Slide-Out Notch-Gate Tabs indexed every 40°, one Monolithic Clipped-Disc 10.3 × 7.6 × 0.5 cm 2-ply notched Saddle-Bridge Carrier, two double-ported 39.5 cm braced jig towers linked at their outer ribs by a 2-ply 5.1 × 16.4 × 1.0 cm C-shaped +X outrigger top tie bridge, three 1.5 × 22.0 cm slide-out cradle bridges over 1.4 cm Outer Front Spacer Clips, and a 3.4 cm step-gauge) at 40° per 3.4 cm rise; after all 10 rungs are formed and seated, the C-shaped rib bridge and all three 22.0 cm Cradle Bridges are pulled straight forward through Front and Back Tower exit ports before removing the Front Tower and flexing the full helix ~3° (~2.2 cm) forward into a 1.8 cm-wide open-front fold-down U-channel saddle with a 44.3 cm bearing ceiling at 360°.',
    classes: [10, 11, 12],
    classLabel: 'Classes 10–12',
    subject: 'Biology',
    projectType: '3D Model',
    difficulty: 'Intermediate',
    estimatedCompletionTime: '3–4 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 190,
      maxInr: 290,
      note: 'Indicative INR stationery and craft estimates only (not live-verified retail quotes); recycled corrugated cardboard (including the removable Spacer-Bridge jig: 3-part ±X Ø 8.80 cm smooth-rim split collar + flush-clear Drop-In Cross-Key 180° Key-Plug + Slide-Out Notch-Gate Tabs, Monolithic Clipped-Disc 2-ply Saddle-Bridge Carrier, double-ported braced 39.5 cm jig towers + 2-ply rib-mounted C-shaped outrigger top tie bridge, upward-flanged L-bracket shelves + Outer Front Spacer Clips, 22.0 cm slide-out cradle bridges, 0.5 cm top-saddle roof spacer, and step-gauge scraps), paper coupler-shim strips, household base ballast (250–300 g sand/rice/pebbles), flag paper, and reusable tools are separated at ₹0 added cost.',
    },
    materials: [
      {
        name: 'Color-coded rigid drinking straws (~20 cm × 5–6 mm bore; 4 colors: Blue=A, Yellow=T, Green=G, Red=C; yields 20 base segments = 95.0 cm net length across 10 rungs from ~6–8 cut straws + spares)',
        quantity: 20,
        unit: 'pieces (5 per color)',
        estimatedPriceInr: 40,
        alternativeMaterial: 'Foam craft rods cut and painted in four distinct colors',
      },
      {
        name: 'Flexible insulated or annealed craft wire (18–20 SWG, ~1.0–1.4 mm OD, 2.0 m total: two 65 cm backbone rails + 40 cm L-joint/saddle lashing + 30 cm spare)',
        quantity: 1,
        unit: 'spool (2.0 m)',
        estimatedPriceInr: 55,
        alternativeMaterial: 'Galvanized floral stem wire (18–20 SWG, 2.0 m total)',
      },
      {
        name: 'Wooden dowels (8–10 mm diameter: 46 cm vertical side post + 16 cm top arm) and 10 bamboo toothpicks (~2 mm diameter, trimmed to 3.0 cm cores for bore-fitted paper-shimmed couplers)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 55,
        alternativeMaterial: 'Straight 8–10 mm bamboo garden stakes + 4–5 mm trimmed wooden skewers matched to straw bore',
      },
      {
        name: 'Plastic craft beads (6–8 mm diameter, ≥ 2.0 mm center bore: 20 White deoxyribose sugar + 20 Orange phosphate + 4 spares)',
        quantity: 44,
        unit: 'pieces',
        estimatedPriceInr: 45,
        alternativeMaterial: 'Two-color wooden or clay craft beads with ≥ 2.0 mm center bore',
      },
      {
        name: 'Masking tape roll (12–18 mm wide; for anchoring/locking paper coupler-shim strips, center H-bond sleeves, wire-stop collars, cushioned carrier-leg cheek straps, peelable jig-tower/tab/bridge loops, base ballast straps, and stand lashing)',
        quantity: 1,
        unit: 'roll',
        estimatedPriceInr: 30,
      },
      {
        name: 'White PVA wood/craft glue (30–50 ml bottle; for dowel-to-cardboard base socket, 2-ply cardboard laminations, and gussets—not for smooth straw surfaces)',
        quantity: 1,
        unit: 'small bottle',
        estimatedPriceInr: 25,
        alternativeMaterial: 'Household white craft glue already on hand (₹0 added cost)',
      },
      {
        name: 'Recycled heavy double-wall corrugated cardboard (~8–10 mm for 22 × 22 cm baseplate, two 8 × 6 cm front/back (±Y) gussets, one 8 × 2.2 cm in-plane (+X) compression gusset, and open-front fold-down top U-saddle side/back flaps; plus ~4–5 mm single-wall carton sheets for the two 10.5 × 1.5 × 0.5 cm spreader bars, 10.5 × 1.8 × 0.5 cm top-saddle roof spacer, and the removable Spacer-Bridge jig: two 4.0 × 39.5 cm double-ported L-angle removable jig towers with 3.0 cm outward ribs, 4.0 × 4.0 cm wall feet & 2.5 × 3.0 cm rib feet, three 2.2 × 2.8 cm Front Tower exit ports & three 2.2 × 2.3 cm Back Tower exit ports, one 2-ply 5.1 × 16.4 × 1.0 cm C-shaped +X outrigger rib-mounted top tie bridge, six 3.0 × 2.0 cm upward-flanged L-bracket shelf ledges with 0.8 × 0.5 cm channel stops forming a 1.8 cm channel + three 3-ply 1.5 × 0.8 × 1.4 cm Outer Front Spacer Clips, three 1.5 × 22.0 × 0.5 cm double-ported slide-out cradle bridges, 3-part ±X 13.0 × 10.6 × 0.5 cm Spacer-Bridge Ø 8.80 cm smooth-rim split collar [6.0 × 10.6 cm Right Half, two 7.0 × 4.6 cm Left Quarters with 0.70 × 1.00 cm keyway pockets, Flush-Clear Drop-In Cross-Key 180° Key-Plug (2.10 × 1.4 × 0.5 cm stem + cross-wings & -X upper flange 0.80 × 3.4 × 0.4 cm), and two 1.3 × 1.35 × 0.4 cm radial Slide-Out Notch-Gate Tabs with 2.0 × 3.0 mm U-notches], one Monolithic Clipped-Disc 2-ply Saddle-Bridge Carrier [10.3 × 7.6 × 0.5 cm deck + two 2-ply 2.0 × 2.78 × 1.0 cm cushioned-notch legs], and 4.0 × 3.4 cm verification step-gauge) + 250–300 g non-hazardous household ballast (2 sealed dry sand/rice/pebble pouches)',
        quantity: 1,
        unit: 'recycled box + ballast set',
        estimatedPriceInr: 0,
      },
      {
        name: 'Reusable classroom/home tools & stationery (scissors, adult-operated junior hacksaw/craft knife, 30–50 cm metric ruler, protractor, wire cutter/pliers, pushpin/awl with scrap cardboard block, fine black permanent marker, scrap cardstock/heavy notebook paper strips for coupler shims + 5′/3′ flags)',
        quantity: 1,
        unit: 'reused tool kit',
        estimatedPriceInr: 0,
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Cut 20 complementary base segments and join 10 rungs with bore-fitted paper-shimmed couplers',
        instruction:
          'Assign four straw colors (Blue = Adenine [A], Yellow = Thymine [T], Green = Guanine [G], Red = Cytosine [C]). Cut purines (A, G) to 5.5 cm and pyrimidines (T, C) to 4.0 cm (total rung width = 9.5 cm). Follow the mixed 10-bp sample sequence from top Rung 1 to bottom Rung 10 so both strands contain purines and pyrimidines—Strand 1 (5′→3′): A-T-G-C-A-C-G-T-C-A paired with complementary Strand 2 (3′←5′): T-A-C-G-T-G-C-A-G-T (5 each of A, T, G, and C segments = 20 segments = 95.0 cm net length, or 4.75 full 20 cm straw equivalents; cut from approximately 6–8 physical straws from the 20-piece pack depending on color grouping and test-fit offcuts, retaining remaining straws as spares). Trim 10 bamboo toothpicks (~2 mm) to 3.0 cm rigid cores and blunt cut ends. Because thin masking tape alone adds very little thickness per wrap and cannot reliably fill a 5–6 mm straw bore in a few turns, cut 2.6 cm-wide strips of scrap cardstock or heavy notebook paper using test-fit starting lengths of ~8–10 cm for scrap cardstock or ~20–25 cm for heavy notebook paper. Anchor only the inner starting edge of the 2.6 cm strip to the center of the 3.0 cm toothpick using a small ~5 mm masking-tape anchor tab (or a tiny PVA dot kept strictly on the wooden core center, wiped clean off the 2 mm bare ends, and cured dry for 5–10 minutes before test-fitting so zero wet adhesive touches straw interiors). Roll the 2.6 cm paper collar tightly lengthwise around the centered toothpick (leaving ~2 mm bare wood tip lead-in at each end), then test-fit directly inside a spare cut straw piece without tools or calipers: if the collar slides in loose or wobbles, unroll and add 1–2 cm of strip length (or an extra paper wrap); if it is too tight or threatens to buckle the straw rim, unroll and trim 1–2 cm off the outer tail until it inserts smoothly with firm hand friction, then tape the outer paper tail flat along the collar. Push each complementary straw pair 1.5 cm onto opposite ends of its fitted coupler until the cut rims butt flush, and wrap a 1.2 cm outer masking-tape band across the center seam (do not rely on PVA glue on smooth plastic straws).',
        tip: 'Keeping purines (5.5 cm) longer than pyrimidines (4.0 cm) preserves a uniform 9.5 cm rung width (~2.0 nm real diameter at 4.75 cm/nm). Note that real B-DNA uses 10 steps per turn (~36° each, 3.4 nm pitch); for clear hand-assembly spacing, this model uses an expanded axial scale (3.4 cm per 0.34 nm rise = 10.0 cm/nm, ~2.1× vertical stretch) and 9 inter-rung gaps of 40° each to complete a full 360° turn across 10 rungs.',
      },
      {
        stepNumber: 2,
        title: 'Mark hydrogen bond counts on the outer masking-tape sleeves',
        instruction:
          'With a fine-tip black permanent marker, draw 2 black dots on the 1.2 cm center masking-tape sleeve of every A–T or T–A rung (2 hydrogen bonds) and 3 black dots on every G–C or C–G rung (3 hydrogen bonds). Let ink dry completely.',
      },
      {
        stepNumber: 3,
        title: 'Assemble the L-frame stand, 44.3 cm-ceiling 1.8 cm U-saddle, non-colliding gussets, ballasted baseplate, and double-ported Spacer-Bridge jig',
        instruction:
          'Glue two 22 × 22 cm corrugated cardboard squares cross-grain with PVA glue to make a rigid ~8–10 mm baseplate. Cut a tight 8–10 mm socket hole through the top layer (3.5 cm from the left edge along the centerline, post right face at x = 4.0 cm), coat the bottom 1 cm of the 46 cm vertical wooden dowel (8–10 mm diameter) with PVA glue, press it firmly into the socket (leaving 45 cm above the base surface). To stiffen the post root without colliding with the bottom spreader bar (which sits at x = 6.75–17.25 cm, leaving only 2.75 cm clearance from the post), glue and tape two 8 × 6 cm triangular cardboard gussets oriented front and back (±Y, perpendicular to the top arm, along y = 4.5–10.5 cm and y = 11.5–17.5 cm with 4.5 cm front/back base margins and 3.25 cm X-clearance from the helix envelope), plus one compact 8 × 2.2 cm in-plane (+X) compression gusset along the centerline from the post (x = 4.0 to 6.2 cm, stopping 0.55 cm short of the bottom spreader at x = 6.75 cm and 1.55 cm clear of the left wire anchor at x = 7.75 cm). Assuming an upper stand-plus-helix load of ~70–100 g elevated up to 45 cm above a lightweight unballasted cardboard baseplate (~50–70 g) with the post set 3.5 cm from the left edge, add analytical tipping protection by strapping two flat sealed pouches of non-hazardous household ballast (250–300 g total of dry sand, rice, or smooth pebbles) onto the baseplate—one ~150 g packet in the left/front-back corner beside the post/perpendicular gusset zone (x ≈ 0.5–3.0 cm) and one ~100–150 g packet in the right quadrant (x ≈ 17.5–21.5 cm), completely clear of the central 10.5 × 1.5 cm bottom spreader bar and the x = 10.0–14.0 cm removable jig-tower strips. At the top of the vertical post, file/notch a 2 mm saddle (placing the arm underside at 44.8 cm above the base), seat the 16 cm horizontal wooden top arm at 90°, apply PVA glue, and bind the joint tightly in a figure-8 wire lashing using 20 cm of craft wire over-wrapped with masking tape (never rely on PVA glue alone on a round-dowel butt joint). Under the top arm centered 8.5 cm from the vertical post (helix axis at x = 12.0 cm, leaving 7.5 cm overhang past the helix axis), laminate and tape a single-wall 10.5 × 1.8 × 0.5 cm top-saddle roof spacer directly below the 44.8 cm arm underside to form an open-front fold-down U-channel locking saddle with a 1.8 cm wide channel (y = 10.10–11.90 cm, +0.15 cm side play per side around the 1.5 cm spreader) and a flat bearing ceiling at 44.3 cm (leaving +0.50 cm static / +0.52 cm flexed headroom above a 0.5 cm spreader bar seated at 43.0–43.5 cm plus up to 0.30 cm folded 1.4 mm wire tails and tape = 43.80 cm stack, so the spreader glides in horizontally with zero forcing): build the U-saddle with a fixed 1.0 cm rear (+Y) back-stop wall (at y = 11.90 cm, z = 43.3–44.3 cm) and a scored front (-Y) locking flap hinged 180° flat upward onto the top arm (at or above z = 44.3 cm) during assembly, keeping the 20 cm saddle-locking lashing wire coiled loosely nearby until Step 4. From ~4–5 mm (0.5 cm) single-wall corrugated cardboard, cut both 10.5 × 1.5 × 0.5 cm spreader bars and punch two wire holes 8.5 cm apart (±4.25 cm from center) in each bar; glue and tape ONLY the bottom spreader bar flat onto the baseplate centered directly beneath the top saddle (0.5 cm height, spanning x = 6.75–17.25 cm with 42.5 cm clear span to the 43.0 cm top spreader seat), and set the unmounted 0.5 cm top spreader bar aside until Step 4. From ~4–5 mm single-wall corrugated cardboard scraps, build the removable Spacer-Bridge jig system (maintaining exact 8.5 cm rail separation at every 40° step without post tape-tacking; note that cardboard crush stiffness and tape-on-straw friction are analytically estimated and not physically prototype-tested): (a) one 4.0 × 3.4 cm cardboard Step-Gauge Block plus one Monolithic Clipped-Disc 2-Ply Saddle-Bridge Carrier—cut a Ø 10.30 cm circular deck clipped flat to 7.60 cm width (10.30 × 7.60 × 0.5 cm) perpendicular to the target rung axis, and glue it centered onto two cross-grain laminated 2-ply legs (each 2.0 × 2.78 × 1.0 cm wide along the base straw) positioned at r = ±1.40 cm from the rung midpoint (inner faces 0.30 cm clear of the 1.2 cm center tape sleeve and outer faces 1.95 cm clear of the 8 mm sugar beads), each cut with a centered 7.0 mm wide × 7.0 mm deep bottom U-notch lined inside with a 5 mm folded masking-tape friction cushion (~6.7 mm net finished width clearing ~5.4–6.4 mm straw OD with zero crush and 2.08 cm bearing height from rung top to deck underside so the 0.5 cm collar deck top sits cleanly at Z_above - 0.50 cm while keeping the entire clipped deck ≥ 0.29 cm clear of both rising wires); (b) the 3-part ±X Ø 8.80 cm Smooth-Rim Spacer-Bridge Split Collar + Flush-Clear Drop-In Key-Plug + Slide-Out Notch-Gate Tabs—mark a 13.0 × 10.6 × 0.5 cm card (x = 5.0–18.0 cm, y = 5.7–16.3 cm) with a central 8.80 cm diameter circle (R_rim = 4.40 cm centered at x = 12.0, y = 11.0 cm, giving +0.08 cm radial clearance outside 1.4 mm wire outer surfaces at r = 4.32 cm) and radial ray lines drawn across the top face every 20° (1.48 cm wire-circle arc spacing) highlighting the nine 40° intervals (0°/360° [the same ray], 40°, 80°, 120°, 160°, 200°, 240°, 280°, and 320°). Cut out a smooth central 8.80 cm bore with NO fixed deep radial rim notches on the main collar halves, split along x = 12.0 cm (90°–270°) plus a 1.4 cm post-clearance channel (y = 10.3–11.7 cm on the -X side), and cut matching 0.70 × 1.00 cm rectangular keyway pockets into the channel edges of both Left Quarters at x = 5.70–6.40 cm (leaving 0.70 cm solid -X retaining walls at x = 5.00–5.70 cm and 1.26 cm +X walls ahead of the bore) to form: (1) a 6.0 × 10.6 × 0.5 cm Right Half (x = 12.0–18.0 cm, y = 5.7–16.3 cm), (2) a 7.0 × 4.6 × 0.5 cm Front-Left Quarter (x = 5.0–12.0 cm, y = 5.7–10.3 cm, 0.20 cm clear of post y = 10.5 cm and 1.00 cm clear of post x = 4.0 cm), (3) a 7.0 × 4.6 × 0.5 cm Back-Left Quarter (x = 5.0–12.0 cm, y = 11.7–16.3 cm, 0.20 cm clear of post y = 11.5 cm), (4) one Flush-Clear Drop-In Cross-Key 180° Key-Plug built from a 0.5 cm lower cross-stem (2.10 × 1.4 cm body spanning x = 5.50–7.60 cm across the channel—giving 2.10 cm solid backing while staying +0.08 cm clear of the 180° wire outer face at x = 7.68 cm and +1.50 cm clear of the post—with integral 0.60 × 0.95 cm cross-locking wings at x = 5.75–6.35 cm that drop -Z into both 0.70 × 1.00 cm pockets) laminated under a 0.4 cm -X upper retention flange (0.80 × 3.4 cm spanning x = 5.20–6.00 cm, y = 9.30–12.70 cm, staying +1.20 cm clear of the post and overlapping 1.00 cm onto each Left Quarter while leaving the entire bore rim unobstructed above x = 6.00 cm), unlocking only via a +0.6 cm vertical (+Z) lift, and (5) two removable 1.3 × 1.35 × 0.4 cm radial Slide-Out Notch-Gate Tabs, each cut with one centered 2.0 mm wide × 3.0 mm deep radial wire-indexing U-notch (outer seat at r = 4.32 cm backed by 1.05 cm solid tab cardboard and overhanging inward to r = 4.02 cm) so sliding each tab 0.45 cm radially outward along its θ / θ + 180° ray line leaves its tip at r = 4.47 cm (+0.15 cm clear of the wire, ≥ +0.18 cm clear of the Key-Plug -X flange, ≥ +0.36 cm clear of towers, and ≥ +2.18 cm clear of the post at every angle 0°–360°). In this coordinate frame around helix center (0, 0) / baseplate (12.0, 11.0) cm, Strand 1 (θ) and Strand 2 (θ + 180°) lock 8.50 cm apart at exact (Δx, Δy)/(X, Y) coordinates: 0°/360° (Rungs 10 & 1) S1 (+4.25, 0.00)/(16.25, 11.00) & S2 (-4.25, 0.00)/(7.75, 11.00); 40° (Rung 9) S1 (+3.26, +2.73)/(15.26, 13.73) & S2 (-3.26, -2.73)/(8.74, 8.27); 80° (Rung 8) S1 (+0.74, +4.19)/(12.74, 15.19) & S2 (-0.74, -4.19)/(11.26, 6.81); 120° (Rung 7) S1 (-2.13, +3.68)/(9.88, 14.68) & S2 (+2.13, -3.68)/(14.13, 7.32); 160° (Rung 6) S1 (-3.99, +1.45)/(8.01, 12.45) & S2 (+3.99, -1.45)/(15.99, 9.55); 200° (Rung 5) S1 (-3.99, -1.45)/(8.01, 9.55) & S2 (+3.99, +1.45)/(15.99, 12.45); 240° (Rung 4) S1 (-2.13, -3.68)/(9.88, 7.32) & S2 (+2.13, +3.68)/(14.13, 14.68); 280° (Rung 3) S1 (+0.74, -4.19)/(12.74, 6.81) & S2 (-0.74, +4.19)/(11.26, 15.19); 320° (Rung 2) S1 (+3.26, -2.73)/(15.26, 8.27) & S2 (-3.26, +2.73)/(8.74, 13.73); (c) two removable 39.5 cm-tall double-ported L-angle Jig Towers (each cut from a 39.5 × 7.0 cm sheet scored lengthwise into a 4.0 cm wall + 3.0 cm outward stiffening rib at x = 13.5–14.0 cm, fitted with a 4.0 × 4.0 cm outward wall foot and a 2.5 × 3.0 cm outward rib foot) mounted temporarily at x = 10.0–14.0 cm along y = 4.8 cm (Front tower inner face, wall foot covering y = 0.8–4.8 cm, rib extending to y = 1.8 cm) and y = 17.2 cm (Back tower inner face, wall foot covering y = 17.2–21.2 cm, rib extending to y = 20.2 cm)—creating a 12.4 cm clear inner span (0.90 cm clear outside the 10.6 cm collar y = 5.7–16.3 cm, 1.45 cm outside the 9.5 cm rung envelope, 6.0 cm clear of the post, 3.8 cm clear of the +X gusset, and 3.5 cm below the 43.0 cm top spreader) held to the baseplate only by peelable masking-tape tabs on both feet. Cut three 2.2 × 2.8 cm exit ports into the Front Tower wall (x = 10.90–13.10 cm) at z = 14.4–17.2, 24.6–27.4, and 34.8–37.6 cm and three 2.2 × 2.3 cm rear exit ports into the Back Tower wall (x = 10.90–13.10 cm) at z = 15.8–18.1, 26.0–28.3, and 36.2–38.5 cm (preserving intact 0.90 cm vertical edge columns plus the 3.0 cm rib and a 1.0 cm solid top header at z = 38.5–39.5 cm), and link both outer stiffening ribs at z = 39.5–40.5 cm with one 2-ply 5.1 × 16.4 × 1.0 cm C-shaped +X Outrigger Top Tie Bridge (two 1.0 cm arms covering x = 14.00–19.10 cm at y = 2.8–3.8 and y = 18.2–19.2 cm joined by a 1.0 cm outer +X spine at x = 18.10–19.10 cm and taped via 1.5 cm downward tabs to the outer x = 14.0 cm rib faces, leaving x < 14.0 cm unobstructed and staying ≥ 1.78 cm clear of all wires, ≥ 1.45 cm clear of 8 mm beads, and ≥ 1.03 cm clear of straw tips). Fold six 3.0 × 2.0 cm upward-flanged L-bracket shelf ledges (0.8 cm shelf landing + 1.2 cm upward mounting flange notched/trimmed to x = 10.50–10.90 & 13.10–13.50 cm so flanges flank each 2.2 cm port instead of blocking it): bond three Back shelves inward at y = 16.40–17.20 cm (tops flush with Back port sills z = 15.8, 26.0, and 36.2 cm, +0.10 cm clear behind the y ≤ 16.30 cm collar), and bond three Front shelves outward on the outer face of the Front Tower at y = 3.50–4.30 cm (1.40 cm lower, tops flush with Front port sills z = 14.4, 24.6, and 34.8 cm, +0.10 cm clear in front of the y ≥ 5.70 cm collar and +0.20 cm vertically clear above Step 2 collar+tabs); bond two 0.8 × 0.5 cm cardboard channel stops onto every shelf flanking x = 11.10–12.90 cm (true 1.8 cm channel centered at x = 12.0 cm), and stack three 3-ply 1.5 × 0.8 × 1.4 cm Outer Front Spacer Clips (each with a front pull-tab) onto the Front shelf landings outside the Front Tower (y = 3.50–4.30 cm, z = 14.4–15.8, 24.6–26.0, 34.8–36.2 cm); and (d) three 1.5 × 22.0 × 0.5 cm double-ported slide-out Cradle Bridges (extending from a 1.5 cm unobstructed front grip at y = 2.0–3.5 cm through the Front and Back Tower ports to y = 24.0 cm) marked at center (y = 11.0 cm) with compact 0.4 cm folded cardboard V-guide side stops angled at 120° (Bridge 1, Rung 7), 240° (Bridge 2, Rung 4), and 0°/360° (Bridge 3, Rung 1).',
        tip: 'Keeping the 250–300 g household ballast low and flat in off-center quadrants away from the spreader bar and removable tower feet (x = 10–14 cm) is an analytical stability measure (not physically bench-tested) to lower the center of gravity and resist lateral nudges.',
      },
      {
        stepNumber: 4,
        title: 'Pre-mark 65 cm rails, build bottom-up via Form-Then-Seat on the Spacer-Bridge jig, pull 22.0 cm Cradle Bridges forward before removing the Front Tower, and flex into the 44.3 cm saddle',
        instruction:
          'With protective glasses worn, have an adult snip two 65.0 cm backbone rails from the 2.0 m wire spool (130 cm rails + 40 cm stand lashing = 170 cm used, leaving 30 cm spare). Before bending, lay both straight 65.0 cm wires side by side and mark exact ruler ticks along each rail: 6.5 cm bottom anchor fold → 12.5 cm (Rung 10 after 6.0 cm bottom vertical riser) → 9 rung intervals totaling 40.6 cm helical arc length (the first 8 intervals spaced 4.5 cm apart at 17.0, 21.5, 26.0, 30.5, 35.0, 39.5, 44.0, and 48.5 cm for Rungs 9 through 2, and the final 9th interval spaced 4.6 cm to 53.1 cm for Rung 1, matching √[(2π × 4.25 / 9)² + 3.4²] ≈ 4.51 cm/gap per 3.4 cm vertical rise at r = 4.25 cm and √[(2π × 4.25)² + 30.6²] ≈ 40.6 cm total across 9 intervals) → 59.0 cm (5.9 cm top riser) → 65.0 cm (6.0 cm top anchor fold). Brace each rung flat on scrap cardboard and ask an adult to pierce cross-holes 5 mm (0.5 cm) inward from both outer straw ends (8.5 cm wire spacing). Feed ONLY the bottom ends of both wires up through the 8.5 cm-spaced holes in the fixed 0.5 cm bottom spreader bar up to the 6.5 cm mark, fold the 6.5 cm tails flat underneath, and tape securely—keep the top wire ends completely free while stacking rungs so you never force a 30.6 cm straight ladder onto a 40.6 cm helical path. Leave 6.0 cm straight vertical risers to the 12.5 cm mark, thread Strand 2’s terminal 5′ Orange phosphate bead onto a base stop collar, wrap 4 mm masking-tape stop collars below Rung 10 (0°, parallel to the bottom spreader), and thread Rung 10 onto both rails. Build upward from Rung 10 to Rung 1 in strict Form-Then-Seat cycles while maintaining constant 8.5 cm rail separation at every rung (r = 4.25 cm)—never tape-tack the rising wires directly to the vertical post at x = 3.5 cm, which would pull the helix inward and distort its radius: for each 40° step (0° → 40° → 80° → 120° → 160° → 200° → 240° → 280° → 320° → 360°), (1) BEFORE mounting the jig on Rung_below, slide 1 Orange phosphate bead onto each rising wire and wrap a 4 mm masking-tape wire-stop at Z_below + 0.45–0.85 cm so the bead sits at Z_below + 0.85–1.65 cm (+1.25 cm clear below the collar bottom at Z_above - 0.50 cm); (2) straddle the Monolithic Clipped-Disc 2-Ply Saddle-Bridge Carrier onto Rung_below with its two 2.0 × 2.78 × 1.0 cm legs straddling r = ±1.40 cm (cushioned 7.0 × 7.0 mm U-notches gripping the straw without crush, 0.30 cm clear of the center sleeve and 1.95 cm clear of outer beads) and its 7.60 cm clipped flats oriented perpendicular to the upcoming deg_above wire ray, anchoring both legs with peelable 2.5 cm cheek-tape loops; (3) seat the 3-part ±X Ø 8.80 cm Smooth-Rim Split Collar horizontally atop the Carrier deck (Right Half in from +X, Front-Left & Back-Left Quarters in from -X clearing the post by 0.20 cm, and drop the Flush-Clear 180° Key-Plug -Z into both 0.70 × 1.00 cm pockets until its -X upper flange rests flush on both quarters and its stem backs 2.10 cm at x = 5.50–7.60 cm, +0.08 cm clear of the 180° wire); (4) bend both wires gently 40° counter-clockwise over the pre-marked ~4.5 cm wire-arc tick onto the active deg_above / deg_above + 180° top ray lines, slide both 1.3 × 1.35 × 0.4 cm Slide-Out Notch-Gate Tabs inward to seat both wires inside the 2.0 × 3.0 mm U-notches at r = 4.32 cm outer edge (locking exact 8.5 cm separation), tack tabs lightly, verify exact 3.4 cm spacing (Z_above) with the 4.0 × 3.4 cm Step-Gauge Block, and wrap each wire’s 4 mm White sugar-bead tape stop at Z_below + 1.88–2.28 cm (+0.62 cm below collar bottom); (5) dismantle the Collar and Carrier BEFORE dropping the White sugar beads or threading Rung_above (so zero solid rungs or beads exist at Z_above to obstruct ±X removal): retract both Notch-Gate Tabs 0.45 cm radially outward (clearing wires, Key-Plug flange, towers, and post at all 10 angles), lift the Key-Plug +0.6 cm (+Z), slide Right Half +X and Left Quarters -X straight out across the smooth Ø 8.80 cm bore, and peel the cheek loops to lift off the Carrier cleanly (Steps 1–8 exit +X clearing wires and towers; Step 9 lifts 2.55 cm above Rung 1 to Z_leg_bot = 39.65 cm [Z_deck_top = 42.93 cm < 43.00 cm saddle backstop], shifts -0.20 cm in -X, and slides -Y over the 39.5 cm towers left of the x = 14.0–19.1 cm C-Bridge); (6) drop 1 White sugar bead onto each wire (Z_below + 2.28–3.08 cm), thread Rung_above horizontally onto both rails (Z_above ± 0.32 cm), and lock a 4 mm upper tape stop—plus Strand 1’s terminal 5′ Orange phosphate bead above Rung 1 at Step 9. At Rung 7 (z = 16.7 cm, 120°), Rung 4 (z = 26.9 cm, 240°), and Rung 1 (z = 37.1 cm, 0°/360°), feed each 1.5 × 22.0 × 0.5 cm Cradle Bridge through both tower ports atop the 1.4 cm Outer Front Spacer Clip (y = 3.50–4.30 cm) and Back shelf into the 1.8 cm shelf channels (x = 11.10–12.90 cm), seat the rung center inside the 0.4 cm V-guide stop, and wrap one peelable masking-tape loop. Never twist the two wires around each other at the center axis. Once all 10 rungs are completed and secured, remove all front-blocking jig supports in strict Bridges-First order BEFORE flexing while keeping BOTH towers taped down during bridge extraction: (1) gently peel the 3 tape loops off Rungs 7, 4, and 1 without twisting the wires; (2) peel the 2-ply 5.1 × 16.4 cm C-shaped Top Tie Bridge off the outer ribs (z = 39.5 cm); (3) extract all three 22.0 cm Cradle Bridges FIRST (top-down Bridge 3 → Bridge 2 → Bridge 1) while BOTH Jig Towers stay taped to the baseplate: slide each 1.5 × 0.8 × 1.4 cm Outer Front Spacer Clip sideways out of the open air landing (y = 3.50–4.30 cm), lower only the bridge’s front end 1.40 cm onto the Front shelf sill (z = 34.8, 24.6, or 14.4 cm while the rear remains supported on the Back shelf—dropping the center V-guide +0.24 cm clear below Rung 1/4/7 while keeping the bridge bottom ≥ +0.99 cm above Rung 2/5/8), and pull the 22.0 cm bridge smoothly forward (-Y) via its 1.5 cm front grip (y = 2.0–3.5 cm) under continuous two-point shelf support until the V-guide exits the Front Tower port; (4) ONLY AFTER all 3 Outer Front Spacer Clips and Cradle Bridges are out, peel the Front Tower’s 4.0 × 4.0 cm wall foot and 2.5 × 3.0 cm rib foot tape strips and slide the Front Tower straight forward (-Y) off the baseplate while keeping the Back Tower as rear alignment reference; (5) steady the upper helix near Rung 1 and smoothly flex the entire ~42.5 cm helix assembly ~3° (~2.2 cm) forward toward the open -Y front (do NOT bend only the short 5.9 cm top risers, which gives < 0.5 cm clearance and kinks the wire); (6) hold the 5.9 cm risers parallel at 8.5 cm spacing, thread them up through the unmounted 10.5 × 1.5 × 0.5 cm top spreader bar down to the 59.0 cm marks, and fold and tape the 6.0 cm top tails flat lengthwise along the top of the spreader bar (≤ 43.80 cm combined stack) without pulling the 8.5 cm-spaced holes together; (7) release the elastic flex slowly so the top spreader glides horizontally back (+Y) at 43.0–43.80 cm straight through the open front of the 1.8 cm-wide, 44.3 cm-ceiling U-channel locking saddle (+0.50 cm static / +0.52 cm flexed ceiling clearance—zero downward forcing required); and (8) fold the hinged front (-Y) locking flap down over the spreader front edge, lash snugly with masking tape and the 20 cm lashing wire around the closed saddle and wooden arm, then finally peel the Back Tower foot tape strips and slide the Back Tower straight backward (+Y) without bending the completed helix.',
        tip: 'Checking bead termini confirms antiparallel chemistry: Strand 1 terminates with an Orange phosphate bead at the top (5′) and an exposed White sugar bead at the bottom (3′), while Strand 2 shows the exact reverse. Always dismantle the Collar and Carrier BEFORE dropping the White sugar bead and threading Rung_above, and extract all 3 Outer Front Spacer Clips and 22.0 cm Cradle Bridges BEFORE removing the Front Tower or flexing forward.',
      },
      {
        stepNumber: 5,
        title: 'Attach strand-specific 5′/3′ polarity flags and base-pairing legend',
        instruction:
          'Tape neat paper flags directly onto the top and bottom of Strand 1 (5′ at top → 3′ at bottom) and Strand 2 (3′ at top ← 5′ at bottom) so antiparallel orientation is unmistakable, and affix a base-rule legend card on the 22 × 22 cm cardboard baseplate summarizing Chargaff’s rule (A=T with 2 H-bonds, G≡C with 3 H-bonds).',
      },
    ],
    educationalExplanation:
      'Deoxyribonucleic acid (DNA) consists of two antiparallel polynucleotide strands wound into a right-handed double helix. In this 10-base-pair (20-nucleotide) model, each nucleotide comprises one deoxyribose sugar (White bead directly attached to a straw base), one phosphate group (Orange bead linking adjacent sugars via 3′→5′ bridges plus the 5′-terminal phosphate), and one inward-facing nitrogenous base. Complementary hydrogen bonding pairs a double-ring purine (5.5 cm) with a single-ring pyrimidine (4.0 cm)—Adenine exclusively with Thymine (2 H-bonds) and Guanine exclusively with Cytosine (3 H-bonds)—maintaining a uniform 9.5 cm outer width (8.5 cm wire-rail span). Two deliberate classroom simplifications are used: axial rise is expanded ~2.1× relative to diameter (10.0 cm/nm vs 4.75 cm/nm) for hand-threading clearance, and pre-curving 10 rungs across 9 spaces by 360° applies 40° per space (vs idealized 36° per step over 10 intervals in B-DNA) while forming a symmetric twisted ladder without B-DNA’s unequal major/minor grooves.',
    learningObjectives: [
      'Demonstrate complementary base pairing (A=T with 2 H-bonds, G≡C with 3 H-bonds) and purine–pyrimidine uniform 9.5 cm diameter geometry.',
      'Distinguish sugar, phosphate, and nitrogenous-base components across 20 nucleotides and trace antiparallel 5′→3′ and 3′→5′ strand polarity using terminal phosphate vs sugar markers.',
      'Reconcile helical pitch, per-gap arc length (~4.51 cm arc per 3.4 cm vertical rise across 9 gaps = 30.6 cm height / 40.6 cm helical wire), and 40°-per-step rotation over one full 360° right-handed turn.',
    ],
    safetyInstructions: [
      'An adult must perform all craft-wire snipping while wearing protective glasses/safety goggles, pointing wire cutters downward toward the workbench, and immediately collecting and discarding clipped wire offcuts.',
      'Fold flat and cover all cut craft-wire ends and spreader anchor tails with masking tape so no sharp metal tips protrude.',
      'Never hold a round plastic straw in your hand while piercing wire holes; brace each straw flat on a scrap-cardboard backing block and have an adult perform all piercing with the pushpin or awl.',
      'An adult must perform all cutting or sawing of the 8–10 mm wooden dowels, heavy corrugated cardboard, and bamboo toothpicks, always cutting away from hands on a scrap board.',
      'Use only non-hazardous, sealed household ballast pouches (sand, rice, or smooth pebbles) taped flat to the baseplate—never lead weights, chemicals, or glass jars.',
      'Use white PVA glue only on wood and cardboard (or cured dry strictly on the wood coupler center away from straw interiors) in a well-ventilated area, avoid eye/skin contact, and recap permanent markers immediately after drawing H-bond dots.',
      'Wash hands thoroughly with soap and water after handling metal wire, adhesives, and markers; store the finished model upright away from moisture, heat, and young children (contains small beads and trimmed toothpick cores).',
    ],
    imageReferences: [
      {
        visualKey: 'dna-double-helix',
        alt: 'Technical diagram of a 10-base-pair right-handed DNA double helix built bottom-up via Form-Then-Seat on a removable cardboard Spacer-Bridge jig (3-part ±X 13.0 × 10.6 × 0.5 cm Ø 8.80 cm smooth-rim split collar + flush-clear Drop-In Cross-Key 180° Key-Plug + radial Slide-Out Notch-Gate Tabs, Monolithic Clipped-Disc 2-ply Saddle-Bridge Carrier, twin double-ported 39.5 cm braced jig towers with 2-ply rib-mounted C-shaped +X outrigger top tie bridge, upward-flanged shelves with Outer Front Spacer Clips, and 22.0 cm slide-out cradle bridges) with pre-marked 4.51 cm/gap wire rails (8.5 cm separation) on an external 46 cm × 16 cm wooden L-frame stand with non-colliding ±Y and compact +X gussets, 250–300 g base ballast, 44.3 cm-ceiling 1.8 cm-wide open-front fold-down U-saddle, bore-fitted paper-shimmed toothpick couplers, 40 sugar/phosphate beads, and strand-linked 5′/3′ polarity flags',
        caption: 'External wire-lashed L-frame stand with non-colliding front/back (±Y) 8 × 6 cm + compact +X 8 × 2.2 cm gussets and 250–300 g base ballast locks separated 8.5 cm × 0.5 cm spreader bars into a 44.3 cm-ceiling 1.8 cm open-front fold-down U-saddle after bottom-up 40°/step Form-Then-Seat assembly on the removable cardboard Spacer-Bridge jig (analytical schematic; not to scale; not physically prototype-tested).',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'pythagoras-area-proof-board',
    slug: 'pythagoras-area-proof-board',
    title: 'Visual Pythagoras Theorem Area-Tile Board',
    shortDescription:
      'Hands-on 3-4-5 right-triangle board with removable colored unit square tiles proving that a² + b² equals c² geometrically.',
    detailedDescription:
      'Instead of memorizing a² + b² = c² passively, students build a tangible 4–3–5 right-triangle display board (scaled to 12 cm, 9 cm, and 15 cm sides) bordered by raised square trays on all three sides. Sixteen blue tiles from the 4×4 square on vertical leg a and nine green tiles from the 3×3 square on base leg b lift out and fit cleanly into the twenty-five-slot 5×5 hypotenuse tray.',
    classes: [7, 8, 9],
    classLabel: 'Classes 7–9',
    subject: 'Mathematics',
    projectType: 'Working Model',
    difficulty: 'Beginner',
    estimatedCompletionTime: '2–3 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 110,
      maxInr: 170,
      note: 'Estimated stationery foam-board and EVA craft sheet pricing in INR.',
    },
    materials: [
      {
        name: 'Rigid foam board or heavy mount board (35 × 35 cm)',
        quantity: 1,
        unit: 'sheet',
        estimatedPriceInr: 55,
      },
      {
        name: 'Colored EVA craft foam sheets (blue, green, and white)',
        quantity: 3,
        unit: 'sheets',
        estimatedPriceInr: 45,
        alternativeMaterial: 'Heavy colored chart cardboard sheets',
      },
      {
        name: 'Metric ruler, set square, and blunt scissors',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 20,
      },
      {
        name: 'Liquid PVA craft glue or double-sided mounting tape (for rigid board and border trays; actual compatibility and bond strength on the selected EVA/foam materials are unverified and require physical testing before final assembly)',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 15,
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Construct an exact 12–9–15 cm (4–3–5) right triangle',
        instruction:
          'Using a set square at the 90° corner, draw and cut out a white foam right triangle with vertical leg a = 12.0 cm (4 units), horizontal base leg b = 9.0 cm (3 units), and hypotenuse c = 15.0 cm (5 units), and glue it roughly 13 cm from the left edge and 10 cm from the bottom edge of the 35 × 35 cm board so all three trays fit cleanly.',
      },
      {
        stepNumber: 2,
        title: 'Build the three square border trays',
        instruction:
          'Glue thin raised EVA foam border strips outside each triangle edge to frame a 12 × 12 cm square on vertical side a, a 9 × 9 cm square on horizontal side b, and a 15 × 15 cm square on hypotenuse c.',
      },
      {
        stepNumber: 3,
        title: 'Cut 25 matching 3 × 3 cm unit square tiles',
        instruction:
          'Cut exactly 16 blue unit squares (3.0 × 3.0 cm) for side a and 9 green unit squares (3.0 × 3.0 cm) for side b cleanly using a ruler and scissors.',
        tip: 'Trim all 25 removable tiles (16 blue from the 4×4 leg square and 9 green from the 3×3 leg square, transferred together into the 5×5 hypotenuse tray) to 2.95 cm per side—0.5 mm shy of 3.0 cm. Inside exact inner tray dimensions, total row/column clearance is 1.5 mm on the 3×3 tray (9.0 − 8.85 = 0.15 cm), 2.0 mm on the 4×4 tray (12.0 − 11.80 = 0.20 cm), and 2.5 mm on the 5×5 tray (15.0 − 14.75 = 0.25 cm).',
      },
      {
        stepNumber: 4,
        title: 'Test tile transfer from legs to hypotenuse',
        instruction:
          'Pack the 16 blue tiles into the 4×4 tray on side a and the 9 green tiles into the 3×3 tray on side b, then move all 25 tiles into the 5×5 hypotenuse frame to verify an exact area fill.',
      },
      {
        stepNumber: 5,
        title: 'Label algebraic dimensions and area proof',
        instruction:
          'Label the sides a = 4, b = 3, c = 5 and print the geometric identity 4² + 3² = 16 + 9 = 25 = 5² clearly beneath the triangle.',
      },
    ],
    educationalExplanation:
      'The Pythagorean theorem states that in any Euclidean right-angled triangle, the area of the square constructed on the hypotenuse equals the sum of the areas of the squares constructed on the two perpendicular legs (a² + b² = c²). Using a 4–3–5 Pythagorean triple scaled so 1 unit equals 3 cm, the leg squares hold 4² = 16 and 3² = 9 identical square tiles, which combine directly to tile the 5² = 25 unit area of the hypotenuse square with zero gaps or overlaps.',
    learningObjectives: [
      'Demonstrate the geometric area meaning of a² + b² = c² beyond algebraic memorization.',
      'Verify a 3–4–5 Pythagorean triple via exact right-angle construction and unit-tile rearrangement.',
      'Apply precision measurement and tolerance fitting when fabricating geometric tiles.',
    ],
    safetyInstructions: [
      'Use blunt-tip craft scissors for cutting suitable paper or thin EVA foam sheets; an adult must perform all craft-cutter blade cuts on rigid foam board.',
      'Keep small foam squares away from very young children.',
    ],
    imageReferences: [
      {
        visualKey: 'pythagoras-tiles',
        alt: 'Diagram of a 3-4-5 right triangle with 9-unit and 16-unit squares on the legs combining into a 25-unit square on the hypotenuse',
        caption: 'Nine and sixteen unit tiles from the triangle legs fill the twenty-five-unit hypotenuse square.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'pascals-triangle-galton-board',
    slug: 'pascals-triangle-galton-board',
    title: 'Pascal’s Triangle & Binomial Probability Board',
    shortDescription:
      'Tilted wooden-peg Galton board with a rigid-stiffened, binder-clip-locked bottom-edge reset gate illustrating how random left/right bead paths generate Pascal’s Triangle counts and a binomial histogram.',
    detailedDescription:
      'Bridging senior secondary combinatorics and probability, students construct an enclosed tilted pegboard on a 30 × 42 cm × 5 mm rigid foam-board base with 7 staggered rows of 28 wooden pegs, 7 mm-thick perimeter guiding rails containing bottom stop notches, 8 bottom collector slots, and a removable 7 mm-thick reset gate positioned flush with the bottom edge of the board. A continuous 4 mm-thick rigid single-wall corrugated-cardboard stiffening strip (~24 cm × 1.8 cm × 4 mm) across the lower front margin of the ~0.2 mm OHP cover creates a ~16.2 mm total bottom-edge stack so two binder clips with ≥ 19 mm usable jaw-opening capacity and ≥ 15 mm throat depth clamp cleanly on the outer bottom edge without mid-span bowing. Releasing 50 small 5 mm beads through the open top entry funnel creates an experimental frequency histogram approximating the binomial coefficients C(7, k) from Pascal’s Triangle, then opens at the bottom-edge gate for fast multi-trial resets without unpeeling the front cover.',
    classes: [11, 12],
    classLabel: 'Classes 11–12',
    subject: 'Mathematics',
    projectType: 'Working Model',
    difficulty: 'Advanced',
    estimatedCompletionTime: '3–4 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 210,
      maxInr: 320,
      note: 'Estimated stationery, craft wooden pegs, beads, adhesive tape, and transparency cover pricing in INR; reusable classroom/household tools and shared reset supplies (adult-supervised craft knife or heavy scissors, pencil, 2 wide-jaw binder clips with ≥ 19 mm usable jaw-opening capacity and ≥ 15 mm throat depth, reused corrugated cardboard strips for 7 mm rails/dividers/funnel/reset gate and 4 mm-thick ~24 cm × 1.8 cm lower stiffening strip, and a small bead catch cup) are assumed at ₹0 added cost (buying any missing items separately may raise spend within ₹210–₹320).',
    },
    materials: [
      {
        name: 'Rigid foam board base (30 × 42 cm × 5 mm thickness) with cardboard edge rails',
        quantity: 1,
        unit: 'sheet',
        estimatedPriceInr: 70,
      },
      {
        name: 'Flat-head wooden craft dowel pins (pegs, ~3–4 mm shaft diameter and ≤ 5 mm head diameter)',
        quantity: 28,
        unit: 'pieces',
        estimatedPriceInr: 65,
        alternativeMaterial: 'Blunt 3–4 mm wooden dowel segments or blunt plastic pegs seated firmly upright',
      },
      {
        name: 'Clear A4 OHP transparency cover sheets (~0.1–0.2 mm thickness)',
        quantity: 2,
        unit: 'sheets',
        estimatedPriceInr: 25,
      },
      {
        name: 'Uniform spherical craft beads (5 mm diameter)',
        quantity: 50,
        unit: 'pieces',
        estimatedPriceInr: 55,
        alternativeMaterial: 'Uniform dry green peas or 5 mm plastic pellets (verified with fit-check)',
      },
      {
        name: 'Protractor, metric ruler, strong PVA glue, and clear/masking adhesive tape',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 40,
      },
      {
        name: 'Reusable classroom/household tools and reset accessories: adult-supervised craft knife or heavy scissors, pencil, 2 wide-jaw binder clips required to have ≥ 19 mm usable jaw-opening capacity and ≥ 15 mm throat depth (measure opening separately from advertised clip width), reused 7 mm corrugated cardboard strips (side guiding rails, funnel walls, bin dividers, and 20.6 cm × 1.2 cm × 7 mm bottom reset gate), continuous 4 mm-thick rigid single-wall corrugated-cardboard lower stiffening strip (~24 cm × 1.8 cm × 4 mm), and bead catch cup',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
        alternativeMaterial: 'Shared classroom stationery/cutting tools, rigid packaging cardboard offcuts matching 7 mm and 4 mm layers, and household paper cup at zero added cost',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Lay out a symmetrical 7-row triangular peg grid aligned to the bottom edge',
        instruction:
          'Draw a centered vertical axis on the 30 × 42 cm × 5 mm rigid foam-board base using a metric ruler, protractor, and pencil, placing the reset-gate line flush with the bottom edge of the 30 × 42 cm board (leaving room above the 19.2 cm-wide bin zone for the 7 peg rows and top entry funnel). Mark 7 staggered rows spaced 2.4 cm apart horizontally (1.2 cm half-step offset per row) and 2.4 cm apart vertically (Row 1 has 1 peg, Row 2 has 2 pegs, ..., Row 7 has 7 pegs). With 3–4 mm shaft / ≤ 5 mm head pegs on a 2.4 cm horizontal pitch, adjacent peg edge-to-edge clearance is ~18–21 mm (over 3× the 5 mm bead diameter), preventing 5 mm beads from wedging.',
      },
      {
        stepNumber: 2,
        title: 'Seat 28 pegs to 6.0–6.5 mm height and mount 7 mm dividers',
        instruction:
          'Seat and glue a blunt wooden peg vertically at each of the 28 intersections so its protruding height above the 5 mm foam-board surface is strictly 6.0–6.5 mm—taller than the 5 mm bead so beads deflect left or right without hopping rows, while staying 0.5–1.0 mm below the 7 mm spacer rails so pegs never push up the front cover. Using adult-cut 7 mm-thick corrugated cardboard strips of a provisional 12.0 cm divider height (y = 1.2–13.2 cm from the bottom edge, leaving 1.2 cm half-pitch clearance below Row-7 peg centers at y = 14.4 cm; not physically validated), glue 7 vertical bin dividers aligned directly beneath the 7 Row-7 pegs to form 8 collector bins on a 2.4 cm center-to-center pitch (19.2 cm total bin span, k = 0 through 7) terminating 1.2 cm above the bottom edge so the removable 20.6 cm × 1.2 cm × 7 mm bottom reset gate seats cleanly flush with the bottom edge right under the divider ends. Assuming centered 7 mm-thick interior dividers and outer side-rail inner faces positioned at ±9.60 cm to match the 19.2 cm span and 20.6 cm reset gate, estimated clear inner widths are approximately 1.70 cm for the 6 inner bins (k = 1–6) and approximately 2.05 cm for the 2 outer bins (k = 0, 7); actual clear widths depend on cardboard thickness and placement tolerance.',
      },
      {
        stepNumber: 3,
        title: 'Fit-check clearances, notch side rails, stiffen the lower OHP edge, verify clip capacity, and clamp the flush gate',
        instruction:
          'Because dowel diameters and cardboard thicknesses vary by supplier (assumed ~3–4 mm pegs and 7 mm rails), perform a measurable fit-check before sealing: lay the 7 mm-thick angled side guiding rails and OHP transparency sheets loosely over the seated pegs and test-roll 5 mm beads across the tightest peg gaps to verify the cover sits completely flat without touching peg tops and beads neither wedge nor jump rows. Cut matching L-shaped bottom stop notches at the inner bottom corners of the two 7 mm-thick side guiding rails (each rail requiring at least 2.4 cm horizontal shoulder width, up to 5.4 cm maximum to the 30 cm board edge, leaving ≥ 1.7 cm solid backing behind the notch): each notch measures 1.2 cm high (vertical height along the rail matching the 1.2 cm gate height) × 7 mm deep horizontally into the inner rail edge × 7 mm thick (matching the out-of-plane rail thickness). Glue the 7 mm-thick angled top entry funnel (leaving an open ~1.5 cm top feed mouth centered over Row 1 Peg 1; exact funnel height, top width, and wall angle are not fixed by this specification) and the notched 7 mm-thick side guiding rails flanking the peg triangle and outer bins. Mount both supplied A4 OHP transparency cover sheets (~0.1–0.2 mm, 29.7 × 21.0 cm each) in landscape orientation centered horizontally on the 30 × 42 cm board (3 mm narrower than the board width — 1.5 mm uncovered edge margin per side — while overhanging the 24.0 cm stiffener by 2.85 cm per side): place the lower sheet flush with the bottom edge covering y = 0–21.0 cm (reset gate, bins, dividers, and Rows 7–5) and the upper sheet covering y = 21.0–42.0 cm (Rows 4–1 and the entry funnel zone) with a 0 cm butt joint at y = 21.0 cm (under the provisional 12.0 cm divider height and 1.2 cm Row-7 clearance, y = 21.0 cm falls between Row 5 at 19.2 cm and Row 4 at 21.6 cm; physical seam performance and bead transit across the seam remain unvalidated); tape the cover permanently along the upper funnel and outer side guiding rails (leaving the bottom edge untaped), and glue/tape the continuous 4 mm-thick rigid single-wall corrugated-cardboard front stiffening strip (~24 cm long × 1.8 cm high × 4 mm thick) across the outer front lower margin of the OHP cover so it bridges continuously across the entire 19.2 cm (8 × 2.4 cm) bin span and extends 2.4 cm onto both side-rail shoulders. Slide the removable 20.6 cm × 1.2 cm × 7 mm bottom reset gate upward into both 1.2 cm × 7 mm side-rail stop notches flush with the bottom edge of the foam board. The complete clamped bottom-edge stack equals 5 mm (foam board) + 7 mm (gate end / side-rail shoulder) + ~0.2 mm (OHP film) + 4 mm (rigid front stiffening strip) = ~16.2 mm total thickness. As a mandatory pre-assembly check, measure the actual assembled stack thickness (~16.2 mm) and each binder clip’s usable jaw-opening capacity and throat depth with a metric ruler: advertised clip width (such as 32 mm or 41 mm) is NOT jaw-opening capacity and does not establish fit—reject any clip whose measured usable jaw opening is under 19 mm or whose throat depth is under 15 mm, or that crushes cardboard or slips. Using two verified clips (project requirements: ≥ 19 mm usable jaw-opening capacity and ≥ 15 mm throat depth), clamp them onto the accessible outer bottom ends over the side-rail shoulders outside the 19.2 cm bead-release path so the OHP film stays pressed evenly flat across all 8 bins without mid-span bowing (targeting < 1 mm gate-to-cover gap; note that exact < 1 mm retention across all 8 bins under a 50-bead load depends on cardboard stiffness and clip fit and has not been physically bench-validated).',
        tip: 'Verify the top funnel centers beads cleanly on the apex peg, confirm with a ruler that your clips open ≥ 19 mm without crushing the ~16.2 mm stack, and inspect along the bottom edge that < 1 mm gap exists between the reset gate and OHP cover before pouring beads.',
      },
      {
        stepNumber: 4,
        title: 'Run 50-bead trials and reset cleanly via the bottom-edge gate',
        instruction:
          'Confirm both outer bottom-edge binder clips firmly clamp the 4 mm stiffening strip, OHP cover, and flush reset gate outside the 19.2 cm bin opening, tilt the board smoothly at ~25–30°, and pour all 50 beads through the top entry funnel to record bin counts k = 0 through 7. To reset between trials without unpeeling the taped upper OHP cover, hold the board upright directly over the catch cup, remove both bottom-edge binder clips so the 19.2 cm bottom opening is unobstructed, slide the removable 20.6 cm × 1.2 cm × 7 mm reset gate straight downward out of the side-rail stop notches so all 50 beads drain cleanly into the catch cup, then slide the gate back up into the 1.2 cm × 7 mm side-rail stop notches flush with the bottom edge and re-clamp both clips onto the accessible outer bottom-edge shoulders before the next trial.',
      },
      {
        stepNumber: 5,
        title: 'Compare observed frequencies against binomial theory',
        instruction:
          'Compute theoretical expected counts 50 × C(7, k) / 128 for row 7 (coefficients 1, 7, 21, 35, 35, 21, 7, 1) and plot observed vs expected bars.',
      },
    ],
    educationalExplanation:
      'Each peg bounce acts like an independent Bernoulli trial where a bead deflects left or right with approximately equal probability p = 0.5. After passing n = 7 rows, the number of distinct paths reaching bin k equals the binomial coefficient C(7, k), matching Row 7 of Pascal’s Triangle (1, 7, 21, 35, 35, 21, 7, 1) out of 2⁷ = 128 total paths. Consequently, beads accumulate most densely in the central bins and sparsely at the extremes, visually illustrating the Binomial Distribution B(n, 0.5) and its bell-shaped convergence.',
    learningObjectives: [
      'Connect combinatorial path counts in Pascal’s Triangle to binomial probabilities P(X = k) = C(n, k) (0.5)ⁿ.',
      'Compare experimental sample distributions across repeated trials against theoretical expected frequencies.',
      'Identify symmetry and central clustering in binomial histograms.',
    ],
    safetyInstructions: [
      'Keep all 50 small 5 mm beads enclosed behind the taped transparent cover and binder-clip-locked bottom-edge reset gate during trials, empty them directly into the catch cup during resets, and keep loose beads out of reach of young children.',
      'Use blunt wooden dowel pegs rather than sharp metallic pins or needles.',
      'An adult must perform all cutting of rigid foam board and corrugated cardboard strips when using a craft knife or heavy scissors.',
    ],
    imageReferences: [
      {
        visualKey: 'galton-binomial-board',
        alt: 'Triangular pegboard schematic on a 30 × 42 cm × 5 mm foam-board base showing top bead-entry funnel, 7 staggered peg rows, 7 mm notched side guiding rails (1.2 cm × 7 mm stop notches), 8 collector bins with dividers, continuous 4 mm rigid front stiffening strip, flush bottom reset gate, and outer bottom-edge binder clips',
        caption: 'Illustrative schematic — not to scale and not physically validated. Notched 7 mm guiding rails, 4 mm rigid front stiffening strip, and ≥ 19 mm jaw bottom-edge binder clips illustrate the proposed flush reset gate across all 8 bins.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'conic-sections-3d-cone',
    slug: 'conic-sections-3d-cone',
    title: '3D Dissectible Conic Sections Model',
    shortDescription:
      'Four sliced high-density florist foam cones demonstrating how intersecting plane angle produces Circle, Ellipse, Parabola, and Hyperbola cross-sections.',
    detailedDescription:
      'Built for Class 11–12 Coordinate Geometry, this tabletop 3D display presents four identical pre-formed high-density florist foam right circular cones hand-sliced at distinct plane angles relative to the cone axis and slant generator. Clear colored plastic plane inserts mark each cutting plane so students can separate the sections and inspect the qualitative boundary shape of each conic section.',
    classes: [11, 12],
    classLabel: 'Classes 11–12',
    subject: 'Mathematics',
    projectType: '3D Model',
    difficulty: 'Intermediate',
    estimatedCompletionTime: '2–3 hours (using primary florist foam cones; clay alternative takes multiple days)',
    estimatedBudget: {
      currency: 'INR',
      minInr: 140,
      maxInr: 220,
      note: 'Estimated INR pricing for 4 florist foam cones, transparency sheets, cardboard display base, and paint; V-cradle, optional clay-funnel forms, wooden toothpicks, label cards, adult-supplied cutting tools/mat, scissors, dust brush/scrap paper, eye protection (optional dust mask), and glue/tape use reused household/classroom items at zero added cost.',
    },
    materials: [
      {
        name: 'Pre-formed high-density florist foam cones (12 cm tall, ~8 cm base diameter)',
        quantity: 4,
        unit: 'pieces',
        estimatedPriceInr: 90,
        alternativeMaterial: 'Non-equivalent clay/dough substitute: ~1.2–1.4 kg air-dry clay or firm modeling dough molded solid in reused scrap-cardstock funnels (requires multi-day core drying beyond 48 hours, must be sliced leather-hard before brittle hardening, yields rougher faces, and commercial clay costs above the ₹90 foam budget)',
      },
      {
        name: 'Colored transparent plastic divider sheets (trimmed into 4 plane inserts, one per cone)',
        quantity: 2,
        unit: 'sheets',
        estimatedPriceInr: 30,
      },
      {
        name: 'Heavy corrugated cardboard display base (35 × 18 cm) plus scrap cardboard/cardstock for notched V-cradle alignment jig',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 25,
        alternativeMaterial: 'Sturdy reused carton cardboard (household scraps supply the V-cradle and optional funnel forms at zero added cost)',
      },
      {
        name: 'Acrylic paint set and fine permanent marker',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 30,
      },
      {
        name: 'Wooden toothpicks (8–12 pieces for temporary pinning) and small paper/index cards for angle and equation labels (reusable household/classroom items)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
        alternativeMaterial: 'Small label cards trimmed from scrap cardstock offcuts at zero added cost',
      },
      {
        name: 'Adult-supplied tools & safety gear: fine serrated craft blade, protected cutting mat, scissors, dust brush and scrap paper, safety glasses (optional dust mask), and PVA glue/tape',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
        alternativeMaterial: 'Reused household or classroom tools and safety gear at zero added cost',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Mark plane-angle guides on four florist foam cones',
        instruction:
          'Verify all four pre-formed high-density florist foam cones have flat level bases (~4 cm radius, 12 cm height, semi-vertical angle α = arctan(4/12) ≈ 18.43°, rounded 18.4°). An adult must perform any light base trimming and all cardboard cutting to build the notched V-cradle jig; students may then mark the axis and cutting guidelines (90°, ~45°, 18.4°, 0°) with a marker. (Note: the clay substitute is not equivalent—clay cones require multi-day drying and must be sliced leather-hard before turning brittle.)',
      },
      {
        stepNumber: 2,
        title: 'Slice Circle (β = 90°) and Ellipse (α < β < 90°) foam cones',
        instruction:
          'Resting each florist foam cone securely in the notched cardboard V-cradle on a protected cutting mat, an adult must perform all sawing cuts steadily in long smooth strokes with a fine serrated craft blade (keeping fingers well behind the cutting line while students observe safely): Cone 1 horizontally parallel to the base (β = 90°) to separate a flat circular upper cap from the lower frustum base, and Cone 2 diagonally across both opposite slant walls without hitting the base (α < β < 90°) to separate a tilted elliptical upper cap from the lower base.',
      },
      {
        stepNumber: 3,
        title: 'Slice Parabola (β = α) and single-branch Hyperbola (β < α) foam cones',
        instruction:
          'Keeping the cone seated in the V-cradle on the cutting mat, an adult must perform all sawing cuts for Cone 3 parallel to its opposite slant edge down through the base (β = α) to detach a parabolic slant side-wedge from the main body, and for Cone 4 vertically parallel to the axis through the base (β = 0°) to detach a vertical hyperbolic side-slab showing one branch (single nappe). Once the blade is guarded and put away, an adult must brush foam dust onto scrap paper for bin disposal before painting the flat cut faces. Students must not independently handle cutting tools or foam dust. Hand-cut foam sections illustrate qualitative plane-angle geometry rather than machine-exact curves.',
        tip: 'Paint the exposed flat cut face of each foam cone a bright contrasting color after brushing off dust so the cross-sectional curve stands out cleanly.',
      },
      {
        stepNumber: 4,
        title: 'Insert transparent cutting-plane sheets between matching cut faces',
        instruction:
          'An adult must cut and trim the four plane inserts from the two colored transparency sheets and blunt any sharp cut corners before handing them to students. Sandwich one insert between the separated faces of each cut cone—between the upper cap and lower base frustum for Circle and Ellipse, and between the detached side-wedge or vertical side-slab and main cone body for Parabola and Hyperbola—and under supervision pin pieces temporarily with toothpicks (kept away from eyes and face) so sections lift apart cleanly during viva review.',
      },
      {
        stepNumber: 5,
        title: 'Mount on the base with angle and equation cards',
        instruction:
          'Arrange all four cones in order on the cardboard base beside paper/index label cards stating plane-to-axis angle β relative to α, eccentricity e, and standard equation—noting that both hyperbola branches appear only across a double-nappe cone.',
      },
    ],
    educationalExplanation:
      'Every non-degenerate conic section arises from intersecting a plane at angle β to the axis of a right circular cone of semi-vertical angle α: β = 90° yields a Circle (eccentricity e = 0); α < β < 90° yields a closed Ellipse (0 < e < 1); β = α (plane parallel to a generator line) yields an open Parabola (e = 1); and 0 ≤ β < α yields a Hyperbola (e > 1). Because a single tabletop cone represents one nappe, Cone 4 illustrates one open branch of a two-branch hyperbola.',
    learningObjectives: [
      'Visualize the qualitative geometric origin of Circle, Ellipse, Parabola, and Hyperbola from plane intersections of a cone.',
      'Connect plane-to-axis angle β relative to cone semi-vertical angle α with eccentricity (e = 0, <1, =1, >1).',
      'Distinguish closed bounded conics from open unbounded curves and single-nappe vs. double-nappe hyperbolas.',
    ],
    safetyInstructions: [
      'An adult must perform all blade cutting, sawing, base trimming, cardboard V-cradle cutting, and plastic transparency-sheet trimming (blunting any sharp cut corners) on a protected cutting mat; retract/guard blades immediately when not in use and keep fingers well behind the cutting line. Hot-wire foam cutters are strictly prohibited due to burn and thermal-fume hazards.',
      'Wear eye protection (and a dust mask if sensitive) while sawing or brushing florist foam; brush away fine foam dust onto scrap paper for bin disposal rather than blowing it toward eyes, keep pointed toothpicks away from eyes and faces when pinning removable cone pieces, and wash hands thoroughly after handling foam, dust, or acrylic paint.',
    ],
    imageReferences: [
      {
        visualKey: 'conic-sections',
        alt: 'Four side-by-side florist foam cones sliced at progressive angles illustrating Circle, Ellipse, Parabola, and single-branch Hyperbola cross-sections',
        caption: 'Hand-cut high-density florist foam cones demonstrating Circle, Ellipse, Parabola, and single-nappe Hyperbola cross-sections.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'solar-day-night-seasons-globe',
    slug: 'solar-day-night-seasons-globe',
    title: 'Earth’s Axial Tilt & Seasons Working Model',
    shortDescription:
      '23.5-degree tilted Styrofoam globe orbiting a central 3V LED Sun bulb to show why constant axial tilt drives seasons and equinoxes.',
    detailedDescription:
      'Students build a physical Earth–Sun orbital board showing Earth at June Solstice, September Equinox, December Solstice, and March Equinox around a recommended resistor-integrated diffused 3V warm-white LED Sun module (check actual manufacturer specifications and 2 × 1.5V AA compatibility before purchase and use) mounted on a rigid rolled-cardboard pedestal whose light-emitting centre sits at the measured Equator height of the globe, wired through a protected underside channel (~70–80 cm total hook-up wire, 35–40 cm per lead, with electrical-grade splice insulation). With Earth’s 23.5° Polaris tilt oriented strictly parallel to the 45 cm long board axis and Earth’s globe centered along a 10.0 cm orbital circle, the trimmed-skewer globe and clay-weighted collar cup stay cleanly inside the 45 × 35 cm board and clear of the central LED riser flange and corner battery pack.',
    classes: [6, 7, 8],
    classLabel: 'Classes 6–8',
    subject: 'Social Science',
    projectType: '3D Model',
    difficulty: 'Beginner',
    estimatedCompletionTime: '2–2.5 hours (1.5–2 h active work + 20–30 min paint drying)',
    estimatedBudget: {
      currency: 'INR',
      minInr: 170,
      maxInr: 260,
      note: 'Estimated stationery foam sphere, recommended resistor-integrated diffused 3V warm-white LED module kit (check manufacturer specifications and 2 × 1.5V AA compatibility before purchase and use; with ≥ 35–40 cm hook-up wire per lead, ~70–80 cm total for two leads, switch, and electrical-grade insulating tape or heat-shrink tubing), two 1.5V alkaline (AA-size) batteries, cardboard offcuts, glue, and masking/double-sided mounting tape pricing in INR (an optional bare-LED fallback adds an estimated ₹1–₹5 only if an external resistor is purchased separately); wire strippers, awl/skewer guide tool, paintbrushes, water cup, scissors, pencil, string/compass, and ruler use reused household/classroom tools at zero added cost.',
    },
    materials: [
      {
        name: 'Styrofoam sphere (12 cm diameter for Earth globe)',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 45,
      },
      {
        name: 'Heavy corrugated cardboard orbital base (45 × 35 cm) plus ~20 × 18 cm cardboard offcut (for ~3 × 19.5 cm tilt-cup collar strip, ~7 cm base disc, ≥ 5.5 × 11 cm [~5.5–6.0 × 11 cm] rolled LED riser strip, and ~2.5–3.0 cm LED top collar/platform)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 40,
      },
      {
        name: 'Wooden skewers (pack of 2–3: 1 for globe axis trimmed to ≤ 1–2 cm above North Pole, spare for guide/alignment), modeling clay ballast (for closed tilt cup and optional outer ballast), short plastic straw bearing sleeve, and protractor',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 25,
      },
      {
        name: '2 × AA (3V) battery holder, two ordinary non-rechargeable 1.5V alkaline (AA-size) batteries, recommended resistor-integrated diffused 3V warm-white LED module (check actual manufacturer specifications and 2 × 1.5V AA compatibility before purchase and use; resistor-integrated module, not a bare LED—do not assume compatibility solely from a "3V" label; maximum module envelope ≤ 2.2 cm base width × 2.5 cm height), hook-up wire (at least 35–40 cm per lead; ~70–80 cm total for two leads, or longer if the route requires), switch, and electrical-grade insulating tape (PVC) or appropriately sized heat-shrink tubing',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 95,
        alternativeMaterial:
          'Preferred option remains the recommended resistor-integrated diffused 3V warm-white LED module after checking its actual manufacturer specifications and 2 × 1.5V AA compatibility before purchase and use. Optional bare-LED fallback (adds an estimated ₹1–₹5 for an external resistor only when this fallback is used): a bare LED requires its correctly calculated series resistor and must never be connected directly to the batteries. An adult must check the LED datasheet or verified component specifications for minimum forward voltage (V_forward_min) and permitted continuous current (I_target), define fresh-cell worst-case supply voltage V_supply_max (approximately 3.2–3.3 V for two fresh 1.5V alkaline (AA-size) batteries, subject to the actual battery specification), enter I_target in amperes (A) by converting milliamperes (mA) to amperes (A) before calculating (divide mA by 1000; unit-conversion example only: 15 mA = 0.015 A—never substitute 15 directly when voltage is in volts; this example does not establish compatibility with any purchased module), compute R_required = (V_supply_max - V_forward_min) / I_target, select the next higher standard E12/E24 resistor value (never round down), account for resistor tolerance (for a ±5% resistor, calculate maximum current using 0.95 × nominal resistance via I_max = (V_supply_max - V_forward_min) / (R_nominal × (1 - tolerance))), and calculate worst-case power dissipation P_max = (V_supply_max - V_forward_min) × I_max to require P_max ≤ 0.50 × P_rated (at or below 50% of the resistor’s rated wattage). The chosen resistor must satisfy both the current and power requirements. If the available LED specifications do not establish a safe resistor value (or V_supply_max - V_forward_min lacks headroom), do not use the bare-LED fallback—use a recommended resistor-integrated 3V LED module after checking its manufacturer specifications and compatibility instead. If the bare LED is clear-domed, roll a tiny diffuser cap from 1 sheet of translucent frosted/tracing paper (₹0 household/art-pad sheet) taped clear of bare leads and resistor pins',
      },
      {
        name: 'Poster paints, black permanent marker, PVA craft glue (for cardboard seams and suitable non-electrical housing surfaces away from exposed switch pins, metal contacts, and electrical connections), and masking/double-sided mounting tape (for cardboard seams, insulated/pin-clear switch and battery holder mounting, and mechanically securing already-insulated wire jackets only—never for electrical splice insulation)',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 35,
      },
      {
        name: 'Household/classroom tools: wire strippers (preferred for stripping wire insulation with adult supervision), blunt awl or spare skewer tip (for adult-pierced cardboard wire-guide holes), paintbrushes, water cup, scissors, pencil, string/compass for orbit drawing, and ruler',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
        alternativeMaterial: 'Reused household, workshop, or school art-box tools at zero added cost',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Paint the globe, dry 20–30 min, and mark all 5 latitude circles',
        instruction:
          'Paint the 12 cm Styrofoam sphere blue and green for oceans and continents and leave it propped on a cup for 20–30 minutes to dry completely. Once dry, use the black permanent marker to draw the Equator (0°), Tropic of Cancer (23.5° N), Tropic of Capricorn (23.5° S), Arctic Circle (66.5° N), and Antarctic Circle (66.5° S).',
      },
      {
        stepNumber: 2,
        title: 'Assemble the closed clay-weighted collar cup and trimmed-skewer 23.5° stand',
        instruction:
          'Ask an adult to push a wooden skewer straight through the North and South poles of the dry globe and trim off the sharp excess above the North Pole so no more than ~1–2 cm extends above the sphere. From the ~20 × 18 cm cardboard offcut, cut a ~3 × 19.5 cm collar strip and a ~7 cm circular base disc; roll the strip into a closed ~5.5 cm diameter cylinder (giving ~2 cm seam overlap), tape the seam securely, glue/tape it centered onto the ~7 cm base disc to form a flat-bottomed cup, and pack modeling clay ballast inside. Embed a 3–4 cm plastic straw bearing sleeve at 23.5° from vertical using a protractor, and seat the lower skewer inside with a small masking-tape stop above the sleeve (~10.5 cm from board to globe center along the tilted axis) so the globe rotates smoothly without toppling or sinking (never apply hot glue to Styrofoam; use PVA glue or tape).',
      },
      {
        stepNumber: 3,
        title: 'Build a ≥ 5.5 cm-strip cardboard LED riser (≤ 2.5 cm flange), check LED compatibility, and route wires safely',
        instruction:
          '1. Battery disconnection and preparation: Always disconnect the battery pack before making or changing any wiring, and keep the two 1.5V alkaline (AA-size) batteries out while building.\n' +
          'Stand the assembled globe stand beside a ruler on the flat table and measure the vertical height H_eq (~9.6 cm; 10.5 × cos 23.5° = 9.63 cm) from the board surface up to the globe’s Equator line. From the remaining ~20 × 18 cm cardboard offcut, cut a strip at least 5.5 cm wide (~5.5–6.0 × 11 cm) and roll it into a rigid ~1.5 cm diameter riser tube (circumference ~4.71 cm, giving ~0.8–1.3 cm vertical seam overlap); glue the vertical overlap seam with PVA craft glue and wrap two snug masking-tape bands around the tube so it holds a firm cylinder. At the bottom rim, snip four ~0.5 cm radial fold-out base tabs so the complete flange diameter stays ≤ 2.5 cm (1.5 cm + 2 × 0.5 cm = 2.5 cm).\n' +
          'Before cutting the ~2.5–3.0 cm cardboard top collar/platform, choose the recommended resistor-integrated diffused 3V warm-white LED module and check its actual manufacturer specifications and compatibility with a 2 × 1.5V AA alkaline supply before purchase and use (do not assume any LED module is compatible simply because it is labeled "3V"). Measure the selected module’s actual housing/base and dome dimensions (confirming it fits within a ≤ 2.2 cm base × 2.5 cm height envelope), size/slot the top collar to match, tape it to the riser rim, and trim the tube so the LED’s light-emitting dome centre—not merely the tube top—sits at height H_eq (sight level with a ruler against the globe’s Equator). Attach the ≤ 2.5 cm tabbed cardboard flange directly to the center of the 45 × 35 cm board using PVA craft glue and masking tape (never use clay as structural adhesive or primary riser support).\n' +
          'Optional bare-LED fallback (estimated additional ₹1–₹5 resistor cost only if this fallback is used): a bare LED requires its correctly calculated series resistor and must never be connected directly to the batteries. Have an adult check the LED datasheet or verified component specifications for minimum forward voltage (V_forward_min) and permitted continuous current (I_target), and define fresh-cell worst-case supply voltage V_supply_max (approximately 3.2–3.3 V for two fresh 1.5V alkaline (AA-size) batteries, subject to the actual battery specification). Always enter I_target in amperes (A) by converting milliamperes (mA) to amperes (A) before calculating (divide mA by 1000; unit-conversion example only: 15 mA = 0.015 A—never substitute 15 directly when voltage is in volts; this example does not establish compatibility with any purchased LED or module). Calculate R_required = (V_supply_max - V_forward_min) / I_target, select the next higher standard E12/E24 resistor value (never round down), account for resistor tolerance (for a ±5% resistor, compute maximum current using 0.95 × nominal resistance via I_max = (V_supply_max - V_forward_min) / (R_nominal × (1 - tolerance))), and calculate worst-case resistor power dissipation P_max = (V_supply_max - V_forward_min) × I_max to require P_max ≤ 0.50 × P_rated (at or below 50% of the resistor’s rated wattage). The chosen resistor must satisfy both the current and power requirements; if the available LED specifications do not establish a safe resistor value (or V_supply_max - V_forward_min lacks headroom), do not use the bare-LED fallback—use a recommended resistor-integrated 3V module after checking its manufacturer specifications and compatibility instead (never guess an unverified resistor value or connect a bare LED directly across the battery).\n' +
          'Cut at least 35–40 cm of hook-up wire per lead (~70–80 cm total for two leads, or longer if your route requires) and strip wire ends using wire strippers with adult supervision (do not force ordinary scissors).\n\n' +
          '2. Adult-supervised hole creation: Have an adult pierce two smooth-edged holes—one entry hole beside the central riser and one exit hole near the outer top-right corner beside the orbit rim where the battery holder/switch sits—and protect both hole edges with tape sleeves/grommets.\n\n' +
          '3. Underside wire routing: Route both leads down the entry hole, press them into a protected shallow underside groove or channel (secured flat with masking tape used only to mechanically hold already-insulated wire jackets and form strain-relief loops near both holes so tugging never strains joints and the board rests flat without wobbling or rocking on the wires), and bring them up through the corner exit hole. Top-side wire routing across the board is not permitted, keeping the entire orbit and rotation area completely free of wires.\n\n' +
          '4. Electrical connections and polarity: Wire the complete series circuit in order: Battery positive (+) → Switch → LED positive (+) → LED negative (−) → Battery negative (−). Specifically map both corner-to-center extension leads along the underside route: connect Battery positive (+) → Switch input at the corner, route Lead 1 (≥ 35–40 cm): Switch output → LED positive (+), and route Lead 2 (≥ 35–40 cm): LED negative (−) → Battery negative (−) (if using the bare-LED fallback, place its correctly calculated series resistor in series with the LED—never connect a bare LED directly to the batteries). Follow polarity and terminal markings carefully: for battery holders, follow their marked positive (+) and negative (−) terminals and check the switch’s actual input/output terminals (physical wiring depends on the specific holder and switch terminals); for bare LEDs, the longer lead is normally anode (+) and the shorter lead is normally cathode (−), subject to manufacturer markings; and for pre-wired LED modules, follow the manufacturer’s +/− markings or wire colours specified for that module (never assume wire colours are universal).\n\n' +
          '5. Electrical insulation: Under adult supervision, insulate every splice separately with electrical-grade insulating tape (PVC) or appropriately sized heat-shrink tubing so exposed conductors cannot touch each other or unintended conductive objects (never use ordinary masking tape for electrical splice insulation).\n\n' +
          '6. Battery holder and switch mounting: Securely mount the battery holder and switch in the outer top-right corner (≤ 7 × 4 cm footprint within 4 cm of the top edge and 7 cm of the right edge, ≥ 20.5 cm from center) using double-sided mounting tape, or use PVA craft glue strictly on suitable non-electrical housing surfaces away from exposed switch pins, metal contacts, and electrical connections (if the switch has exposed underside terminals, use an insulating mounting method such as double-sided mounting tape positioned clear of pins or edge/collar mounting that does not contact or cover them). Position everything so both the holder and switch remain accessible, battery replacement remains unobstructed, and no wires obstruct globe movement.\n\n' +
          '7. Final adult inspection and testing: Have an adult inspect all polarity, splices, and electrical insulation (including series wiring, unit conversions and resistor calculations if used, switch terminal clearance, and flat board seating) before inserting two ordinary non-rechargeable 1.5V alkaline (AA-size) batteries and switching on to verify safe operation.',
      },
      {
        stepNumber: 4,
        title: 'Draw a 10.0 cm orbit aligned to the 45 cm long axis with verified clearance',
        instruction:
          'Using a pencil, string/compass, and ruler centered on the LED Sun pedestal, draw Earth’s orbit at a 10.0 cm radius and mark Polaris pointing strictly parallel to the 45 cm long axis of the 45 × 35 cm board. Because the ~10.5 cm tilted axis displaces the globe center laterally by 10.5 × sin 23.5° ≈ 4.19 cm along the 45 cm axis, position the 12 cm globe’s center directly over each 10.0 cm orbital station (shifting the stand base ~4.19 cm opposite the Polaris tilt along the 45 cm axis): at R = 10.0 cm, the December Solstice base disc inner edge sits at +2.31 cm—clearing the complete ≤ 2.5 cm riser flange/tabs (r = 1.25 cm) by ~1.06 cm and the 1.5 cm riser tube by ~1.56 cm—while at June Solstice Earth’s globe keeps a 3.25 cm radial gap to the riser tube (2.75 cm to the flange). Across the entire 360° orbit, the assembly stays within ±16.0 cm across the 35 cm short axis (1.5 cm edge margin) and within +16.0 cm / −17.7 cm along the 45 cm long axis (≥ 4.8 cm edge margin), keeps the trimmed upper skewer within ±13.2 cm, and leaves ≥ 4.55 cm globe clearance (≥ 10.3 cm base clearance, ≥ 8.2 cm skewer clearance) to the ≤ 7 × 4 cm corner battery pack. (If you instead prefer centering the stand base foot itself directly on the orbit ring, use a larger ≥ 50 × 42 cm board with a ~12 cm orbit radius so the inward-tilted June Solstice globe clears the central LED Sun.) Label June 21 (June Solstice), September 23 (Equinox), December 22 (December Solstice), and March 21 (Equinox).',
      },
      {
        stepNumber: 5,
        title: 'Orbit Earth around the Sun while keeping axial tilt fixed parallel to the 45 cm axis',
        instruction:
          'Dim room lights, switch on the Equator-aligned 3V LED Sun, and move the closed clay-weighted stand smoothly around the 10.0 cm orbit to each station while keeping its base North arrow and trimmed tilted North Pole axis pointing strictly parallel to the 45 cm long axis (toward Polaris). Gently spin the skewer inside the straw sleeve at each station to observe day–night rotation, overhead rays at the Tropics, and 24-hour polar daylight or polar night inside the Arctic Circle (66.5° N) and Antarctic Circle (66.5° S).',
        tip: 'Always keep Earth’s 23.5° axis parallel to the 45 cm long board edge around the entire 10.0 cm orbit and center the globe over each station mark so December Solstice’s base disc clears the ≤ 2.5 cm LED flange by > 1 cm.',
      },
    ],
    educationalExplanation:
      'Earth’s seasons are caused by the 23.5° tilt of Earth’s rotational axis relative to its orbital plane around the Sun—not by Earth moving closer to or farther from the Sun—combined with Earth’s axis maintaining a constant parallel orientation as it revolves. Around June 21, the Northern Hemisphere tilts toward the Sun, producing overhead midday rays at the Tropic of Cancer (23.5° N) and continuous daylight inside the Arctic Circle (66.5° N); around December 22, the Southern Hemisphere tilts toward the Sun with overhead rays at the Tropic of Capricorn (23.5° S) and daylight inside the Antarctic Circle (66.5° S); at the March and September equinoxes, both hemispheres receive equal 12-hour illumination.',
    learningObjectives: [
      'Demonstrate why Earth’s constant 23.5° axial tilt orientation—not orbital distance—causes opposite seasons in Northern and Southern Hemispheres.',
      'Distinguish solstices (maximum axial tilt toward or away from the Sun) from equinoxes (equal day and night).',
      'Locate the Equator, Tropics of Cancer and Capricorn, and Arctic and Antarctic Circles relative to changing polar illumination.',
    ],
    safetyInstructions: [
      'Use strictly two ordinary non-rechargeable 1.5V alkaline (AA-size) batteries totaling 3V—never use 3.7V lithium-ion (14500) rechargeable batteries, higher-voltage supplies, or an exposed household AC bulb or mains power.',
      'Never apply hot glue directly onto the Styrofoam globe (hot glue melts foam and releases fumes); use PVA craft glue or masking/double-sided tape instead.',
      'An adult must insert the pointed wooden skewer through the foam poles, pierce the cardboard wiring holes, strip wire ends, and perform the final inspection of all electrical connections, polarity, splice insulation, and any bare-LED resistor calculations before batteries are inserted; avoid staring directly into the lit LED at close range.',
    ],
    imageReferences: [
      {
        visualKey: 'seasons-tilt-globe',
        alt: 'Orbital diagram showing a 23.5-degree tilted Earth globe at June and December solstices around a central Sun',
        caption: 'Parallel 23.5° axial tilt produces opposite solstice seasons as Earth orbits the Sun.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
  {
    id: 'aqi-particulate-pollution-chart',
    slug: 'aqi-particulate-pollution-chart',
    title: 'Air Quality Index & Particulate Matter Audit Chart',
    shortDescription:
      'Civic-environment chart explaining India’s NAQI tiers and PM2.5/PM10 size ratios alongside a passive coarse-dust courtyard survey.',
    detailedDescription:
      'Combining environmental geography and citizen data literacy, students build a presentation chart mapping India’s six National Air Quality Index (NAQI) health tiers alongside a proportional particle-size diagram of PM2.5, PM10, and human hair diameter. Students pair official local AQI readings with a safe 48-hour passive settled-dust comparison between a tree-shaded courtyard and a street-facing balcony using ruled sticky index cards.',
    classes: [9, 10, 11, 12],
    classLabel: 'Classes 9–12',
    subject: 'Social Science',
    projectType: 'Chart',
    difficulty: 'Intermediate',
    estimatedCompletionTime: '2–3 hours',
    estimatedBudget: {
      currency: 'INR',
      minInr: 130,
      maxInr: 210,
      note: 'Estimated stationery, hand-lens, and passive dust-card sampling cost in INR (sampling occurs over 48 hours passively). Clear protective sleeves/tape, pencil or pen, and a clean dust mask use reused household or classroom items at ₹0 added cost.',
    },
    materials: [
      {
        name: 'Heavyweight chart board (56 × 71 cm)',
        quantity: 1,
        unit: 'sheet',
        estimatedPriceInr: 35,
      },
      {
        name: 'Water-based colored markers and ruler',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 75,
      },
      {
        name: 'Ruled white index cards, clear petroleum jelly, tape, and sealed folder',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 30,
      },
      {
        name: 'Simple plastic magnifying hand lens (5×–10×)',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 45,
      },
      {
        name: 'Reused classroom supplies: clear protective sleeves/tape, pencil or fine pen, and clean dust mask',
        quantity: 1,
        unit: 'set',
        estimatedPriceInr: 0,
        alternativeMaterial: 'Reused household or classroom items at zero added cost',
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Draw the six NAQI categories and PM scale diagram',
        instruction:
          'Divide the upper half of the chart board into two clear reference panels: left panel listing the 6 National Air Quality Index color bands (Good 0–50 through Severe 401–500) and right panel drawing proportional diameter circles comparing Human Hair (70 µm), PM10 (10 µm), and PM2.5 (2.5 µm).',
      },
      {
        stepNumber: 2,
        title: 'Prepare three ruled index cards (two traps and one control)',
        instruction:
          'Draw a clean 4 × 4 cm square grid (sixteen 1 cm² cells) on three white index cards. Apply a very thin transparent smear of petroleum jelly inside the grid on Card A ("Tree-Shaded Courtyard") and Card B ("Street-Facing Balcony/Gate"); leave Card C ("Unexposed Control") clean and place it immediately inside the sealed folder.',
      },
      {
        stepNumber: 3,
        title: 'Expose cards safely in sheltered outdoor spots for 48 hours',
        instruction:
          'With adult supervision for elevated ledges or balconies (~1.5 m height), tape Card A and Card B flat on dry, rain-sheltered spots inside school or home grounds (never near traffic lanes, and avoid outdoor placement/retrieval during severe pollution or heavy smog) and leave undisturbed for 48 hours alongside sealed indoor Card C.',
      },
      {
        stepNumber: 4,
        title: 'Count settled coarse dust specks under the hand lens',
        instruction:
          'Examine five random 1 cm² grid squares per card using the 5×–10× magnifying lens to count visible settled coarse dust specks (>20–50 µm) as a relative cleanliness indicator—noting explicitly on your chart that hand-lens sticky cards do not measure microscopic PM2.5 or PM10 concentrations, which require calibrated regulatory air monitors.',
        tip: 'Because petroleum jelly never dries and stays tacky, enclose each sample card and the unexposed control card inside a clear protective sleeve (taped shut to prevent smearing) before mounting beside a 48-hour city NAQI reading on the lower panel.',
      },
      {
        stepNumber: 5,
        title: 'Summarize civic mitigation measures on the chart',
        instruction:
          'Plot a simple bar comparison of courtyard vs gate coarse-dust density alongside local official AQI context and list three evidence-backed actions such as vegetative dust buffers, damp sweeping instead of dry brooming, and covered construction stockpiles.',
      },
    ],
    educationalExplanation:
      'Airborne particulate matter is categorized by aerodynamic diameter: coarse PM10 particles (≤ 10 µm, roughly one-seventh the width of a 70 µm human hair) arise mainly from road dust and construction, whereas fine PM2.5 particles (≤ 2.5 µm, roughly 1/28 of a hair width) originate primarily from combustion and penetrate deep into alveoli. The National Air Quality Index (NAQI) is calculated using pollutant sub-indices from calibrated regulatory monitoring stations (such as CPCB Continuous Ambient Air Quality Monitoring Stations) across six standardized bands: Good (0–50), Satisfactory (51–100), Moderate (101–200), Poor (201–300), Very Poor (301–400), and Severe (401–500). A classroom petroleum-jelly card and 10× lens serves strictly as a qualitative settled coarse-dust proxy—it cannot measure PM2.5/PM10 or produce an actual AQI reading.',
    learningObjectives: [
      'Interpret India’s six NAQI color bands and compare proportional scales of PM2.5 (2.5 µm), PM10 (10 µm), and human hair (~70 µm).',
      'Conduct a controlled passive coarse-dust deposition survey while distinguishing classroom dust proxies from calibrated PM2.5/PM10 instruments.',
      'Connect local particulate sources to practical civic and environmental mitigation policies.',
    ],
    safetyInstructions: [
      'Place and retrieve dust-sampling cards strictly inside safe school courtyards or home balconies—never enter road traffic. An adult must supervise elevated balcony or ledge access, and avoid outdoor exposure during severe pollution or heavy smog episodes.',
      'Handwashing with soap and water is required after handling exposed dust cards and petroleum jelly (wearing a mask is not a substitute for handwashing). Wear a clean dust mask when handling dusty cards or during poor outdoor air quality.',
      'Use low-odor water-based markers when coloring chart panels indoors.',
    ],
    imageReferences: [
      {
        visualKey: 'aqi-particulate-chart',
        alt: 'Environmental chart illustrating the six NAQI color bands and proportional diameter comparison of human hair, PM10, and PM2.5',
        caption: 'NAQI health scale and proportional particle diameter diagram paired with a passive coarse-dust audit.',
      },
    ],
    isFeatured: false,
    publicationStatus: 'published',
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: readonly WorkflowStep[] = [
  {
    step: '01',
    title: 'Choose Class & Subject',
    description:
      'Filter by Classes 6–12, academic subject, and build format to match your syllabus and exhibition deadline.',
  },
  {
    step: '02',
    title: 'Review Materials & Budget',
    description:
      'Check exact component quantities and realistic cost estimates before visiting a stationery or hardware shop.',
  },
  {
    step: '03',
    title: 'Build Step by Step',
    description:
      'Follow clear assembly checkpoints and visual reference diagrams designed for independent student work.',
  },
  {
    step: '04',
    title: 'Master the Concept',
    description:
      'Prepare for teacher grading and science-fair viva questions using concise educational explanations.',
  },
];

export interface BenefitItem {
  title: string;
  description: string;
  audience: string;
}

export const PLATFORM_BENEFITS: readonly BenefitItem[] = [
  {
    title: 'Clear, Age-Appropriate Scope',
    description:
      'Projects are calibrated for middle school (Classes 6–8) through senior secondary (Classes 9–12) so difficulty stays practical.',
    audience: 'For Students',
  },
  {
    title: 'Transparent Budget Planning',
    description:
      'Every sample guide estimates material costs upfront and highlights affordable household or stationery alternatives.',
    audience: 'For Families',
  },
  {
    title: 'Safe, Everyday Components',
    description:
      'Low-voltage batteries, cardboard, clay, and standard labware keep classroom demonstrations reliable and safe.',
    audience: 'Classroom Ready',
  },
  {
    title: 'Concept-First Explanations',
    description:
      'Each build connects hands-on steps directly to scientific laws, mathematical formulas, or civic principles.',
    audience: 'Viva & Grading',
  },
];
