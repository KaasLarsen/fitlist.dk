import type { Guide } from "./guides";

/**
 * Købsguides til isbad-intents og bedst-i-test for massagepistol og recovery boots.
 * Produkt-id'er er de samme som i recovery-guides.ts.
 */
export const recoveryBuyingGuides: Guide[] = [
  {
    slug: "bedste-billige-isbad-2026",
    title: "Bedste billige isbad 2026",
    excerpt:
      "Kar uden køleenhed: isolering, liter og isposer — tre konkrete isbade til have og altan med live priser.",
    metaDescription:
      "Bedste billige isbad 2026 uden køleenhed. Sammenlign entry-kar, VirtuFit 375 L og oval 500 L — med live priser.",
    categorySlug: "isbad",
    intentSlug: "billig",
    recommendationsHeading: "Billige isbade uden køling",
    tldrPicks: [
      { productId: "virtufit-375", label: "Bedst samlet" },
      { productId: "virtufit-500", label: "Mest plads" },
      { productId: "entry-kar", label: "Laveste pris" },
    ],
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    intro:
      "Et billigt isbad er et kar, du køler med isposer eller koldt hanevand. Det er det rigtige køb, når du vil teste vanen, eller når du bader et par gange om ugen og kan leve med is. Det er det forkerte køb, hvis du vil have fast temperatur året rundt uden at fylde poser — så hører du til i Bedste isbad med køling 2026. Her er tre kar uden køleenhed fra danske partnere, og de kriterier der afgør, om det billige kar faktisk bliver brugt.",
    criteria: [
      {
        title: "Ingen køleenhed er pointen",
        description:
          "Du betaler for volumen og isolering, ikke for en kompressor. Temperaturen falder, når isen smelter. Det er acceptabelt, hvis badet er kort, og du måler med termometer.",
      },
      {
        title: "Liter før look",
        description:
          "Et lille kar er billigt og koldt om skuldrene. 375 liter dækker de fleste siddende. 500 liter oval giver benplads. Mål kroppen, ikke kun prisen.",
      },
      {
        title: "Isolering holder isen",
        description:
          "Et tyndt kar kræver mere is for samme tid. Isolerede XXL-kar er stadig “billige” i forhold til en vandkøler, og de er det, de fleste bør starte med.",
      },
      {
        title: "Have, altan eller garage",
        description:
          "Et fyldt kar er tungt. Altan kræver vægt og en plan for tømning. Have er nemmest. Garage skåner karret for sol. Køb ikke et kar, du ikke kan få ind.",
      },
      {
        title: "Hygiejne uden filter",
        description:
          "Uden køleenhed er der sjældent filter. Skift vand efter brug, brug låg hvis du har det, og følg producentens råd om desinfektion. Stående vand i ugevis er ikke et isbad.",
      },
    ],
    products: [
      {
        id: "virtufit-375",
        name: "VirtuFit Isbad XXL — 375 liter",
        badge: "Bedst samlet",
        summary:
          "375 liter er det billige kar, de fleste voksne kan sidde i med skuldrene under. Volumen uden premium-pris, og uden en køleenhed du endnu ikke ved, om du bruger.",
        rating: 4.6,
        pros: [
          "375 L til en voksen krop",
          "Lav pris ift. volumen",
          "Passer i have og på terrasse",
        ],
        cons: [
          "Ingen køleenhed",
          "Kræver is for stabil temperatur",
          "Fylder mere end et test-kar",
        ],
        specs: [
          { label: "Type", value: "Isbad XXL" },
          { label: "Volumen", value: "375 liter" },
          { label: "Køling", value: "Is / koldt vand" },
          { label: "Partner", value: "SportGym" },
        ],
        feedProductId: "SportGym:52737086194001",
      },
      {
        id: "virtufit-500",
        name: "VirtuFit Oval Isbad — 500 liter",
        badge: "Mest plads",
        summary:
          "Oval 500 liter, når lange ben og en ordentlig siddestilling betyder mere end den laveste pris. Stadig is-baseret, stadig uden vandkøler.",
        rating: 4.8,
        pros: [
          "500 L og oval form",
          "Mere benplads end et rundt kar",
          "Til flere pas om ugen",
        ],
        cons: [
          "Større footprint",
          "Tungere, når det er fyldt",
          "Stadig isposer, ikke køleenhed",
        ],
        specs: [
          { label: "Type", value: "Oval isbad" },
          { label: "Volumen", value: "500 liter" },
          { label: "Køling", value: "Is / koldt vand" },
          { label: "Partner", value: "SportGym" },
        ],
        feedProductId: "SportGym:53644453773649",
      },
      {
        id: "entry-kar",
        name: "Isbadekar til hjemmet",
        badge: "Laveste pris",
        summary:
          "Det lille kar til at teste, om du overhovedet går i koldt vand to uger i træk. Lav risiko. Opgradér til 375 eller 500 liter, når vanen sidder.",
        rating: 4.3,
        pros: [
          "Laveste indgang",
          "Nemt at flytte",
          "God test af vanen",
        ],
        cons: [
          "Mindre isolering",
          "Mere is for samme kulde",
          "Trangt for høje brugere",
        ],
        specs: [
          { label: "Type", value: "Isbadekar (entry)" },
          { label: "Køling", value: "Is / koldt vand" },
          { label: "Segment", value: "Test-vane" },
          { label: "Partner", value: "Billig-fitness.dk" },
        ],
        feedProductId: "Billig-fitness.dk:54955429101954",
      },
    ],
    howToChoose:
      "Test af vanen i to–fire uger: det lille isbadekar. Regelmæssig brug og en voksen krop: VirtuFit 375 L. Lange ben og flere pas: oval 500 L. Vil du slippe for isposer året rundt, så er karret det forkerte køb — se Bedste isbad med køling 2026. Overblik og sikkerhed: Den store guide til isbad derhjemme. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Hvornår et kar uden køling er nok",
        paragraphs: [
          "Nok, når du bader 1–3 gange om ugen, kan skaffe is, og accepterer at temperaturen driver. Det er også nok som første køb, fordi en vandkøler er en helt anden regning.",
          "Ikke nok, når kulde skal være klar hver morgen uden forberedelse. Så ender isposen med at være grunden til, at badet springes over.",
        ],
      },
      {
        heading: "Is, hanevand og termometer",
        paragraphs: [
          "Koldt hanevand om vinteren kan være nok til et kort bad. Om sommeren skal der is til. Et vandtermometer koster mindre end en pose is og fortæller dig, om du sidder i 12 °C eller i lunkent vand.",
          "Start omkring 10–15 °C og 1–2 minutter. Den store guide til isbad derhjemme gennemgår temperatur og tid. Isbad efter styrketræning eller løb gennemgår, hvornår efter træning.",
        ],
      },
      {
        heading: "Vægt, tømning og naboer",
        paragraphs: [
          "375–500 liter vand vejer det samme i kilo. Tjek altan og dør, før karret kommer. Planlæg, hvor vandet løber hen, når du tømmer — ikke ud over underboens altan.",
          "Et låg holder blade og nysgerrige børn ude. Børn og isbad hører ikke sammen uden en voksen plan.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvad er et billigt isbad?",
        answer:
          "Et kar uden køleenhed, som du køler med is eller koldt vand. I vores udvalg er det entry-karret, VirtuFit 375 L og den ovale 500 L.",
      },
      {
        question: "Hvor meget is skal jeg bruge?",
        answer:
          "Det afhænger af hanevand, isolering og udetemperatur. Mål med termometer. Om sommeren skal der typisk flere poser til end om vinteren.",
      },
      {
        question: "375 eller 500 liter?",
        answer:
          "375 L til de fleste. 500 L oval, hvis benene skal strækkes, og du bader ofte. Det lille entry-kar er til at teste vanen.",
      },
      {
        question: "Kan karret stå på altanen?",
        answer:
          "Kun hvis vægt og tømning er afklaret. Et fyldt kar er tungt. Have eller garage er ofte nemmere.",
      },
      {
        question: "Hvornår skal jeg købe køling i stedet?",
        answer:
          "Når du vil bade flere gange om ugen året rundt uden is. Se Bedste isbad med køling 2026.",
      },
    ],
    relatedSlugs: [
      "den-store-guide-til-isbad-derhjemme-2026",
      "bedste-isbad-med-koeling-2026",
      "isbad-efter-styrketraening-eller-loeb-2026",
      "restitution-efter-hjemmetraening-2026",
    ],
  },
  {
    slug: "bedste-isbad-med-koeling-2026",
    title: "Bedste isbad med køling 2026",
    excerpt:
      "Hvornår en vandkøler er pengene værd: fast temperatur, strøm, støj og det komplette Hanki-sæt med live pris.",
    metaDescription:
      "Bedste isbad med køling 2026. Guide til vandkøler og cold plunge derhjemme — hvornår det kan betale sig, plus Hanki komplet sæt med live pris.",
    categorySlug: "isbad",
    intentSlug: "koeling",
    recommendationsHeading: "Isbad med køleenhed",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    intro:
      "En vandkøler holder temperaturen, så du ikke jagter isposer. Det er det rigtige kar, når kulde er en fast rutine — flere gange om ugen, også i juli. Det er det dyre kar, og det er overkill, hvis du stadig er i gang med at finde ud af, om du kan lide koldt vand. Partnerne har ét komplet sæt, vi vil anbefale til det job: Hanki med køleenhed. Kar uden køling ligger i Bedste billige isbad 2026.",
    criteria: [
      {
        title: "Fast temperatur er hele købet",
        description:
          "Køleenheden er ikke pynt. Den holder vandet, hvor du har sat det, uden at du fylder poser før hvert bad. Køb den kun, hvis den forskel ændrer, om du bader.",
      },
      {
        title: "Strøm, støj og placering",
        description:
          "En køler skal have stik, luft omkring sig og et sted, hvor summen ikke generer soveværelset. Garage og udhus er ofte bedre end en lukket altan.",
      },
      {
        title: "Filter og kemi",
        description:
          "Et kar, der står med vand i ugevis, kræver filter og den kemi producenten angiver. Det er en del af prisen, ikke et tilvalg du kan springe over.",
      },
      {
        title: "Vane før premium",
        description:
          "Har du ikke badet i et almindeligt kar i et par uger, så løser en køler ikke motivationen. Start billigt, og opgradér når isposerne er det, der stopper dig.",
      },
      {
        title: "Plads til kar plus maskine",
        description:
          "Komplet sæt fylder mere end et tomt kar. Mål gulv, dør og den væg, køleren skal stå ved. Et fyldt kar flytter du ikke bagefter.",
      },
    ],
    products: [
      {
        id: "hanki-komplet",
        name: "Hanki kuldebad / isbad (komplet sæt)",
        badge: "Bedst med køling",
        summary:
          "Det komplette Hanki-sæt er cold plunge med køleenhed: fast temperatur uden daglig is. Det er valget, når kulde allerede er en vane, og isposer er blevet besværet.",
        rating: 4.9,
        pros: [
          "Dedikeret køleenhed",
          "Stabil temperatur året rundt",
          "Komplet sæt frem for løse dele",
        ],
        cons: [
          "Markant dyrere end et kar",
          "Kræver strøm, filter og pasning",
          "Overkill, hvis du bader sjældent",
        ],
        specs: [
          { label: "Type", value: "Cold plunge (komplet)" },
          { label: "Brand", value: "Hanki" },
          { label: "Køling", value: "Dedikeret køleenhed" },
          { label: "Partner", value: "Den Intelligente Krop" },
        ],
        feedProductId: "Den Intelligente Krop:405-009052",
      },
    ],
    howToChoose:
      "Vælg Hanki komplet, hvis du vil bade flere gange om ugen året rundt og har plads, strøm og budget til filter og pasning. Vælg et kar uden køling, hvis vanen ikke er bevist endnu — Bedste billige isbad 2026. Sikkerhed og temperatur: Den store guide til isbad derhjemme. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Kar eller vandkøler",
        paragraphs: [
          "Karret vinder på pris og enkelhed. Køleren vinder på, at badet er klar, når du er. De fleste, der dropper isbad, dropper det, fordi forberedelsen er større end lysten.",
          "En ærlig test: har du gået i koldt vand mindst otte gange den seneste måned? Hvis nej, så køb kar. Hvis ja, og isen er det irriterende led, så er køleren jobbet.",
        ],
        comparison: {
          caption: "Uden køling vs. med køling",
          rowHeaderLabel: "Spørgsmål",
          columns: ["Kar + is", "Køleenhed"],
          rows: [
            {
              label: "Pris",
              cells: ["Lav", "Høj"],
            },
            {
              label: "Temperatur",
              cells: ["Driver, når isen smelter", "Holdes, hvor du sætter den"],
            },
            {
              label: "Pasning",
              cells: ["Vandskift og is", "Filter, kemi og strøm"],
            },
            {
              label: "Passer til",
              cells: ["Test og få pas", "Fast rutine året rundt"],
            },
          ],
        },
      },
      {
        heading: "Støj og naboer",
        paragraphs: [
          "Køleren har en kompressor. Den er ikke et isbad, der står stille. Stil den, så den ikke står op ad et soveværelsesvindue — dit eller naboens.",
          "Garage, udhus eller en åben terrasse med afstand til opholdsrum er de placeringer, der holder.",
        ],
      },
      {
        heading: "Hvad køleren ikke løser",
        paragraphs: [
          "Den gør ikke kulde sikkert for dig med hjerte-kar-sygdom, og den erstatter ikke søvn. Læs sikkerheden i Den store guide til isbad derhjemme, og timingen i Isbad efter styrketræning eller løb.",
          "Den gør heller ikke et for lille kar større. Volumen og siddestilling skal stadig passe til kroppen.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvad er forskellen på isbad og cold plunge med køling?",
        answer:
          "Isbadet køler du selv med is eller koldt vand. Cold plunge med køleenhed holder temperaturen uden poser. Hanki komplet sæt er det køb, vi anbefaler til det sidste.",
      },
      {
        question: "Er en vandkøler pengene værd?",
        answer:
          "Ja, hvis du bader flere gange om ugen året rundt, og isposerne er det, der får dig til at springe over. Nej, hvis vanen ikke er der endnu.",
      },
      {
        question: "Skal køleren have strøm hele tiden?",
        answer:
          "Ja, hvis vandet skal holdes koldt mellem badene. Slukker du den, driver temperaturen, og så har du købt et dyrt kar.",
      },
      {
        question: "Hvor skal den stå?",
        answer:
          "Et sted med stik, afløb eller en tømmeplan, og hvor kompressoren ikke larmer ind i et soveværelse. Garage og udhus er ofte bedst.",
      },
      {
        question: "Kan jeg starte med et billigt kar?",
        answer:
          "Ja. Det er det klogeste, hvis du ikke har badet koldt før. Se Bedste billige isbad 2026.",
      },
    ],
    relatedSlugs: [
      "den-store-guide-til-isbad-derhjemme-2026",
      "bedste-billige-isbad-2026",
      "isbad-efter-styrketraening-eller-loeb-2026",
      "restitution-efter-hjemmetraening-2026",
    ],
  },
  {
    slug: "bedste-massagepistol-2026",
    title: "Bedste massagepistol 2026",
    excerpt:
      "Bedst i test til hjemmet: Hypervolt Go 2, Ascendic og en mini-pistol — amplitude, støj og pris med live priser.",
    metaDescription:
      "Bedste massagepistol 2026. Test af Hyperice Hypervolt Go 2, Ascendic og Comeback mini: støj, kraft og pris — med live priser.",
    categorySlug: "restitution",
    intentSlug: "massagepistol",
    recommendationsHeading: "Bedste massagepistoler",
    tldrPicks: [
      { productId: "hypervolt-go-2", label: "Bedst i test" },
      { productId: "ascendic-pistol", label: "Bedste pris" },
      { productId: "comeback-mini", label: "Billigste test" },
    ],
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    intro:
      "En massagepistol er til lokale knuder: læg, balde, bryst og nakke, uden at du skal ligge på gulvet. Den er ikke en foam roller, og den er ikke behandling. Denne test dækker tre pistoler, partnerne faktisk sælger — fra Hyperice til en mini, du kan prøve uden at binde budgettet. Er du i tvivl, om du overhovedet skal have pistol frem for rulle, så læs Massagepistol vs. foam roller først.",
    criteria: [
      {
        title: "Kraft du kan styre",
        description:
          "Flere hastigheder betyder, at du kan starte blødt. En pistol, der kun har “hårdt”, bliver liggende i skuffen, eller den gør ondt.",
      },
      {
        title: "Støj i lejligheden",
        description:
          "Alle pistoler larmer mere end en foam roller. Aftenpas over underboen er et dårligt match. Dagtimer eller hus er det, pistolen er bygget til.",
      },
      {
        title: "Vægt og greb",
        description:
          "Du holder den selv. En tung pistol trætter håndleddet, før læggen er færdig. Kompakte modeller vinder, hvis du rejser eller bruger den i sofaen.",
      },
      {
        title: "Hoveder til jobbet",
        description:
          "Et rundt hoved til store flader, et mindre til punkt. Seks hoveder i æsken hjælper ikke, hvis du kun bruger ét. Se efter dem, du faktisk skifter til.",
      },
      {
        title: "Batteri til et pas",
        description:
          "Et pas er 10–15 minutter, ikke en time. Batteriet skal holde til det, du gør efter træning — ikke til en hel aften foran fjernsynet på højeste trin.",
      },
    ],
    products: [
      {
        id: "hypervolt-go-2",
        name: "Hyperice Hypervolt Go 2",
        badge: "Bedst i test",
        summary:
          "Den pistol, vi ville købe, hvis der kun skulle være én: kompakt Hyperice, nok kraft til læg og balde, og en kvalitet der holder til at ligge fremme.",
        rating: 4.7,
        pros: [
          "Kompakt og nem at styre",
          "Hyperice-byggekvalitet",
          "God til lokale knuder",
        ],
        cons: [
          "Dyrere end budget-pistoler",
          "Larmer mere end en foam roller",
        ],
        specs: [
          { label: "Type", value: "Massagepistol" },
          { label: "Brand", value: "Hyperice" },
          { label: "Segment", value: "Kompakt midrange" },
          { label: "Partner", value: "Fitnessengros.dk" },
        ],
        feedProductId: "Fitnessengros.dk:55205-001-01",
      },
      {
        id: "ascendic-pistol",
        name: "Ascendic Professionel Massagepistol",
        badge: "Bedste pris",
        summary:
          "Allround-pistolen, når Hyperice er for dyr, og mini-modellen er for svag. Den dækker daglig ømhed efter styrke og løb.",
        rating: 4.5,
        pros: [
          "Skarp pris ift. funktion",
          "Til daglig hjemmebrug",
          "Et reelt trin over mini",
        ],
        cons: [
          "Ikke Hyperice-følelsen",
          "Stadig støjende",
        ],
        specs: [
          { label: "Type", value: "Massagepistol" },
          { label: "Brand", value: "Ascendic" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:43590990889194",
      },
      {
        id: "comeback-mini",
        name: "Massage Gun (Mini) Deluxe — Comeback",
        badge: "Billigste test",
        summary:
          "Mini-pistolen til at finde ud af, om percussion overhovedet er dig. Taskeformat. Ikke den, du køber, hvis du allerede ved, at du vil bruge den hver uge.",
        rating: 4.2,
        pros: [
          "Lav indgangspris",
          "Kompakt",
          "Fin som supplement til en roller",
        ],
        cons: [
          "Mindre kraft",
          "Ikke til daglig hård brug",
        ],
        specs: [
          { label: "Type", value: "Mini massagepistol" },
          { label: "Segment", value: "Budget" },
          { label: "Partner", value: "Billig-fitness.dk" },
        ],
        feedProductId: "Billig-fitness.dk:42431610355883",
      },
    ],
    howToChoose:
      "Én pistol til fast brug: Hypervolt Go 2. Samme job uden premium: Ascendic. Vil du bare prøve: Comeback mini. Store lår og et stramt budget: start med foam roller i Massagepistol vs. foam roller. Hele restitutionsbilledet: Restitution efter hjemmetræning. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Sådan brugte vi testen",
        paragraphs: [
          "Vi vurderer pistolerne til hjemmet: kan du ramme læg og balde uden at hånden giver op, er støjen til at leve med om dagen, og står prisen mål med, at den bliver brugt. Det er ikke en laboratorietest af amplitude i millimeter.",
          "Hypervolt Go 2 vinder, fordi den er den, flest kan bruge flere gange om ugen uden at irritere sig over byggekvaliteten. Ascendic er det rationelle køb. Mini er et eksperiment.",
        ],
      },
      {
        heading: "Hvor længe og hvor hårdt",
        paragraphs: [
          "30–90 sekunder pr. område er nok. Højeste trin på samme punkt i flere minutter er ikke “mere restitution”. Stop ved skarp smerte.",
          "Pistol på et friskt skadested er en dårlig idé. Den hjælper stivhed. Den udreder ikke en skade.",
        ],
      },
      {
        heading: "Pistol, roller eller ingen af delene",
        paragraphs: [
          "Rolleren er billigere og stille. Pistolen er nemmere i sofaen. Søvn slår begge. Restitution efter hjemmetræning sætter rækkefølgen.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvilken massagepistol er bedst i test?",
        answer:
          "Hyperice Hypervolt Go 2. Den er kompakt nok til daglig brug og stærk nok til læg og balde. Ascendic er bedste pris, hvis premium er for meget.",
      },
      {
        question: "Er en billig massagepistol god nok?",
        answer:
          "Til at prøve vanen: ja, Comeback mini. Til fast brug flere gange om ugen: gå mindst til Ascendic, hellere Hypervolt Go 2.",
      },
      {
        question: "Larmer massagepistoler?",
        answer:
          "Ja, mere end en foam roller. I lejlighed er dagtimer det høflige tidspunkt.",
      },
      {
        question: "Kan den erstatte en massør?",
        answer:
          "Nej. Den kan dæmpe stivhed derhjemme. Ved skade skal du til en fagperson.",
      },
      {
        question: "Skal jeg også have foam roller?",
        answer:
          "Ikke dag ét. Vælg ét. Sammenligningen står i Massagepistol vs. foam roller.",
      },
    ],
    relatedSlugs: [
      "massagepistol-vs-foam-roller-2026",
      "restitution-efter-hjemmetraening-2026",
      "bedste-recovery-boots-2026",
      "den-store-guide-til-isbad-derhjemme-2026",
    ],
  },
  {
    slug: "bedste-recovery-boots-2026",
    title: "Bedste recovery boots 2026",
    excerpt:
      "Bedst i test: REECOVER Pro6 i Standard, Large og Portable — plus Elite2, når volumen er høj. Live priser.",
    metaDescription:
      "Bedste recovery boots 2026. Test af REECOVER Pro6 Standard, Large, Portable og Elite2: kamre, størrelse og batteri — med live priser.",
    categorySlug: "restitution",
    intentSlug: "recoveryboots",
    recommendationsHeading: "Bedste recovery boots",
    tldrPicks: [
      { productId: "pro6-standard", label: "Bedst i test" },
      { productId: "pro6-large", label: "Lange ben" },
      { productId: "pro6-portable", label: "Uden stik" },
    ],
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    intro:
      "Recovery boots er kompressionstøvler med luftkamre. De giver mest mening, når benene er flaskehalsen: mange kilometer, lange cykelture, tæt kampprogram. De giver mindst mening som det første grej i et hjemmegym. Denne test holder sig til REECOVER-linjen, som partneren faktisk fører: Pro6 i tre udgaver og Elite2. Om du overhovedet skal købe støvler, står i Er recovery boots pengene værd?",
    criteria: [
      {
        title: "Seks kamre før mærke",
        description:
          "Flere kamre giver en bølge op ad benet i stedet for ét tryk. Pro6 er det niveau, der dækker hjemmebrug. Elite er til dig, der allerede ved, at Pro6 bliver brugt.",
      },
      {
        title: "Størrelse er pasform",
        description:
          "Standard og Large er ikke god og bedre. De er korte og lange ben. Forkert længde giver dårligt tryk og en støvle, der ligger i skabet.",
      },
      {
        title: "Batteri kun hvis stikket er problemet",
        description:
          "Portable koster mere. Betal for det, hvis sofaen eller klubhuset ikke har et stik ved siden af. Ellers er stationær Pro6 det rationelle køb.",
      },
      {
        title: "Tryk du kan skrue ned",
        description:
          "Start lavt i 15–20 minutter. Højt tryk er ikke et mål. Snurren og smerte betyder stop.",
      },
      {
        title: "Volumen før gadget",
        description:
          "To lette pas om ugen retfærdiggør sjældent støvler. Løbere og cyklister med mange timer gør. Resten får mere ud af søvn og en foam roller.",
      },
    ],
    products: [
      {
        id: "pro6-standard",
        name: "REECOVER Recovery Boots Pro6 (Standard)",
        badge: "Bedst i test",
        summary:
          "Pro6 Standard er defaulten: seks kamre, hjemmepris, og den størrelse de fleste ben passer i. Køb den, før du kigger på Elite.",
        rating: 4.8,
        pros: [
          "6 kamre",
          "Stærk pris i klassen",
          "Til fast rutine derhjemme",
        ],
        cons: [
          "Kræver stik",
          "Forkert, hvis du er Large",
        ],
        specs: [
          { label: "Type", value: "Recovery boots (6 kamre)" },
          { label: "Størrelse", value: "Standard" },
          { label: "Brand", value: "REECOVER" },
          { label: "Partner", value: "Den Intelligente Krop" },
        ],
        feedProductId: "Den Intelligente Krop:405-004311",
      },
      {
        id: "pro6-large",
        name: "REECOVER Recovery Boots Pro6 (Large)",
        badge: "Bedst til lange ben",
        summary:
          "Samme Pro6, længere skaft. Vælg den, når Standard ikke dækker læg og lår. Mål efter producentens guide, før du gætter.",
        rating: 4.6,
        pros: [
          "Samme 6 kamre som Standard",
          "Pasform til længere ben",
          "Samme prisklasse",
        ],
        cons: [
          "For lang, hvis du er Standard",
          "Fylder mere i skabet",
        ],
        specs: [
          { label: "Type", value: "Recovery boots (6 kamre)" },
          { label: "Størrelse", value: "Large" },
          { label: "Brand", value: "REECOVER" },
          { label: "Partner", value: "Den Intelligente Krop" },
        ],
        feedProductId: "Den Intelligente Krop:405-004312",
      },
      {
        id: "pro6-portable",
        name: "REECOVER Recovery Boots Pro6 Portable",
        badge: "Bedst uden stik",
        summary:
          "Pro6 med batteri, når støvlerne ellers bliver stående, fordi stikkontakten er i det forkerte rum. Friheden er produktet — ikke flere kamre.",
        rating: 4.5,
        pros: [
          "Batteri",
          "Samme Pro6-tænkning",
          "Nemmest at få vanen til at sidde",
        ],
        cons: [
          "Dyrere end stationær Pro6",
          "Batteri skal lades",
        ],
        specs: [
          { label: "Type", value: "Recovery boots (portable)" },
          { label: "Segment", value: "Mobil" },
          { label: "Brand", value: "REECOVER" },
          { label: "Partner", value: "Den Intelligente Krop" },
        ],
        feedProductId: "Den Intelligente Krop:405-004301",
      },
      {
        id: "elite2",
        name: "REECOVER Elite2 Recovery Boots (Standard)",
        badge: "Bedste premium",
        summary:
          "Elite2, når Pro6 allerede er en vane, og du vil have det øverste trin i linjen. Ikke det første sæt.",
        rating: 4.7,
        pros: [
          "Premium tryk og finish",
          "Til høj træningsvolumen",
          "Standard-pasform",
        ],
        cons: [
          "Høj pris",
          "Overkill ved lav volumen",
        ],
        specs: [
          { label: "Type", value: "Recovery boots (elite)" },
          { label: "Størrelse", value: "Standard" },
          { label: "Brand", value: "REECOVER" },
          { label: "Partner", value: "Den Intelligente Krop" },
        ],
        feedProductId: "Den Intelligente Krop:405-004941",
      },
    ],
    howToChoose:
      "Første sæt: Pro6 Standard, eller Large hvis benet er langt. Sofa uden stik: Pro6 Portable. Allerede solgt på Pro6 og høj volumen: Elite2. Usikker på om støvler overhovedet er jobbet: Er recovery boots pengene værd? Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Hvad testen kigger efter",
        paragraphs: [
          "Pasform, kamre og om du kan bruge dem der, hvor du faktisk sidder efter træning. En støvle, der kræver et stik i bryggerset, bliver brugt sjældnere end en, der kan ligge i sofaen — men kun hvis batteriet er grunden til, at du ellers springer over.",
          "Pro6 Standard vinder for de fleste, fordi den rammer kamre og pris, før portable og elite bliver relevante.",
        ],
      },
      {
        heading: "Sådan sidder du i dem",
        paragraphs: [
          "15–30 minutter, lavt eller mellem tryk, benene oppe. Følg modellens program. Det er ikke en konkurrence om det højeste tal på displayet.",
          "Hævelse, blodprop-risiko eller sygdom: spørg læge, før kompression bliver en vane. Støvlerne er grej til raske ben med høj belastning.",
        ],
      },
      {
        heading: "Boots, pistol eller isbad",
        paragraphs: [
          "Boots er til tunge ben efter mange kilometer. Pistol er til en knude. Isbad er en anden sansning med sin egen timing — se Den store guide til isbad derhjemme. De løser ikke det samme.",
          "Rækkefølgen for de fleste hjemmetrænere står i Restitution efter hjemmetræning: søvn først, grej bagefter.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvilke recovery boots er bedst i test?",
        answer:
          "REECOVER Pro6 Standard for de fleste. Large, hvis benet er længere. Portable, hvis manglen på stik får dig til at springe over. Elite2, når Pro6 allerede er en fast vane.",
      },
      {
        question: "Standard eller Large?",
        answer:
          "Mål benlængde efter producentens guide. Large er ikke en opgradering. Det er en anden pasform.",
      },
      {
        question: "Hvor længe skal man have dem på?",
        answer:
          "Typisk 15–30 minutter. Start kortere og med lavere tryk.",
      },
      {
        question: "Er portable merprisen værd?",
        answer:
          "Kun hvis stikkontakten er grunden til, at sessionen ikke sker. Ellers spar pengene til stationær Pro6.",
      },
      {
        question: "Hjælper de, hvis jeg træner lidt?",
        answer:
          "Sjældent nok til prisen. Læs Er recovery boots pengene værd?, før du køber.",
      },
    ],
    relatedSlugs: [
      "er-recovery-boots-pengene-vaerd-2026",
      "restitution-efter-hjemmetraening-2026",
      "bedste-massagepistol-2026",
      "den-store-guide-til-isbad-derhjemme-2026",
    ],
  },
];
