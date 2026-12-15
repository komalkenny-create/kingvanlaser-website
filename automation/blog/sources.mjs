export const sites = {
  kingvanlaser: {
    name: "KINGVAN",
    url: "https://kingvanlaser.com",
    repository: "komalkenny-create/kingvanlaser-website",
    branch: "master",
    templatePath: "blog-marking-enclosure-fume-extraction-thermal-strips.html",
    indexMarker: '<div class="blog-full-grid">',
    audience: "English-speaking thermal break strip manufacturers evaluating laser marking and traceability",
    testTopic: "Assessing the effect of a resin or colorant change on laser marking",
    sources: {
      trumpf: {
        title: "TRUMPF — Laser marking of plastics",
        url: "https://www.trumpf.com/en_GB/solutions/applications/laser-marking/laser-marking-plastic/",
        facts: [
          "Variation in plastic properties and additives can require a different marking solution.",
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
          "Application specifications can define verification conditions such as lighting and aperture. Direct part marking quality has dedicated verification considerations.",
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
    testTopic: "Reading the operating point of a drilling-fluid centrifugal pump after system resistance changes",
    sources: {
      doe: {
        title: "U.S. Department of Energy — Improving Pumping System Performance",
        url: "https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf",
        facts: [
          "A centrifugal pump produces different flow rates at different differential pressures. The head-versus-flow curve describes this behavior for the pump configuration.",
          "Manufacturer performance charts can show head, efficiency, shaft power and required net positive suction head across a range of flows.",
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
