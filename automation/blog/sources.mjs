export const sites = {
  kingvanlaser: {
    name: "KINGVAN",
    url: "https://kingvanlaser.com",
    repository: "komalkenny-create/kingvanlaser-website",
    branch: "master",
    templatePath: "blog-marking-enclosure-fume-extraction-thermal-strips.html",
    indexMarker: '<div class="blog-full-grid">',
    audience: "English-speaking thermal break strip manufacturers evaluating laser marking and traceability",
    covers: {
      singleSide: [
        { path: "gallery3.png", alt: "KINGVAN laser marking station with a feed bed and operator display", landscape: true },
        { path: "product1.png", alt: "Single-sided KINGVAN laser marking machine for insulation strips" },
        { path: "gallery2.png", alt: "Three KINGVAN strip marking machines with feed rollers and control screens", landscape: true }
      ],
      doubleSide: [
        { path: "product3.png", alt: "Double-sided KINGVAN laser marking machine with single-traction feeding" },
        { path: "product4.png", alt: "Double-sided KINGVAN strip marking machine with dual traction" }
      ],
      default: { path: "gallery5.png", alt: "Rows of laser marking machines in the KINGVAN workshop", landscape: true }
    },
    topics: [
      {
        keywords: ["laser marking on plastic", "plastic laser marking", "laser marking contrast"],
        question: "Which marking method could make an identification mark easier to read on a dark strip?",
        product: "singleSide", sources: ["trumpf", "keyence", "avient", "datalogic"]
      },
      {
        keywords: ["laser marking machine", "double sided laser marking", "thermal break strip marking"],
        question: "When would a strip buyer need a different code on each face? Separate the choice of sides from the choice of traction.",
        product: "doubleSide", sources: ["singleSide", "doubleTraction", "trumpf", "keyence"]
      },
      {
        keywords: ["laser marking additives", "laser marking plastics", "laser marking samples"],
        question: "What sample evidence should a buyer ask for before specifying a laser-sensitive additive?",
        product: "singleSide", sources: ["avient", "trumpf", "keyence", "datalogic"]
      },
      {
        keywords: ["GS1 DataMatrix verification", "direct part marking", "DataMatrix quality"],
        question: "If a customer specifies GS1 DataMatrix, what should the strip buyer look for in a verification report?",
        product: "doubleSide", sources: ["gs1", "gs1Readiness", "trumpf"]
      },
      {
        keywords: ["UV laser marking", "fiber laser marking", "CO2 laser marking"],
        question: "How should buyers compare wavelength options for a particular plastic using sample marks?",
        product: "singleSide", sources: ["trumpf", "keyence", "avient"]
      }
    ],
    sources: {
      singleSide: {
        title: "KINGVAN — Single-side, single-traction laser marking machine",
        url: "https://kingvanlaser.com/product-1.html",
        facts: ["KINGVAN describes this model as marking one side of thermal insulation strips and other profiles, with single-traction feeding. No specific laser wavelength or sample result is assumed."]
      },
      doubleTraction: {
        title: "KINGVAN — Single-side, double-traction laser marking machine",
        url: "https://kingvanlaser.com/product-2.html",
        facts: ["This model marks one side and uses dual traction for feeding. KINGVAN lists longer thermal insulation strips among its intended uses."]
      },
      doubleSide: {
        title: "KINGVAN — Double-side, single-traction laser marking machine",
        url: "https://kingvanlaser.com/product-3.html",
        facts: ["This model uses single-traction feeding and can mark both sides in one pass with matching codes or different information. This does not establish compatibility with any particular barcode standard."]
      },
      datalogic: {
        title: "Datalogic — Laser Marking Systems Reference Guide, pp. 12–13",
        url: "https://cdn.datalogic.com/upload/res/literature/ReferenceGuides/RG-Laser-Marking-EN.pdf",
        facts: [
          "Foaming can produce a bright mark on a darker thermoplastic. The laser melts a small area and gas bubbles expand the material. Datalogic notes that the resulting mark is often raised and can be vulnerable to scratching.",
          "Laser-sensitive additives can improve edge definition and contrast, including for machine-readable codes. Suitability needs evaluation on the particular compound.",
          "Carbonization of certain pigments or additives is one route to a contrasting dark mark on a light thermoplastic. Do not assume the same result on a dark strip."
        ]
      },
      trumpf: {
        title: "TRUMPF — Laser marking of plastics",
        url: "https://www.trumpf.com/en_GB/solutions/applications/laser-marking/laser-marking-plastic/",
        facts: [
          "Variation in plastic properties and additives can require a different marking solution. Sufficient absorption of the laser light matters. The plastic and wavelength affect the result.",
          "In color change, bleaching can change the pigment while leaving a largely smooth surface. Carbonization darkens a surface and is typically used on light plastics.",
          "Color change, layer ablation and surface foaming are distinct marking mechanisms. Layer ablation obtains contrast from the underlying layer, while foaming can give a light mark on dark material.",
          "The material and laser wavelength matter when evaluating flame-retardant polymers. A result on one formulation is not evidence for every formulation."
        ]
      },
      keyence: {
        title: "KEYENCE — Fiber, CO₂ and UV marking comparison",
        url: "https://www.keyence.com/products/marker/laser-marker/resources/laser-marking-resources/fiber-vs-co2-vs-uv-which-laser-marker-should-i-choose.jsp",
        facts: [
          "Fiber, CO₂ and UV markers operate at different wavelengths and their suitability varies with the substrate.",
          "In the published comparison, some polyethylene samples give contrast with fiber or UV and little contrast with CO₂. An example involving clear POM shows that short wavelength alone does not ensure sufficient absorption."
        ]
      },
      avient: {
        title: "Avient — Laser marking additives",
        url: "https://www.avient.com/products/polymer-additives/colorants-and-additives-wire-cable/cesa-laser-additives",
        facts: [
          "Laser-responsive additives can support marking for identification or branding on suitable plastics. Avient describes concentrates and compounds whose applicability depends on material and application.",
          "This source does not establish that a particular additive is compatible with any specified PA66-GF25 strip or meets any building-product requirement."
        ]
      },
      gs1: {
        title: "GS1 — Verification of DataMatrix",
        url: "https://support.gs1.org/support/solutions/articles/43000734334-how-can-i-verify-my-gs1-datamatrix-to-understand-if-it-is-correctly-printed-or-not-",
        facts: [
          "GS1 describes verification using an ISO/IEC-compliant verifier and reporting the results.",
          "Apply the guidance when the use case specifies GS1 DataMatrix. Do not infer a GS1 requirement for all thermal break strips."
        ]
      },
      gs1Readiness: {
        title: "GS1 — 2D readiness and quality verification",
        url: "https://ref.gs1.org/sme-guidance/solution-provider-2d-readiness/1.0.0/",
        facts: [
          "Application specifications can define verification conditions such as lighting and aperture. Direct part marking quality has dedicated verification considerations. Direct part marking means putting a code on the part itself.",
          "When comparing verification setups, consider the light source, image filter or measurement aperture, the type of barcode and the range of module sizes. These are distinct from how the mark is made.",
          "A verification plan can preserve the measurement conditions alongside the result so repeated assessments are comparable."
        ]
      }
    }
  },
  chinakomal: {
    name: "CHINA KOMAL",
    url: "https://chinakomal.com",
    repository: "komalkenny-create/chinakomal-website",
    branch: "main",
    templatePath: "blog-shed-line-suction-pump-placement-solids-control.html",
    indexMarker: '<div class="blog-grid" id="blogGrid">',
    audience: "English-speaking drilling equipment buyers and solids control teams",
    covers: {
      shaker: [
        { path: "images/products/shale-shaker-new-01.png", alt: "Shale shaker with a vibrating screen deck and two motors" }
      ],
      cleaner: [
        { path: "images/products/mud-cleaner-01.png", alt: "Drilling mud cleaner with hydrocyclones mounted above a shaker deck" }
      ],
      desilter: [
        { path: "images/products/desilter.png", alt: "Desilter with a bank of hydrocyclones above a vibrating screen" }
      ],
      komal: [
        { path: "images/products/solids-control-product-13.png", alt: "Motor and centrifugal pump mounted on a shared base for drilling fluid service" },
        { path: "images/products/solids-control-product-15.png", alt: "Centrifugal pump with its drive motor mounted above the pump casing" }
      ],
      default: { path: "images/products/solids-control-system-site-02.png", alt: "Drilling rig with a row of solids control equipment on site", landscape: true }
    },
    topics: [
      {
        keywords: ["shale shaker", "shale shaker screens", "drilling fluid solids control"],
        question: "What passes through a shaker screen and why can a finer screen reduce the flow it can handle?",
        product: "shaker", sources: ["slbShaker", "slbCleaner", "slbCone"]
      },
      {
        keywords: ["mud cleaner", "drilling mud cleaner", "mud cleaner vs shale shaker"],
        question: "Why does a mud cleaner have a screen below the cones, and where does the liquid go?",
        product: "cleaner", sources: ["slbCleaner", "slbCone", "slbShaker", "slbDesilter"]
      },
      {
        keywords: ["desander and desilter", "drilling hydrocyclone", "desilter"],
        question: "What do the two outlets on a drilling hydrocyclone do, and why does cone size matter?",
        product: "desilter", sources: ["slbDesilter", "slbCone", "slbShaker", "slbCleaner"]
      },
      {
        keywords: ["centrifugal pump curve", "pump head and flow", "pump performance curve"],
        question: "How can a buyer tell whether a quoted pump head and flow apply at the same point?",
        product: "komal", sources: ["doe", "ksbCurves", "ksbSystem", "ksbOperating", "ksbHead", "hydraulicInstitute"]
      },
      {
        keywords: ["pump efficiency", "centrifugal pump power", "pump suction head"],
        question: "Which values should a buyer compare at one flow when reading two pump offers?",
        product: "komal", sources: ["ksbCurves", "doe", "ksbSystem", "ksbEfficiency", "ksbHead", "hydraulicInstitute"]
      }
    ],
    sources: {
      shaker: {
        title: "CHINA KOMAL — Shale shaker",
        url: "https://chinakomal.com/product-shale-shaker.html",
        facts: ["CHINA KOMAL describes a shale shaker as a first stage for removing larger cuttings. The listing describes linear or balanced elliptical motion and an adjustable deck angle."]
      },
      cleaner: {
        title: "CHINA KOMAL — Mud cleaner",
        url: "https://chinakomal.com/product-mud-cleaner.html",
        facts: ["CHINA KOMAL lists a compact unit combining a desander, a desilter and a shale shaker. Its configuration is a product example, not a definition of every mud cleaner."]
      },
      desilter: {
        title: "CHINA KOMAL — Desilter",
        url: "https://chinakomal.com/product-desilter.html",
        facts: ["The product listing places the desilter after the desander and describes using hydrocyclones to separate fine solids from drilling fluid."]
      },
      slbShaker: {
        title: "SLB Energy Glossary — Shale shaker",
        url: "https://glossary.slb.com/en/terms/s/shale_shaker",
        facts: [
          "Mud flows over a vibrating wire-cloth screen. Liquid and small particles pass through while larger solids stay on the screen and are discarded.",
          "Finer openings can remove more solids but reduce the flow a given shaker can process. Multiple shakers can share the load."
        ]
      },
      slbCone: {
        title: "SLB Energy Glossary — Hydrocyclone",
        url: "https://glossary.slb.com/en/terms/h/hydrocyclone",
        facts: ["Mud enters the wide upper part of an inverted cone tangentially. Spinning forces solids toward the wall and out the bottom. Cleaner liquid leaves through the top. Cone size distinguishes desanders and desilters."]
      },
      slbCleaner: {
        title: "SLB Energy Glossary — Mud cleaner",
        url: "https://glossary.slb.com/en/terms/m/mud_cleaner",
        facts: ["A fine vibrating screen beneath the cones processes the desilter underflow. Liquid passing through that screen returns to the mud system. This can conserve weighting material and liquid while also returning many fine solids."]
      },
      slbDesilter: {
        title: "SLB Energy Glossary — Desilter",
        url: "https://glossary.slb.com/en/terms/d/desilter",
        facts: ["A desilter typically uses more, smaller cones than a desander to remove smaller drilled solids. The desilter sits downstream of the desander in the surface mud system."]
      },
      hydraulicInstitute: {
        title: "Hydraulic Institute — Pump principles and suction conditions",
        url: "https://datatool.pumps.org/pump-fundamentals/pump-principles",
        facts: [
          "Net positive suction head (NPSH) describes how much head is present above the fluid's vapor pressure head at suction. If local pressure falls below vapor pressure, bubbles can form. This is called cavitation.",
          "Available NPSH comes from site conditions. The pump's required NPSH helps the user evaluate how much is needed. Appropriate margin matters. Meeting a single published required value cannot guarantee freedom from cavitation."
        ]
      },
      ksbHead: {
        title: "KSB — Pump and system head",
        url: "https://www.ksb.com/en-global/centrifugal-pump-lexicon/article/head-1115612",
        facts: ["Pump head is energy supplied to the fluid per unit weight, expressed as a height. Shut-off head is measured at zero flow. The head a pump provides and the head a system needs are distinct."]
      },
      ksbEfficiency: {
        title: "KSB — Pump efficiency",
        url: "https://www.ksb.com/en-global/centrifugal-pump-lexicon/article/pump-efficiency-1116510",
        facts: ["Pump efficiency compares hydraulic output with pump input power at a given operating point. Pump set efficiency includes the driver. A maximum efficiency is tied to the specified fluid and speed."]
      },
      doe: {
        title: "U.S. Department of Energy — Improving Pumping System Performance",
        url: "https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf",
        facts: [
          "A centrifugal pump produces different flow rates at different differential pressures. The head-versus-flow curve describes this behavior for the pump configuration.",
          "Manufacturer performance charts can show head, efficiency, shaft power and required net positive suction head across a range of flows.",
          "Flow is volume per unit time. Fluid power depends on head, flow and the fluid's specific gravity. Pump efficiency is fluid power divided by shaft power. The best efficiency point is where this ratio peaks.",
          "Equipment selection requires the system flow demand and resistance curve. Fluid properties and conditions at the suction source matter when estimating suction conditions."
        ]
      },
      ksbSystem: {
        title: "KSB — System characteristic curve",
        url: "https://www.ksb.com/en-global/centrifugal-pump-lexicon/article/system-characteristic-curve-1116274",
        facts: [
          "A system characteristic describes required head as a function of flow. Static contributions and flow-dependent losses both influence the curve.",
          "The operating point occurs at the intersection of the pump curve and system curve. Use curves for the actual equipment and path when interpreting the intersection."
        ]
      },
      ksbOperating: {
        title: "KSB — Operating point",
        url: "https://www.ksb.com/en-global/centrifugal-pump-lexicon/article/operating-point-1117036",
        facts: [
          "System-side changes, such as throttling, pipe deposits or changing tank level, can move the operating point.",
          "Pump-side changes, such as varying the rotational speed, can shift the pump curve and move the operating point."
        ]
      },
      ksbCurves: {
        title: "KSB — Centrifugal pump characteristic curves",
        url: "https://www.ksb.com/en-global/centrifugal-pump-lexicon/article/characteristic-curve-1117926",
        facts: [
          "Head, power input, efficiency and required net positive suction head are distinct curves plotted against flow.",
          "Pump curves apply to defined circumstances. Do not infer fluid-specific performance from a curve without checking the test basis."
        ]
      },
      komal: {
        title: "CHINA KOMAL — Centrifugal pumps for solids control",
        url: "https://chinakomal.com/product-centrifugal-pump.html",
        facts: [
          "The manufacturer lists drilling fluid transfer and feeding ancillary solids control equipment as applications.",
          "The product page lists capacity and head ranges. It does not show a full head-versus-flow performance curve for each offered configuration."
        ]
      }
    }
  }
};
