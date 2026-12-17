import type { Guide } from "./guides";

/**
 * Søgeintent-huller: købs- og beslutningsguides for intents
 * der ikke allerede har en dedikeret side (plads, alder, vs, vægt, begynder).
 * Merge’es ind i guides-arrayet fra guides.ts.
 */
export const searchIntentGuides: Guide[] = [
  // —— A. Købsklare søgninger ——
  {
    slug: "loebebaand-til-tunge-personer-2026",
    title: "Bedste løbebånd til tunge personer – hvad skal du vælge?",
    metaTitle:
      "Bedste løbebånd til tunge personer 2026 – Brugervægt, motor & stabilitet",
    excerpt:
      "Løbebånd til højere brugervægt: maks. belastning, motor, dækbredde og stabilitet — plus konkrete modeller med live priser.",
    metaDescription:
      "Bedste løbebånd til tunge personer 2026. Guide til maks. brugervægt, motor og dæk — plus anbefalinger med live priser fra danske partnere.",
    categorySlug: "loebebaand",
    recommendationsHeading: "Anbefalede løbebånd (tjek altid maks. brugervægt)",
    tldrPicks: [
      { productId: "titan-t66-heavy", label: "Bedst til tungere brug" },
      { productId: "titan-t56-heavy", label: "Bedst allround" },
      { productId: "reebok-irun-heavy", label: "Bedst foldbart" },
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    intro:
      "Når du søger “løbebånd til tunge personer”, er det ikke vanity — det er sikkerhed og holdbarhed. Et bånd rated for 110 kg, der bruges tæt på grænsen hver uge, slides hurtigere, føles mere ustabilt og kan give dårligere dæmpning. Denne guide handler om maks. brugervægt, motor under belastning, dækbredde og ramme — ikke om “bedste løbebånd generelt”. Vil du have den brede allround-liste, se Bedste løbebånd 2026. Her får du kriterierne først, derefter modeller fra vores partnere, hvor du altid skal bekræfte den aktuelle vægtgrænse på shoppen før køb.",
    criteria: [
      {
        title: "Maks. brugervægt med margin",
        description:
          "Køb ikke til din vægt på prikken. Vælg en model, hvor din vægt ligger komfortabelt under den oplyste grænse — gerne 15–20 % margin. Grænsen er ofte et tal for sikkerhed og garanti, ikke “det føles godt helt deroppe”. Tjek tallet på produktsiden; feeds og marketingtekster kan være ufuldstændige.",
      },
      {
        title: "Motor under belastning — ikke peak-HK",
        description:
          "Jo tungere bruger, jo hårdere arbejder motoren ved samme tempo. Peak-HK i annoncer er marketing. Til jævnlig gang/jogging med højere vægt prioriter midrange/øvre midrange frem for billigste entry — T66-klassen frem for det billigste “3-i-1”.",
      },
      {
        title: "Dækbredde og længde",
        description:
          "Et smallere dæk føles mere usikkert, når balance og skridtlængde allerede er presset. Længere og bredere løbeflade giver mere plads til naturligt skridt. Compact budget-bånd er oftere et kompromis her.",
      },
      {
        title: "Ramme, dæmpning og gulv",
        description:
          "Tungere brugere belaster dæmpning og stel mere. En solid ramme + god måtte beskytter både dig og etagen. I lejlighed: realistisk tempo, måtte, og overvej om gåbånd er nok, hvis du primært går — se Bedste gåbånd 2026.",
      },
      {
        title: "Starttempo og progression",
        description:
          "Mange begynder med gang og let jogging. Det er fint — men køb stadig efter den vægt, maskinen skal bære, ikke efter “jeg går kun lige nu”. Opgraderingskøb er dyre, når det første bånd er slidt for tidligt.",
      },
    ],
    products: [
      {
        id: "titan-t66-heavy",
        name: "Titan LIFE Treadmill T66",
        badge: "Bedst til tungere / seriøs brug",
        summary:
          "Når vægt + jævnlig brug er kombinationen: T66 er vores stærkere hjemmeløbebånd ift. entry. Mere maskine under fødderne end budgetbånd — bekræft stadig maks. brugervægt på HomeX, før du køber.",
        rating: 4.6,
        pros: [
          "Stærkere klasse end budget til hyppig brug",
          "Bedre match når vægt + intensitet begge tæller",
          "Titan LIFE med fri fragt",
          "Klar opgradering fra “billigste løbebånd”",
        ],
        cons: [
          "Højere pris",
          "Fylder — mål plads",
          "Overkill hvis du kun går sjældent",
        ],
        specs: [
          { label: "Type", value: "Løbebånd (hjemme)" },
          { label: "Segment", value: "Øvre midrange" },
          { label: "Fokus", value: "Holdbarhed under belastning" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3180",
      },
      {
        id: "titan-t56-heavy",
        name: "Titan LIFE Treadmill T56",
        badge: "Bedst allround",
        summary:
          "Allround-valget til gang, jogging og løb, når du vil have solid midrange uden at gå all-in på T66. God balance — men tjek vægtgrænsen på produktsiden, hvis du ligger højt i intervallet.",
        rating: 4.7,
        pros: [
          "Allround til gang + løb",
          "Bedre holdbarhed end billige 3-i-1",
          "Fri fragt hos partner",
          "Den model, de fleste ender godt med",
        ],
        cons: [
          "Ikke T66-klassen til hård daglig belastning",
          "Fylder mere end gåbånd",
          "Bekræft maks. brugervægt før køb",
        ],
        specs: [
          { label: "Type", value: "Løbebånd (hjemme)" },
          { label: "Segment", value: "Midrange" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3179",
      },
      {
        id: "reebok-irun-heavy",
        name: "Reebok i-Run 4.5 Løbebånd",
        badge: "Bedst foldbart",
        summary:
          "Når båndet skal væk under møbel efter brug. Fold er praktisk — men foldbare modeller er oftere et kompromis på ramme. Vælg den, hvis plads er dealbreaker, og bekræft vægtgrænse + at foldmekanikken føles solid.",
        rating: 4.4,
        pros: [
          "Foldes fladt til opbevaring",
          "Transporthjul",
          "Færdigsamlet levering hos partner",
          "Reebok hjemmelinje",
        ],
        cons: [
          "Fold = ofte mindre “tank”-følelse end fast midrange",
          "Ikke førstevalg til tung + hård interval hver dag",
          "Tjek foldet højde under dit møbel",
        ],
        specs: [
          { label: "Type", value: "Foldbart løbebånd" },
          { label: "Segment", value: "Kompakt mid" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:15828",
      },
      {
        id: "ascendic-7021-heavy-note",
        name: "Ascendic 7021 Løbebånd",
        badge: "Budget — kun med vægtmargin",
        summary:
          "Ægte løbebånd til skarp pris. Relevant, hvis budgettet er stramt og din vægt ligger klart under den oplyste grænse. Ligger du tæt på grænsen eller træner ofte: gå hellere T56/T66. Bekræft altid maks. brugervægt hos Ascendic.",
        rating: 4.1,
        pros: [
          "Lav indgangspris til ægte løbebånd",
          "Automatisk hældning",
          "Kompakt footprint",
        ],
        cons: [
          "Ikke vores førstevalg til høj vægt + hyppig brug",
          "Mindre margin end midrange",
          "Tjek vægtgrænse ekstra grundigt",
        ],
        specs: [
          { label: "Type", value: "Løbebånd (budget)" },
          { label: "Segment", value: "Budget / kompakt" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:56336394781016",
      },
    ],
    howToChoose:
      "Høj vægt + jævnlig gang/jogging? Start med Titan LIFE T66, eller T56 hvis midrange er nok og vægtgrænsen matcher med margin. Skal maskinen væk under sofa? Reebok i-Run 4.5 — men vær kritisk med vægtgrænse. Stramt budget og klar margin under max? Ascendic 7021. Kun gang og lejlighed? Overvej Bedste gåbånd 2026 i stedet. Shop via “Se pris” og læs maks. brugervægt på produktsiden.",
    learningSections: [
      {
        heading: "Hvorfor “maks. brugervægt” ikke er en detalje",
        paragraphs: [
          "Producenten sætter en grænse for sikkerhed, garanti og komponenters levetid. Kører du tæt på eller over, risikerer du tidligere slid på motor, dæk og dæmpning — og en mere “blød” eller ustabil følelse under fødderne.",
          "Shops viser tallet forskelligt. Hvis det mangler i feedet, find det på produktsiden eller spørg forhandleren, før du køber. Det er vigtigere end skærmstørrelse.",
        ],
      },
      {
        heading: "Gang vs. løb ved højere vægt",
        paragraphs: [
          "Gang belaster mindre end løb. Mange med højere vægt får fantastisk effekt af brisk walking + stigning. Et solidt løbebånd klarer begge dele; et gåbånd er kun til gang — men ofte mere lejlighedsvenligt.",
          "Byg vanen med gang først. Når konditionen stiger, kan let jogging komme ind — stadig inden for båndets rating.",
        ],
      },
      {
        heading: "Led, sko og underlag",
        paragraphs: [
          "Gode løbesko med dæmpning, fornuftig stigning i stedet for unødvendig fart, og en ordentlig måtte under båndet er halvdelen af “det føles sikkert”. Se Underlag under træningsmaskiner i lejlighed.",
          "Har du knæ-/hoftegener, overvej også motionscykel eller romaskine som supplement — se Løbebånd eller motionscykel til hjemmet?",
        ],
      },
      {
        heading: "Typiske fejl",
        paragraphs: [
          "At købe det billigste bånd uden at læse vægtgrænsen. At tro peak-HK redder en tynd ramme. At springe måtte over i etagebyggeri. At købe walking pad og forvente løb.",
          "Omvendt: at købe center-udstyr til stuen “for en sikkerheds skyld”, hvis du kun går 20 minutter tre gange om ugen. Match build til reel brug — med margin på vægten.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvilket løbebånd er bedst til tunge personer?",
        answer:
          "Prioritér midrange/øvre midrange med klar maks. brugervægt og margin — fx Titan LIFE T66 eller T56 — og bekræft tallet på shoppen. Undgå de billigste entry-bånd, hvis du ligger højt i vægtintervallet.",
      },
      {
        question: "Hvor meget margin skal jeg have under maks. brugervægt?",
        answer:
          "Tommelfingerregel: hold dig et stykke under grænsen (ofte nævnt omkring 15–20 %), især ved jogging. Jo tættere du er på max, jo vigtigere er build og vedligehold.",
      },
      {
        question: "Er gåbånd bedre end løbebånd ved høj vægt?",
        answer:
          "Hvis du primært går: ofte ja — lavere fart, mindre stød, mindre maskine. Skal du kunne løbe, vælg et ægte løbebånd med passende rating. Se Bedste gåbånd 2026.",
      },
      {
        question: "Kan jeg stole på vægttallet i produktteksten?",
        answer:
          "Brug tallet på forhandlerens produktside som kilde. Hvis det mangler, spørg shoppen. Fitlist viser live pris via feed — specs kan være ufuldstændige i feedet.",
      },
      {
        question: "Hvor ser jeg aktuelle priser?",
        answer:
          "Klik “Se pris” på hver model. Pris og lager hentes live fra partner-feeds.",
      },
    ],
    relatedSlugs: [
      "bedste-loebebaand-2026",
      "bedste-loebebaand-under-4000-kr-2026",
      "loebebaand-eller-motionscykel-2026",
      "loebebaand-eller-gaabaand-2026",
      "bedste-gaabaand-2026",
      "underlag-under-traeningsmaskiner-lejlighed-2026",
      "bedste-stoejsvag-loebebaand-lejlighed-2026",
      "saadan-smoerer-du-loebebaandet-2026",
    ],
  },
  {
    slug: "bedste-romaskine-til-begyndere-2026",
    title: "Bedste romaskine til begyndere",
    metaTitle:
      "Bedste romaskine til begyndere 2026 – Magnet, teknik & budget",
    excerpt:
      "Romaskine som ny: magnet vs. luft, teknik uden lændesmerter, plads — og tre–fire modeller der er gode at starte på.",
    metaDescription:
      "Bedste romaskine til begyndere 2026. Guide til magnet, teknik og budget — plus anbefalinger med live priser. Program? Se 4-ugers begynderprogram.",
    categorySlug: "romaskine",
    recommendationsHeading: "Anbefalede romaskiner til at komme i gang",
    tldrPicks: [
      { productId: "titan-r10-beg", label: "Bedst til at starte" },
      { productId: "ascendic-6004-beg", label: "Bedst til lejlighed" },
      { productId: "reebok-zjet-beg", label: "Bedst når vanen sidder" },
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    intro:
      "Som begynder skal en romaskine gøre tre ting: være tilgivende nok til, at du tør træne, støjsvag nok til, at du faktisk træner, og ærlig nok i følelsen til, at teknikken kan læres. Du behøver ikke Concept2 fra dag ét. Denne guide er købsguiden til første romaskine — med fokus på magnet, plads og budget. Når maskinen står klar, følg 4-ugers program til romaskine for progression. Den generelle kategori-oversigt finder du i Bedste romaskine 2026.",
    criteria: [
      {
        title: "Magnet først i de fleste hjem",
        description:
          "Magnet er støjsvag, nem at justere og kræver lidt vedligehold. Luft og vand er fede, når du elsker disciplinen — men de larmer mere og er lettere at fortryde i lejlighed. Som begynder: start magnet, medmindre du allerede ved, at du vil have splash eller vifte.",
      },
      {
        title: "Teknik før watt",
        description:
          "Lændesmerter kommer næsten altid fra teknik (ryk i håndtaget, rund ryg), ikke fra “forkert brand”. Vælg en maskine med stabil skinne og sæde, lær ben → core → arme, og hold de første uger korte. Programmet hjælper mere end en dyr computer.",
      },
      {
        title: "Skinnelængde og din højde",
        description:
          "Er du høj, er for kort skinne den klassiske begynderfælde. Tjek maks. brugerhøjde. Hellere en simpel magnet med nok længde end en “pro”-model, du ikke kan tage fulde slag på.",
      },
      {
        title: "Plads: brugslængde vs. opbevaring",
        description:
          "Romaskiner er lange i brug (ofte 2+ m). Kan den rejses på højkant (fx Masterfit 170), vinder den i små hjem. Mål rummet, før du køber — se også Hvor meget plads skal man bruge til et hjemmegym?",
      },
      {
        title: "Budget: start, opgrader bevidst",
        description:
          "Entry (Titan R10 / Ascendic 6004) er fine til at lære disciplinen. Opgrader til ZJET-klassen, når du ror 3× ugentligt og vanen er beviselig — ikke dagen efter første YouTube-video.",
      },
    ],
    products: [
      {
        id: "titan-r10-beg",
        name: "Titan LIFE Rower R10",
        badge: "Bedst til at starte",
        summary:
          "Prisvenlig magnet-indgang: ideel til at teste, om roning er dig, uden midrange-budget. Fin til begyndere og let/moderat brug — lær teknikken, byg vane, opgrader senere hvis nødvendigt.",
        rating: 4.4,
        pros: [
          "Lav indgangspris",
          "Magnet — støjsvagere end luft",
          "Fri fragt hos partner",
          "Ærlig “prøv disciplinen”-maskine",
        ],
        cons: [
          "Ikke det mest raffinerede til intensiv daglig brug",
          "Høje brugere skal tjekke skinne",
          "Du kan vokse fra den, hvis vanen eksploderer",
        ],
        specs: [
          { label: "Modstand", value: "Magnet" },
          { label: "Segment", value: "Budget / begynder" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2801",
      },
      {
        id: "ascendic-6004-beg",
        name: "Ascendic 6004 Romaskine",
        badge: "Bedst til lejlighed",
        summary:
          "Støjsvag magnet med 15 niveauer — vores go-to, når naboer og aftenpas er dealbreakeren. God begynder-maskine i etagebyggeri. Modelguide: Ascendic 6004 Romaskine.",
        rating: 4.6,
        pros: [
          "Meget stille magnet",
          "Skarp pris til lejlighed",
          "15 niveauer til progression",
          "Helkrop uden airbike-vifte",
        ],
        cons: [
          "Ikke vand-stemning",
          "Fylder i brug — mål skinnen",
          "Tjek max-højde hvis du er høj",
        ],
        specs: [
          { label: "Modstand", value: "Magnet" },
          { label: "Segment", value: "Lejlighed / støjsvag" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:55357722100056",
      },
      {
        id: "masterfit-170-beg",
        name: "Masterfit 170 Rower",
        badge: "Bedst når plads er knap",
        summary:
          "Magnet-romaskine der kan rejses lodret efter pas — begyndervenlig, når gulvplads er problemet. Skarp pris. Dyk ned i Masterfit 170 romaskine-modelguiden.",
        rating: 4.5,
        pros: [
          "Lodret stuvning sparer gulv",
          "Magnet — lejlighedsvenlig",
          "God “jeg tør købe”-pris",
          "Helkrop uden løbestød",
        ],
        cons: [
          "Sæde kan rumle — brug måtte",
          "Tjek skinnelængde hvis høj",
          "Ikke premium-følelse",
        ],
        specs: [
          { label: "Modstand", value: "Magnet" },
          { label: "Feature", value: "Lodret opbevaring" },
          { label: "Partner", value: "Træningspartner" },
        ],
        feedProductId: "Træningspartner:01904a5eaad7714fb5635179812010a9",
      },
      {
        id: "reebok-zjet-beg",
        name: "Reebok ZJET Rower",
        badge: "Når vanen allerede sidder",
        summary:
          "Allround midrange, når du allerede ved, at du vil ro — eller køber “rigtig” maskine første gang med budget til det. Overkill som ren “måske”-test; spot on som første seriøse hjemmeroner.",
        rating: 4.8,
        pros: [
          "Stærkt allround-valg",
          "Kendte Reebok-linjer",
          "Holder til regelmæssig brug",
          "Fri fragt hos partner",
        ],
        cons: [
          "Dyrere end entry",
          "Fylder i brug",
          "Tjek støj ift. bolig",
        ],
        specs: [
          { label: "Modstand", value: "Magnet (typisk)" },
          { label: "Segment", value: "Mid/øvre mid" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2330",
      },
    ],
    howToChoose:
      "Usikker og stramt budget? Titan R10. Lejlighed/aften? Ascendic 6004. Lille gulv? Masterfit 170. Ved du allerede, at roning er din grej? Reebok ZJET. Lær teknik i 4-ugers program til romaskine. Sammenlign med cykel i Romaskine eller motionscykel? Shop via “Se pris”.",
    learningSections: [
      {
        heading: "De første uger: korte pas, ren teknik",
        paragraphs: [
          "10–20 minutter, lav intensitet, fokus på sekvensen. Film dig selv fra siden. Hvis lænden klager, er det næsten altid teknik — sænk intensiteten og ret bevægelsen, før du jagter distance.",
          "Konsistens tre gange om ugen slår ét heroisk pas. Programmet er skrevet til præcis den progression.",
        ],
      },
      {
        heading: "Hvorfor magnet vinder for begyndere",
        paragraphs: [
          "Du kan træne uden at vække huset. Du kan skrue modstand op i små trin. Du slipper for vandvedligehold og vifte-støj, mens du stadig lærer, om du kan lide roning.",
          "Luft og vand kan komme senere. Mange bliver faktisk på magnet for altid — især i lejlighed. Se Bedste støjsvage romaskine 2026.",
        ],
      },
      {
        heading: "Romaskine vs. cykel for nybegyndere",
        paragraphs: [
          "Romaskine: mere helkrop, kræver teknik, fylder i længden. Motionscykel: lavere indlæringskurve, ofte støjsvagere “sæt dig og kør”. Usikker? Læs Romaskine eller motionscykel?",
        ],
      },
      {
        heading: "Typiske fejlkøb",
        paragraphs: [
          "At købe luft-romaskine til etagebyggeri. At ignorere skinnelængde. At købe efter den største skærm. At skippe program/teknik og droppe vanen efter uge to.",
          "Omvendt: at vente seks måneder på “den perfekte Concept2”, mens sofaen vinder. En ærlig magnet-entry + program slår et tomt hjørne.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvilken romaskine er bedst til begyndere?",
        answer:
          "Titan LIFE R10 eller Ascendic 6004 til de fleste. Masterfit 170, hvis plads er knap. ZJET, hvis budgettet er der, og du allerede er motiveret.",
      },
      {
        question: "Skal jeg vælge magnet, vand eller luft som ny?",
        answer:
          "Magnet i de fleste hjem. Vand, hvis du vil have splash og rummet tåler lyd. Luft, når du jagter følelse og accepterer støj — sjældent førstevalg i lejlighed.",
      },
      {
        question: "Er romaskine svær at lære?",
        answer:
          "Bevægelsen er simpel at beskrive, men nem at lave forkert. Brug 4-ugers programmet, hold intensiteten nede første uger, og prioriter teknik over tempo.",
      },
      {
        question: "Hvor meget plads skal jeg bruge?",
        answer:
          "Ofte over to meter i brug. Tjek om maskinen kan rejses lodret. Se også plads-guiden til hjemmegym.",
      },
      {
        question: "Hvor ser jeg priser?",
        answer:
          "Klik “Se pris” — live partnerpriser fra feeds.",
      },
    ],
    relatedSlugs: [
      "4-ugers-program-til-romaskine-2026",
      "bedste-romaskine-2026",
      "bedste-romaskine-under-5000-kr-2026",
      "bedste-stoejsvag-romaskine-2026",
      "romaskine-eller-motionscykel-2026",
      "ascendic-6004-romaskine-2026",
      "masterfit-170-romaskine-2026",
      "hjemmetraening-for-begyndere-foerste-90-dage",
    ],
  },

  // —— B. Informationssøgninger ——
  {
    slug: "romaskine-eller-motionscykel-2026",
    title: "Hvad er bedst: romaskine eller motionscykel?",
    metaTitle:
      "Romaskine eller motionscykel? (2026) – Hvad skal du vælge?",
    excerpt:
      "Romaskine vs. motionscykel: helkrop, knæ, støj, plads og vane — plus konkrete modeller, når du har valgt side.",
    metaDescription:
      "Romaskine eller motionscykel 2026? Sammenlign helkrop, led, støj og plads — og få anbefalinger med live priser fra danske partnere.",
    categorySlug: "romaskine",
    alsoCategorySlugs: ["motionscykel"],
    recommendationsHeading: "Anbefalinger efter valg",
    tldrPicks: [
      { productId: "reebok-zjet-vs", label: "Vælg romaskine" },
      { productId: "titan-b56-vs", label: "Vælg kondicykel" },
      { productId: "ascendic-6004-vs", label: "Romaskine i lejlighed" },
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    intro:
      "“Romaskine eller motionscykel?” er en af de mest ærligt beslutningsklare søgninger i hjemmetræning. Begge er skånsommere end løb. Forskellen er, om du vil have helkrop + teknik (roning) eller lav-barriere cardio på sadel (cykel). Denne guide skærer valget ned uden at være “begge er fine”-vag. Når du har valgt, dyk ned i Bedste romaskine 2026 eller Bedste motionscykel 2026. Sammenligner du i stedet med løbebånd, se Løbebånd eller motionscykel til hjemmet?",
    criteria: [
      {
        title: "Helkrop vs. primært underkrop",
        description:
          "Romaskine: ben, ryg, core, arme i samme bevægelse. Motionscykel: primært ben og kondition, med lav indlæringskurve. Vil du have “én maskine der træner det meste”? Romaskine. Vil du bare have pulsen op uden at tænke teknik? Cykel.",
      },
      {
        title: "Led og komfort",
        description:
          "Begge er lav-stød. Cykel er ofte nemmest ved følsomme knæ, hvis sadlen er rigtigt indstillet. Romaskine er skånsom, men dårlig teknik belaster lænden. Siddecykel (ryglæn) slår begge på tryg indstigning — se Bedste siddecykel 2026.",
      },
      {
        title: "Støj",
        description:
          "Magnet-kondicykel og magnet-romaskine er begge lejlighedsvenlige. Luft-romaskine og airbike er det ikke. Spinning kan give mere gulvvibration end en tung kondicykel. Se Bedste støjsvage træningsmaskiner til lejligheden.",
      },
      {
        title: "Plads",
        description:
          "Romaskine kræver længde i brug. Cykel fylder mere som et “møbel i højden”, men kortere footprint. Fold/højkant-romaskine kan vinde i små rum — ellers vinder cyklen ofte på praktisk hverdag.",
      },
      {
        title: "Vane-barrieren",
        description:
          "Den bedste maskine er den, du sætter dig på. Cyklen vinder ofte her. Romaskinen vinder, når du elsker følelsen og ser fremgang i slag/teknik. Vælg den, du realistisk bruger 3× om ugen.",
      },
    ],
    products: [
      {
        id: "reebok-zjet-vs",
        name: "Reebok ZJET Rower",
        badge: "Hvis du vælger romaskine",
        summary:
          "Allround midrange-roning til hjemmet, når helkrop er beslutningen. Stærkt valg til regelmæssig brug — ikke den billigste “måske”-test.",
        rating: 4.8,
        pros: [
          "Helkropscardio",
          "God til både steady og intervaller",
          "Kendte Reebok-linjer",
          "Fri fragt",
        ],
        cons: [
          "Kræver længde i rummet",
          "Teknik skal læres",
          "Dyrere end cykel-entry",
        ],
        specs: [
          { label: "Type", value: "Romaskine" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2330",
      },
      {
        id: "ascendic-6004-vs",
        name: "Ascendic 6004 Romaskine",
        badge: "Romaskine i lejlighed",
        summary:
          "Når valget falder på roning, men naboerne afgør teknologien: støjsvag magnet. Bedste kompromis for begyndere i etagebyggeri.",
        rating: 4.6,
        pros: [
          "Meget stille",
          "Skarp pris",
          "15 niveauer",
          "Helkrop uden vifte",
        ],
        cons: [
          "Fylder i brug",
          "Ikke vand-følelse",
          "Tjek skinnelængde",
        ],
        specs: [
          { label: "Type", value: "Magnet-romaskine" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:55357722100056",
      },
      {
        id: "titan-b56-vs",
        name: "Titan Life Athlete B56",
        badge: "Hvis du vælger kondicykel",
        summary:
          "Allround kondicykel, når beslutningen er “sæt dig og træn” uden ro-teknik. Solid midrange til jævnlig brug.",
        rating: 4.8,
        pros: [
          "Lav indlæringskurve",
          "Skånsom cardio",
          "Ofte støjsvag magnet",
          "Fri fragt",
        ],
        cons: [
          "Mindre overkrop end romaskine",
          "Pasform skal justeres",
          "Ikke helkrop på samme måde",
        ],
        specs: [
          { label: "Type", value: "Kondicykel" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3237",
      },
      {
        id: "titan-b35-vs",
        name: "Titan Life B35",
        badge: "Billigste cykel-test",
        summary:
          "Når du hælder til cykel, men vil teste vanen billigt først. Fin starter — opgrader til B56, når cyklen er ugentlig rutine.",
        rating: 4.3,
        pros: [
          "Lav pris",
          "Nem vej ind",
          "Fri fragt",
          "God til rolige pas",
        ],
        cons: [
          "Basale features",
          "Ikke spinning",
          "Opgrader ved daglig brug i årevis",
        ],
        specs: [
          { label: "Type", value: "Kondicykel" },
          { label: "Segment", value: "Budget" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2702",
      },
    ],
    howToChoose:
      "Vil have helkrop og vil lære teknik? Romaskine — ZJET eller 6004 i lejlighed. Vil have lav barriere og skånsom cardio? Kondicykel — B56 eller B35. Knæ + tryg indstigning? Overvej siddecykel i stedet. Usikker på løbebånd også? Løbebånd eller motionscykel. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Hurtig afgørelse",
        paragraphs: [
          "Vælg romaskine, hvis du vil træne hele kroppen på én maskine og accepterer at lære bevægelsen. Vælg motionscykel, hvis du vil have den laveste barriere til at træne i aftenstund uden at tænke teknik.",
        ],
        comparison: {
          caption: "Romaskine vs. motionscykel",
          rowHeaderLabel: "Faktor",
          columns: ["Romaskine", "Motionscykel"],
          rows: [
            {
              label: "Muskelgrupper",
              cells: ["Helkrop", "Primært underkrop"],
            },
            {
              label: "Indlæring",
              cells: ["Teknik kræves", "Meget lav"],
            },
            {
              label: "Plads",
              cells: ["Lang i brug", "Kortere footprint"],
            },
            {
              label: "Støj (magnet)",
              cells: ["Lav–mellem", "Meget lav"],
            },
            {
              label: "Ledstød",
              cells: ["Meget lavt", "Meget lavt"],
            },
          ],
        },
      },
      {
        heading: "Hvornår siddecykel slår begge",
        paragraphs: [
          "Hvis indstigning, balance eller lænd er hovedproblemet, er en siddecykel med ryglæn ofte det rigtige svar — ikke “almindelig” kondicykel eller romaskine. Se Bedste træningsudstyr til seniorer og Bedste siddecykel 2026.",
        ],
      },
      {
        heading: "Kalorier og vægttab",
        paragraphs: [
          "Begge kan brænde masser af kalorier. Intensitet og frekvens afgør mere end logoet. Til HIIT-agtig vægttab kan airbike også indgå — se Airbike eller romaskine til vægttab.",
        ],
      },
    ],
    faqs: [
      {
        question: "Er romaskine bedre end motionscykel?",
        answer:
          "Bedre til helkrop og variation. Cykel er ofte bedre til vane og skånsom “sæt dig og kør”. Der findes ikke en universel vinder — kun et bedre match til dig.",
      },
      {
        question: "Hvad er bedst for knæene?",
        answer:
          "Begge er skånsomme ift. løb. Mange med knægener foretrækker cykel (korrekt saddelhøjde) eller siddecykel. Romaskine er også lav-stød, hvis teknikken er i orden.",
      },
      {
        question: "Hvad fylder mindst?",
        answer:
          "Cykel har typisk kortere gulvlængde. Romaskine kan vinde efter træning, hvis den rejses lodret. Mål dit rum.",
      },
      {
        question: "Hvor ser jeg priser?",
        answer:
          "Klik “Se pris” på anbefalingerne for live partnerpriser.",
      },
    ],
    relatedSlugs: [
      "bedste-romaskine-2026",
      "bedste-motionscykel-2026",
      "bedste-romaskine-til-begyndere-2026",
      "loebebaand-eller-motionscykel-2026",
      "romaskine-eller-crosstrainer-2026",
      "airbike-eller-romaskine-vaegttab-2026",
      "bedste-siddecykel-2026",
      "bedste-stoejsvage-traeningsmaskiner-lejlighed-2026",
    ],
  },
  {
    slug: "tabe-sig-paa-gaabaand-2026",
    title: "Kan man tabe sig ved at gå på et gåbånd?",
    metaTitle:
      "Tabe sig på gåbånd? (2026) – Realisme, vane & bedste pads",
    excerpt:
      "Ja — hvis kalorieunderskud og vane hænger sammen. Sådan bruger du walking pad til fedttab, og hvilke gåbånd der matcher.",
    metaDescription:
      "Kan man tabe sig på gåbånd? Guide til realistisk vægttab med walking pad, stigning og vane — plus anbefalede gåbånd med live priser.",
    categorySlug: "loebebaand",
    intentSlug: "gaabaand",
    recommendationsHeading: "Gåbånd der matcher vægttabs-vanen",
    tldrPicks: [
      { productId: "titan-w10-tab", label: "Bedst allround" },
      { productId: "stigning-15-tab", label: "Bedst til intensitet" },
      { productId: "workwalk-tab", label: "Bedst til at starte" },
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    intro:
      "Ja — man kan tabe sig ved at gå på et gåbånd. Nej — båndet brænder ikke fedt af sig selv. Walking pads er stærke til at øge daglig bevægelse (NEAT), zone 2 og skridt under arbejde. Fedttab kræver stadig energiunderskud over tid. Denne guide er ærlig om kalorier, stigning og vane — og peger på gåbånd, der gør det nemt at gå mere. Bredere udstyr til vægttab: Bedste træningsudstyr til vægttab hjemme. Gåbånd generelt: Bedste gåbånd 2026. Brug gerne Kalorieberegner til at regne på forbrug.",
    criteria: [
      {
        title: "Underskud > maskinlogo",
        description:
          "Gåbånd øger forbruget. Kosten afgør resten. Brug båndet til at skabe et realistisk underskud, du kan holde i 8–12 uger — ikke til at “svede en pizza væk” på 20 minutter.",
      },
      {
        title: "Volumen slår sprint på et walking pad",
        description:
          "Gåbånd er ikke bygget til løb. Til vægttab vinder tid × frekvens: daglige 30–60 minutter brisk walking, gerne med stigning, slår sjældne all-out forsøg på for høj fart.",
      },
      {
        title: "Stigning som intensitetsknap",
        description:
          "Når max-hastighed er begrænset, er incline din ven. 5–15 % øger belastningen uden at du skal “løbe” på et gangbånd. Se også incline vs. klassisk i vores løbebånd-guides.",
      },
      {
        title: "Desk walking er bonus, ikke mirakel",
        description:
          "2–3 km/t under work er guld til skridt — men kalorieforbruget er moderat. Kombinér med længere brisk-pas eller stigning, hvis vægttab er hovedmålet.",
      },
      {
        title: "Vane-design",
        description:
          "Det bånd, du trækker frem, vinder. Fold, hjul og en fast plads slår “bedre specs” i skabet. Kontor? Se Gåbånd til kontoret.",
      },
    ],
    products: [
      {
        id: "titan-w10-tab",
        name: "TITAN LIFE Walking W10",
        badge: "Bedst allround til daglig gang",
        summary:
          "Dedikeret walking pad til kontor og hjem — vores allround, når vægttab handler om at gå hver dag, ikke om sprint.",
        rating: 4.8,
        pros: [
          "Lavet til gang",
          "Stærkt til daglig vane",
          "Fri fragt hos partner",
          "Bedre “færdig” følelse end ren no-name",
        ],
        cons: [
          "Ikke til løb",
          "Dyrere end Classic",
          "Tjek frihøjde under bord",
        ],
        specs: [
          { label: "Type", value: "Gåbånd" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3182",
      },
      {
        id: "stigning-15-tab",
        name: "Walkingpad med 15% stigning",
        badge: "Bedst når du mangler intensitet",
        summary:
          "Når du allerede går dagligt og vil hæve forbruget uden højere fart: 15 % stigning er et konkret vægttabs-værktøj på walking pad.",
        rating: 4.5,
        pros: [
          "Stigning øger intensitet",
          "Stadig gang — ikke løb",
          "God progression fra fladt pad",
          "Relevant til fedttab-volumen",
        ],
        cons: [
          "Dyrere end entry",
          "Overkill til ren desk walking",
          "Ikke et løbebånd",
        ],
        specs: [
          { label: "Feature", value: "15 % stigning" },
          { label: "Partner", value: "Billig-fitness.dk" },
        ],
        feedProductId: "Billig-fitness.dk:56828077179266",
      },
      {
        id: "workwalk-tab",
        name: "WorkWalk Classic Gåbånd",
        badge: "Bedst til at starte vanen",
        summary:
          "Billig vej ind i daglige skridt. Perfekt til at bevise, at du faktisk går — opgrader til stigning, når vanen sidder.",
        rating: 4.3,
        pros: [
          "Lav indgangspris",
          "Kompakt",
          "God vane-test",
          "Fin til desk walking",
        ],
        cons: [
          "Færre intensitets-features",
          "Ikke til løb",
          "Opgrader ved daglig brug + vægttabsfokus",
        ],
        specs: [
          { label: "Segment", value: "Budget" },
          { label: "Partner", value: "WorkWalk" },
        ],
        feedProductId: "WorkWalk:52614816366935",
      },
      {
        id: "ascendic-pad-tab",
        name: "Ascendic Essential Walking Pad",
        badge: "Bedst i lejlighed",
        summary:
          "Når naboer er en del af vægttabsplanen: lavt tempo, kompakt pad, realistisk støjprofil. Kombinér med måtte.",
        rating: 4.5,
        pros: [
          "Lejlighedsvenlig gang",
          "Kompakt",
          "God til zone 2",
          "Skarp Ascendic-indgang",
        ],
        cons: [
          "Ikke til løb",
          "Moderat kalorieforbrug ved lav fart",
          "Brug måtte",
        ],
        specs: [
          { label: "Type", value: "Walking pad" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:56388648173912",
      },
    ],
    howToChoose:
      "Skal vanen bare i gang? WorkWalk Classic. Daglig allround? Titan W10. Mangler intensitet uden løb? 15 % stigning. Lejlighed først? Ascendic Essential. Regn kalorier i Kalorieberegner, og se Bedste træningsudstyr til vægttab hjemme for mere end kun gåbånd. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Hvad et gåbånd realistisk gør for vægten",
        paragraphs: [
          "En time brisk walking kan flytte nålen — især hvis det erstatter stillesiddende tid. Det er sjældent “1 kg på en weekend”. Tænk 0,25–0,75 kg om ugen som sundt tempo, drevet af underskud + bevægelse.",
          "Desk walking i 2 km/t er primært skridt og energiniveau. Til fedttab: læg brisk-pas eller stigning ind bevidst.",
        ],
      },
      {
        heading: "En simpel uge der virker",
        paragraphs: [
          "5–6 dage: 30–45 min brisk walking (gerne med let stigning). 2–3 af dagene: længere eller stejlere. Behold styrke 1–2× ugentligt (elastik, kettlebell eller bodyweight), så du ikke kun “går dig tyndere” og taber muskel.",
          "Track skridt eller minutter — ikke kun vægten dag for dag.",
        ],
      },
      {
        heading: "Når gåbånd ikke er nok",
        paragraphs: [
          "Vil du have højere intensitet hjemme, er romaskine, cykel eller airbike næste skridt — se Airbike eller romaskine til vægttab. Skal du kunne løbe? Bedste løbebånd 2026 — ikke et walking pad.",
        ],
      },
    ],
    faqs: [
      {
        question: "Kan man tabe sig kun ved at gå på gåbånd?",
        answer:
          "Ja, hvis du skaber et kalorieunderskud og holder vanen. Gåbåndet er værktøjet — kosten er medspilleren.",
      },
      {
        question: "Hvor mange kalorier brænder et gåbånd?",
        answer:
          "Det afhænger af vægt, tempo, stigning og tid. Brug Kalorieberegner som pejlemærke — marketing-kcal på skærmen er ofte optimistiske.",
      },
      {
        question: "Er stigning nødvendigt for vægttab?",
        answer:
          "Nej, men det hjælper, når du ikke kan (eller bør) hæve farten. 10–15 % er allerede nyttigt.",
      },
      {
        question: "Gåbånd eller løbebånd til vægttab?",
        answer:
          "Gåbånd hvis du går. Løbebånd hvis du vil løbe. Mange taber sig bedst på den, de bruger oftest.",
      },
    ],
    relatedSlugs: [
      "bedste-gaabaand-2026",
      "gaabaand-til-kontoret-2026",
      "bedste-traeningsudstyr-til-vaegttab-hjemme-2026",
      "airbike-eller-romaskine-vaegttab-2026",
      "loebebaand-eller-gaabaand-2026",
      "bedste-gaabaand-under-2500-kr-2026",
      "ascendic-essential-walking-pad-2026",
    ],
  },
  {
    slug: "plads-til-hjemmegym-2026",
    title: "Hvor meget plads skal man bruge til et hjemmegym?",
    metaTitle:
      "Plads til hjemmegym 2026 – m², footprint & maskinmål",
    excerpt:
      "Konkrete pejlemærker for plads til løbebånd, romaskine, cykel, rack og komplet hjemmegym — plus hvordan du måler rigtigt.",
    metaDescription:
      "Hvor meget plads skal man bruge til et hjemmegym? Guide til m² og footprint pr. maskine — plus tips til små rum og live produktanbefalinger.",
    categorySlug: "styrkemaskiner",
    alsoCategorySlugs: ["loebebaand", "romaskine", "motionscykel"],
    recommendationsHeading: "Pladsvenlige startvalg",
    tldrPicks: [
      { productId: "ascendic-pad-plads", label: "Mindst cardio-footprint" },
      { productId: "masterfit-plads", label: "Romaskine der kan væk" },
      { productId: "floor-guard-plads", label: "Underlag først" },
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    howToSteps: [
      {
        name: "Mål gulvet der faktisk er frit",
        text: "Mål længde × bredde i det hjørne eller rum, maskinen må fylde — ikke hele værelset. Træk skabe, radiator og døråbning fra.",
      },
      {
        name: "Læg sikkerhedsmargin til",
        text: "Læg typisk 30–60 cm omkring til at stige af, svinge arme og undgå væg. Romaskine: plads bag dig til fuldt benspark.",
      },
      {
        name: "Tjek brugsmål vs. opbevaringsmål",
        text: "Foldbart løbebånd, lodret romaskine og X-bike har to sæt mål. Beslut om maskinen må stå fremme, eller skal væk efter pas.",
      },
      {
        name: "Tjek loftshøjde til styrke",
        text: "Squat rack, pull-ups og overhead press kræver loft — ikke kun gulv. Se loftshøjde-guiden til squat rack, før du køber rack.",
      },
      {
        name: "Vælg maskine efter rummet — ikke omvendt",
        text: "Hvis målene ikke passer, skift type (gåbånd i stedet for løbebånd, cykel i stedet for romaskine) i stedet for at presse en for stor maskine ind.",
      },
    ],
    intro:
      "“Hvor meget plads skal man bruge til et hjemmegym?” har ikke ét svar i m² — det afhænger af maskintype, om den skal stå fremme, og om du træner cardio, styrke eller begge dele. Denne guide giver pejlemærker pr. kategori, en måle-rutine og pladsvenlige produktvalg. Til ~10 m²-setup: Home gym til lille værelse. Til fold: Bedste foldbare kompakte træningsmaskiner. Til støj i etagebyggeri: Hjemmetræning i lejlighed.",
    criteria: [
      {
        title: "Cardio: længde er den skjulte dealbreaker",
        description:
          "Romaskine: ofte 2–2,5 m i brug. Løbebånd: lang maskine + plads foran/bagved. Gåbånd: mindst footprint. Cykel: kortere gulv, mere højde. Mål brugslængde først.",
      },
      {
        title: "Styrke: gulv + loft",
        description:
          "Justerbare håndvægte og bænk kan klare sig på få m². Squat rack/power cage kræver bredde, dybde og loftshøjde. Multistation er et stort møbel — se Multistation til garage og kælder.",
      },
      {
        title: "Opbevaring ændrer regnestykket",
        description:
          "En maskine der kan foldes eller rejses lodret, “koster” kun plads, mens du træner. En fast maskine koster plads 24/7. Vær ærlig om, om du faktisk pakker den væk.",
      },
      {
        title: "Underlag og naboer",
        description:
          "Måtte fylder lidt ekstra i længde/bredde, men sparer gulv og klager. Planlæg den ind. Se Underlag under træningsmaskiner i lejlighed.",
      },
      {
        title: "Én maskine slår halvandet gym",
        description:
          "I små hjem vinder én maskine, du bruger, over tre, du snubler over. Byg videre, når vanen er beviselig — se budgetstigen under komplet hjemmegym-guides.",
      },
    ],
    products: [
      {
        id: "ascendic-pad-plads",
        name: "Ascendic Essential Walking Pad",
        badge: "Mindst cardio-footprint",
        summary:
          "Når plads er hovedbegrænsningen, og målet er skridt/zone 2: walking pad fylder mindst og kan ofte gemmes under møbel.",
        rating: 4.5,
        pros: [
          "Meget lavt footprint",
          "Kan pakkes væk",
          "Lejlighedsvenlig gang",
          "Lav barriere",
        ],
        cons: [
          "Ikke til løb",
          "Begrænset intensitet uden stigning",
          "Kræver frihøjde under bord ved desk use",
        ],
        specs: [
          { label: "Type", value: "Gåbånd" },
          { label: "Plads", value: "Minimal" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:56388648173912",
      },
      {
        id: "masterfit-plads",
        name: "Masterfit 170 Rower",
        badge: "Romaskine til små gulve",
        summary:
          "Helkrop uden at ofre hele stuen: magnet-romaskine med lodret opbevaring. Brugslængde stadig nødvendig — men gulvet frigives efter pas.",
        rating: 4.5,
        pros: [
          "Lodret stuvning",
          "Helkropscardio",
          "Magnet / støjsvagere",
          "Skarp pris",
        ],
        cons: [
          "Kræver længde i brug",
          "Sæde kan rumle",
          "Tjek max-højde",
        ],
        specs: [
          { label: "Type", value: "Romaskine" },
          { label: "Feature", value: "Lodret opbevaring" },
          { label: "Partner", value: "Træningspartner" },
        ],
        feedProductId: "Træningspartner:01904a5eaad7714fb5635179812010a9",
      },
      {
        id: "titan-b35-plads",
        name: "Titan Life B35",
        badge: "Cykel med kort footprint",
        summary:
          "Når du vil have cardio uden 2+ meters skinne: kondicykel er ofte det mest praktiske “møbel” i et hjørne.",
        rating: 4.3,
        pros: [
          "Kortere gulvlængde end romaskine",
          "Lav indlæringskurve",
          "Budgetvenlig",
          "Fri fragt",
        ],
        cons: [
          "Fylder i højden/bredden",
          "Ikke helkrop som romaskine",
          "Skal helst have fast plads",
        ],
        specs: [
          { label: "Type", value: "Kondicykel" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2702",
      },
      {
        id: "floor-guard-plads",
        name: "Titan Life Floor Guard Mat",
        badge: "Underlag — planlæg det ind",
        summary:
          "Pladsplan uden måtte er ufuldstændig i lejlighed. Floor Guard beskytter gulv og dæmper — match størrelse til maskinen.",
        rating: 4.3,
        pros: [
          "Dæmper vibration",
          "Beskytter gulv",
          "Billig forsikring",
          "Relevant til cykel/crosstrainer-footprint",
        ],
        cons: [
          "Skal matches til maskinens mål",
          "Ikke nok alene til tungt løb",
          "Fylder lidt ekstra",
        ],
        specs: [
          { label: "Type", value: "Gulvmåtte" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3187",
      },
    ],
    howToChoose:
      "Under 2 m fri længde? Gåbånd eller cykel — ikke klassisk romaskine uden fold. Har du længden, men vil frigive gulv? Masterfit 170. Lille værelse til styrke+cardio? Home gym til lille værelse 10 m². Garage med loft? Multistation/rack-guides. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Pejlemærker (ca.-tal — mål altid produktet)",
        paragraphs: [
          "Gåbånd: ofte det mindste cardio-footprint; mange kan stå under møbel. Kondicykel/spin: typisk et hjørne på ca. 1×0,5–1 m plus plads omkring. Romaskine: planlæg 2+ m længde i brug. Løbebånd: lang maskine — tjek både brug og fold.",
          "Styrke: håndvægte + bænk kan starte på et yogamåtte-areal. Rack: tænk 2×2 m-zonen plus loft. Multistation: møbelstørrelse — mål adgangsvej ind i rummet også.",
        ],
        comparison: {
          caption: "Plads — grove pejlemærker",
          rowHeaderLabel: "Maskine",
          columns: ["Typisk udfordring", "Plads-trick"],
          rows: [
            {
              label: "Gåbånd",
              cells: ["Frihøjde under bord", "Fold / under møbel"],
            },
            {
              label: "Løbebånd",
              cells: ["Længde + støj", "Foldbart + måtte"],
            },
            {
              label: "Romaskine",
              cells: ["2+ m i brug", "Lodret/fold efter pas"],
            },
            {
              label: "Kondicykel",
              cells: ["Fast hjørne", "X-bike/fold hvis nødvendigt"],
            },
            {
              label: "Squat rack",
              cells: ["Loft + dybde", "Lavt loft-modeller"],
            },
          ],
        },
      },
      {
        heading: "Små rum: vælg type, ikke “mini-udgave af alt”",
        paragraphs: [
          "Et dårligt kompromis er at købe tre halvstore maskiner. Vælg den træningsform, du holder, og optimér den. Foldbare/kompakte guides og 10 m²-guiden er skrevet til præcis den situation.",
        ],
      },
      {
        heading: "Lejlighed vs. hus",
        paragraphs: [
          "I lejlighed er plads og støj twin-constraints. I hus/garage er loft, fugt og adgangsvej oftere problemet. Se Hjemmetræning i lejlighed og Multistation til garage og kælder.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvor mange m² skal et hjemmegym bruge?",
        answer:
          "Et enkelt gåbånd eller en cykel kan klares på et lille hjørne. Et seriøst styrke+cardio-rum nærmer sig ofte 6–10+ m², hvis rack og frivægte indgår. Mål maskinernes brugsmål — ikke kun “værelsets m²”.",
      },
      {
        question: "Hvad fylder mindst: romaskine eller cykel?",
        answer:
          "Cykel har typisk kortere gulvlængde i brug. Romaskine kan fylde mindst efter træning, hvis den rejses lodret.",
      },
      {
        question: "Kan jeg have hjemmegym i stuen?",
        answer:
          "Ja, hvis du vælger fold/kompakt og er ærlig om støj. Se fold-guiden og lejligheds-hubben.",
      },
      {
        question: "Hvad med loftshøjde?",
        answer:
          "Kritisk til squat rack og overhead. Se loftshøjde til squat rack, før du køber rack.",
      },
    ],
    relatedSlugs: [
      "home-gym-til-lille-vaerelse-10m2-2026",
      "bedste-foldbare-kompakte-traeningsmaskiner-2026",
      "hjemmetraening-i-lejlighed-2026",
      "loftshoejde-til-squat-rack-2026",
      "underlag-under-traeningsmaskiner-lejlighed-2026",
      "komplet-hjemmegym-under-10000-kr-2026",
      "multistation-til-garage-kaelder-2026",
      "bedste-cardio-under-lavt-loft-2026",
    ],
  },

  // —— C. Autoritet / langsigtet SEO ——
  {
    slug: "traening-efter-50-2026",
    title: "Træning efter 50 – hvilket træningsudstyr giver mest mening?",
    metaTitle:
      "Træning efter 50 (2026) – Udstyr der giver mening hjemme",
    excerpt:
      "Efter 50: prioriter styrke, skånsom cardio og vaner du holder — med konkrete udstyrsvalg til hjemmet.",
    metaDescription:
      "Træning efter 50: hvilket hjemmeudstyr giver mest mening? Guide til styrke, skånsom cardio og live produktanbefalinger.",
    categorySlug: "motionscykel",
    alsoCategorySlugs: ["styrkemaskiner", "romaskine"],
    recommendationsHeading: "Udstyr der typisk giver mening efter 50",
    tldrPicks: [
      { productId: "titan-b56-50", label: "Skånsom cardio" },
      { productId: "odin-rb800-50", label: "Maksimal tryghed" },
      { productId: "theraband-50", label: "Styrke uden ego" },
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    intro:
      "Træning efter 50 handler mindre om “det hårdeste pas” og mere om den kombination, du kan holde: styrke til muskler og knogler, skånsom cardio til hjerte og energi, og mobilitet så hverdagen føles lettere. Denne guide er strategien — hvilket udstyr der typisk giver mening hjemme, og hvad du kan springe over. Mere senior-/tryghedsfokus: Bedste træningsudstyr til seniorer. Efter 60 med ekstra vægt på sikkerhed: Hjemmetræning efter 60. Dårlig ryg/knæ: Træningsmaskiner til dårlig ryg eller knæ.",
    criteria: [
      {
        title: "Styrke er ikke optional efter 50",
        description:
          "Muskelmasse og knoglestyrke falder, hvis du kun går. Elastik, justerbare håndvægte eller en simpel kabel/multistation giver mere “alder-proof” effekt end endnu en cardio-gadget.",
      },
      {
        title: "Cardio med lav barriere",
        description:
          "Kondicykel, siddecykel, crosstrainer eller magnet-romaskine — vælg den, du faktisk starter. Løbebånd er fint, hvis led og bolig tillader det; ellers er cykel/roning ofte smartere.",
      },
      {
        title: "Led først, ego bagefter",
        description:
          "Progression i små trin. Undgå maskiner, der kræver hop, max-stød eller kompliceret setup, før vanen sidder. Skånsom teknologi (magnet, elliptisk, siddende) vinder ofte.",
      },
      {
        title: "Simple maskiner slår smarte",
        description:
          "Store tal, store knapper, ingen tvungen app. Smart-features er bonus. Hvis opsætning tager en aften, falder frekvensen.",
      },
      {
        title: "Ét setup, tre job",
        description:
          "Idealet hjemme: 1) cardio-maskine du elsker, 2) styrkeværktøj (elastik/håndvægte), 3) måtte. Resten kan vente.",
      },
    ],
    products: [
      {
        id: "titan-b56-50",
        name: "Titan Life Athlete B56",
        badge: "Skånsom allround-cardio",
        summary:
          "Kondicykel til dig, der vil have jævnlig cardio uden løbestød. God “efter 50”-default, når balance og indstigning stadig er uproblematiske.",
        rating: 4.8,
        pros: [
          "Lav stødbelastning",
          "Nem at bruge ofte",
          "Solid midrange",
          "Fri fragt",
        ],
        cons: [
          "Kræver saddeljustering",
          "Ikke siddecykel-tryghed",
          "Mindre overkrop end romaskine",
        ],
        specs: [
          { label: "Type", value: "Kondicykel" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3237",
      },
      {
        id: "odin-rb800-50",
        name: "Odin RB-800 Comfort Siddecykel",
        badge: "Når tryghed vejer tungest",
        summary:
          "Siddecykel med ryglæn og lav indstigning — det valg, vi peaker, når hofter, knæ eller balance gør opret cykel træls. Også central i senior-guiden.",
        rating: 4.7,
        pros: [
          "Lav indstigning",
          "Ryglæn / komfort",
          "Skånsom cardio",
          "Høj “jeg tør”-faktor",
        ],
        cons: [
          "Fylder mere",
          "Ikke spinning",
          "Dyrere end entry-cykel",
        ],
        specs: [
          { label: "Type", value: "Siddecykel" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:15031",
      },
      {
        id: "ascendic-6004-50",
        name: "Ascendic 6004 Romaskine",
        badge: "Helkrop uden løbestød",
        summary:
          "Magnet-romaskine til dig, der vil have mere end ben-cardio — med stilhed til lejlighed. Lær teknik roligt; se begynder-romaskine-guiden.",
        rating: 4.6,
        pros: [
          "Helkrop",
          "Støjsvag magnet",
          "Skarp pris",
          "Lav stødbelastning",
        ],
        cons: [
          "Teknik kræves",
          "Fylder i længden",
          "Ikke ideel ved svær lændeproblematik uden vejledning",
        ],
        specs: [
          { label: "Type", value: "Romaskine" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:55357722100056",
      },
      {
        id: "theraband-50",
        name: "Thera-Band Tubing Level 1 Let (gul)",
        badge: "Styrke der kan starte i dag",
        summary:
          "Mild elastik til styrke og mobilitet uden tunge frie vægte. Billigste high-ROI tilføjelse til enhver cardio-maskine efter 50.",
        rating: 4.3,
        pros: [
          "Skånsom progression",
          "Billig",
          "Fylder intet",
          "Kan bruges siddende",
        ],
        cons: [
          "Skal tilpasses/klippes",
          "Ikke tung styrke",
          "Udskift ved slid",
        ],
        specs: [
          { label: "Type", value: "Elastik" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:2287",
      },
    ],
    howToChoose:
      "Cardio + ok balance? B56. Brug for ryglæn/lav indstigning? RB-800. Vil have helkrop og har plads? Ascendic 6004. Tilføj altid en styrkekomponent (Thera-Band som start). Mere “senior tryghed”: senior-guiden. Mere “efter 60”: Hjemmetræning efter 60. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Hvad der ændrer sig efter 50",
        paragraphs: [
          "Restitution tager længere. Styrketræning bliver vigtigere, ikke mindre. Cardio skal gerne kunne udføres ofte uden at ødelægge led eller nattesøvn.",
          "Det betyder ikke “kun let”. Det betyder smart progression: tunge nok til at udfordre, skånsomme nok til at gentage.",
        ],
      },
      {
        heading: "Udstyr du typisk kan springe over først",
        paragraphs: [
          "Dyre smart-skærme, airbike som eneste maskine i lejlighed, og store multistationer “til engang senere”. Køb det, der fjerner friktion i denne måned.",
        ],
      },
      {
        heading: "Samspil med genoptræning",
        paragraphs: [
          "Har du aktiv skade eller kroniske smerter, følg faglig vejledning. Fitlists skånsom-cluster (ryg/knæ, senior, siddecykel) er købsguides — ikke diagnose.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvilket træningsudstyr er bedst efter 50?",
        answer:
          "En skånsom cardio-maskine du bruger (cykel, siddecykel, crosstrainer eller magnet-romaskine) plus en simpel styrkeløsning. Der findes ikke én vinder til alle.",
      },
      {
        question: "Skal jeg styrketræne efter 50?",
        answer:
          "Ja — det er en af de bedste investeringer i funktion og knogler. Start let (elastik/håndvægte) og byg op.",
      },
      {
        question: "Er løbebånd okay efter 50?",
        answer:
          "For mange ja, især til gang og let jogging med fornuftig dæmpning. Har du ledgener, start med cykel/crosstrainer/romaskine.",
      },
      {
        question: "Hvor ser jeg priser?",
        answer:
          "Klik “Se pris” på produkterne for live partnerpriser.",
      },
    ],
    relatedSlugs: [
      "hjemmetraening-efter-60-2026",
      "bedste-traeningsudstyr-til-seniorer-2026",
      "traeningsmaskiner-til-daarlig-ryg-eller-knae-2026",
      "bedste-siddecykel-2026",
      "bedste-knaevenlig-genoptraening-hjemme-2026",
      "bedste-romaskine-til-begyndere-2026",
      "romaskine-eller-motionscykel-2026",
      "hjemmetraening-for-begyndere-foerste-90-dage",
    ],
  },
  {
    slug: "hjemmetraening-efter-60-2026",
    title: "Hjemmetræning efter 60 – komplet guide til udstyr",
    metaTitle:
      "Hjemmetræning efter 60 (2026) – Tryghed, indstigning & grej",
    excerpt:
      "Efter 60: tryg indstigning, balance, skånsom cardio og styrke uden drama — en komplet, rolig guide til udstyr hjemme.",
    metaDescription:
      "Hjemmetræning efter 60: komplet guide til trygt udstyr — siddecykel, crosstrainer, elastik og underlag med live priser.",
    categorySlug: "motionscykel",
    alsoCategorySlugs: ["crosstrainer"],
    recommendationsHeading: "Trygt udstyr til hjemmetræning efter 60",
    tldrPicks: [
      { productId: "odin-rb800-60", label: "Førstevalg cardio" },
      { productId: "titan-c35-60", label: "Stående uden stød" },
      { productId: "theraband-60", label: "Styrke & mobilitet" },
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    intro:
      "Hjemmetræning efter 60 skal føles trygt, før det føles “effektivt”. Lav indstigning, stabilitet, simple knapper og skånsom bevægelse er vigtigere end HIIT-marketing. Denne guide er den mere sikkerheds- og komfortorienterede søster til Træning efter 50 — med fokus på det grej, der typisk bliver brugt. Den praktiske produktkerne overlapper bevidst med Bedste træningsudstyr til seniorer; her får du rammen: hvordan du bygger en uge, hvad du undgår, og hvordan boligen (stolthed, støj, plads) spiller ind.",
    criteria: [
      {
        title: "Indstigning og at sætte sig",
        description:
          "Hvis det er svært at komme på maskinen, bliver den stående. Siddecykel med step-through er ofte førstevalget. Crosstrainer med lav indstigning er næste, hvis balancen er god.",
      },
      {
        title: "Stabilitet over “let at flytte”",
        description:
          "En let maskine, der vipper, er utryg. Egenvægt, brede fødder og måtte slår foldbare miniløsninger, medmindre en fagperson anbefaler dem.",
      },
      {
        title: "Siddende cardio er legitimt",
        description:
          "Det er ikke “snyd”. Siddende træning kan være den eneste vej til konsistens. Intensitet kan stadig øges via modstand og tid.",
      },
      {
        title: "Styrke med blød progression",
        description:
          "Elastik og lette håndvægte før tunge frie vægte uden instruktion. Kontrollerede bevægelser. Stop ved smerte — ikke ved “lidt ubehag ved anstrengelse”.",
      },
      {
        title: "Hjemmet skal kunne holde til det",
        description:
          "Måtte, realistisk støj, og en fast plads uden snublefælder. Se Hjemmetræning i lejlighed, hvis du bor i etagebyggeri.",
      },
    ],
    products: [
      {
        id: "odin-rb800-60",
        name: "Odin RB-800 Comfort Siddecykel",
        badge: "Førstevalg efter 60",
        summary:
          "Comfort-siddecykel med lav indstigning og ryglæn — den maskine, vi oftest vil stille først, når tryghed er job #1.",
        rating: 4.7,
        pros: [
          "Lav indstigning",
          "Ryglæn",
          "Skånsom for knæ/ryg ift. opret cykel",
          "Enkel at bruge",
        ],
        cons: [
          "Fylder",
          "Ikke til hård spinning",
          "Dyrere end mini-pedaltrænere (som vi ikke anbefaler som hovedcykel)",
        ],
        specs: [
          { label: "Type", value: "Siddecykel" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:15031",
      },
      {
        id: "tunturi-d10-60",
        name: "Tunturi Cardio Fit D10 Siddecykel",
        badge: "Bedste prisvenlige siddecykel",
        summary:
          "Når RB-800 er for dyrt, men du stadig vil have ægte siddecykel — ikke en mini circulation trainer.",
        rating: 4.3,
        pros: [
          "Lavere pris",
          "Ægte siddecykel",
          "Fri fragt",
          "Tryg indstigning",
        ],
        cons: [
          "Færre komfort-detaljer end RB-800",
          "Tjek sæde ift. dig",
          "Opgrader ved daglig brug i årevis",
        ],
        specs: [
          { label: "Type", value: "Siddecykel" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3393",
      },
      {
        id: "titan-c35-60",
        name: "Titan Life C35 Crosstrainer",
        badge: "Stående uden stød",
        summary:
          "Elliptisk med lav indstigning og magnetmodstand — til dig, der vil stå op og holde i håndtagene, uden løbestød.",
        rating: 4.4,
        pros: [
          "Ingen løbestød",
          "Lav indstigning",
          "Magnet / støjsvag",
          "Fri fragt",
        ],
        cons: [
          "Kræver balance",
          "Fylder",
          "Start med siddecykel ved usikker balance",
        ],
        specs: [
          { label: "Type", value: "Crosstrainer" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2792",
      },
      {
        id: "theraband-60",
        name: "Thera-Band Tubing Level 1 Let (gul)",
        badge: "Styrke & mobilitet",
        summary:
          "Mild elastik til at vedligeholde styrke og bevægelighed. Start her — gå op i niveau senere.",
        rating: 4.3,
        pros: [
          "Meget skånsom",
          "Billig",
          "Kan bruges siddende",
          "Anerkendt genoptræningsgrej",
        ],
        cons: [
          "Ikke tung styrke",
          "Skal tilpasses",
          "Udskift ved slid",
        ],
        specs: [
          { label: "Type", value: "Elastik" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:2287",
      },
    ],
    howToChoose:
      "Usikker balance eller brug for ryglæn? RB-800 (eller D10 på budget). God balance og vil stå? C35. Tilføj Thera-Band til styrke/mobilitet. Undgå mini-pedaltrænere som “hovedmaskine”. Mere kontekst: senior-guiden og Træning efter 50. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "En rolig uge der kan holdes",
        paragraphs: [
          "3–5 cardio-pas à 15–30 minutter i snakketempo eller let anstrengelse. 2 styrke-/mobilitetspas med elastik. Mere tid slår mere intensitet, indtil vanen er stabil.",
          "Skriv træningen ind som en aftale. Maskinen skal stå klar — ikke bag cykler i kælderen.",
        ],
      },
      {
        heading: "Hvad du skal undgå at købe “fordi det er på tilbud”",
        paragraphs: [
          "Airbike til stuen. Tunge kettlebells uden plan. Løbebånd til sprint, hvis gang på siddecykel er det, kroppen beder om. Tilbud er kun gode, når typen er rigtig — se Black Friday-guiden for filteret.",
        ],
      },
      {
        heading: "Når du skal have hjælp",
        paragraphs: [
          "Svimmelhed, brystsmerter, akutte skader eller genoptræning efter operation: tal med læge/fysioterapeut. Denne guide vælger udstyr — den erstatter ikke sundhedsfaglig rådgivning.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvad er bedst til hjemmetræning efter 60?",
        answer:
          "Ofte en siddecykel (tryghed) eller crosstrainer (stående uden stød), plus elastik til styrke. Individuelt — match til balance og led.",
      },
      {
        question: "Er det nok kun at gå?",
        answer:
          "Gang er fremragende. Tilføj gerne styrke 1–2× ugentligt for muskler og knogler.",
      },
      {
        question: "Kan jeg træne i lejlighed efter 60?",
        answer:
          "Ja — vælg støjsvag teknologi og måtte. Se Hjemmetræning i lejlighed.",
      },
      {
        question: "Hvor ser jeg priser?",
        answer:
          "Klik “Se pris” for live partnerpriser.",
      },
    ],
    relatedSlugs: [
      "traening-efter-50-2026",
      "bedste-traeningsudstyr-til-seniorer-2026",
      "bedste-siddecykel-2026",
      "traeningsmaskiner-til-daarlig-ryg-eller-knae-2026",
      "hjemmetraening-i-lejlighed-2026",
      "bedste-knaevenlig-genoptraening-hjemme-2026",
      "underlag-under-traeningsmaskiner-lejlighed-2026",
    ],
  },
  {
    slug: "hjemmetraening-i-lejlighed-2026",
    title: "Hjemmetræning i lejlighed – sådan undgår du støj",
    metaTitle:
      "Hjemmetræning i lejlighed (2026) – Støj, underlag & maskiner",
    excerpt:
      "Lejligheds-hub: støjtyper, hvad du skal undgå, underlag — og hvilke maskiner der faktisk virker i etagebyggeri.",
    metaDescription:
      "Hjemmetræning i lejlighed uden naboklager: guide til støj, underlag og støjsvage maskiner — med live priser og links til dybdeguides.",
    categorySlug: "motionscykel",
    alsoCategorySlugs: ["loebebaand", "romaskine", "crosstrainer"],
    recommendationsHeading: "Lejlighedsvenlige kernemaskiner",
    tldrPicks: [
      { productId: "titan-s72-lej", label: "Stillest cykel" },
      { productId: "ascendic-pad-lej", label: "Cardio med mindst stød" },
      { productId: "ascendic-6004-lej", label: "Stille helkrop" },
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    intro:
      "Hjemmetræning i lejlighed fejler sjældent på motivation — den fejler på støj, vibration og plads. Denne side er hubben: hvad der larmer, hvad du skal købe (og undgå), og hvor du går hen for dybden. Allerede dykket ned i støjsvag teknologi? Bedste støjsvage træningsmaskiner til lejligheden. Underlag: Underlag under træningsmaskiner i lejlighed. Plads: Hvor meget plads skal man bruge til et hjemmegym? Fold: Bedste foldbare kompakte træningsmaskiner.",
    criteria: [
      {
        title: "Forstå de to støjtyper",
        description:
          "Luftbåren støj (vifte, motor, splash) høres i rummet. Strukturel støj (stød, vibration) går i etagen. Løb på løbebånd er klassisk strukturel. Airbike er klassisk luftbåren. Magnetcykel scorer godt på begge.",
      },
      {
        title: "Vælg magnet — undgå luft i stuen",
        description:
          "Magnetisk modstand på cykel og romaskine er lejligheds-default. Luft-romaskine og airbike hører til hus/garage, medmindre naboer er langt væk.",
      },
      {
        title: "Gåbånd før sprint-bånd",
        description:
          "Skal du have “bånd” i etagebyggeri, er walking pad det ærligste valg til daglig brug. Vil du løbe: måtte, timing og realisme — se støjsvag løbebånd-guiden.",
      },
      {
        title: "Underlag er del af købet",
        description:
          "Budgetér måtte fra dag ét. Den dæmper og beskytter. Uden den kan selv en “stille” maskine skabe klager.",
      },
      {
        title: "Tidspunkt og teknik",
        description:
          "Aften = lavere intensitet. Undgå vægtdrop, hælspark og maskiner der “vandrer”. Nabo-politik er en feature.",
      },
    ],
    products: [
      {
        id: "titan-s72-lej",
        name: "Titan LIFE Spinning Cykel S72",
        badge: "Stillest seriøs cykel",
        summary:
          "Magnet/rem-spinning til hjemmet: allround S72 er vores pegepind, når du vil have rigtig træning uden airbike-larm. Stående sprint kan stadig give vibration — brug måtte.",
        rating: 4.6,
        pros: [
          "Meget støjsvag ift. luft",
          "Seriøs træning",
          "Fri fragt",
          "Allround spin",
        ],
        cons: [
          "Vibration ved hård sprint",
          "Hårdere saddel",
          "Fylder mere end gåbånd",
        ],
        specs: [
          { label: "Type", value: "Spinningcykel" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2807",
      },
      {
        id: "ascendic-pad-lej",
        name: "Ascendic Essential Walking Pad",
        badge: "Mindst strukturel støj (gang)",
        summary:
          "Gangtempo = færre stød gennem etagen end løb. Det realistiske bånd til lejlighed, når målet er skridt og zone 2.",
        rating: 4.5,
        pros: [
          "Lav strukturel støj",
          "Kompakt",
          "Daglig vane",
          "Kan gemmes væk",
        ],
        cons: [
          "Ikke til løb",
          "Motor sus findes — brug måtte",
          "Hold tempo nede om aftenen",
        ],
        specs: [
          { label: "Type", value: "Gåbånd" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:56388648173912",
      },
      {
        id: "ascendic-6004-lej",
        name: "Ascendic 6004 Romaskine",
        badge: "Stille helkrop",
        summary:
          "Magnet-romaskine til lejlighedsroning. Helkrop uden vifte. Se også Bedste støjsvage romaskine 2026.",
        rating: 4.6,
        pros: [
          "Meget stille magnet",
          "Helkrop",
          "Skarp pris",
          "15 niveauer",
        ],
        cons: [
          "Fylder i brug",
          "Sæde kan rumle — måtte",
          "Tjek skinnelængde",
        ],
        specs: [
          { label: "Type", value: "Romaskine" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:55357722100056",
      },
      {
        id: "floor-guard-lej",
        name: "Titan Life Floor Guard Mat",
        badge: "Obligatorisk underlag",
        summary:
          "Det billigste upgrade, der faktisk mærkes nedenunder. Match størrelse til maskinen; til gåbånd findes dedikerede pads i støjsvag-guiden.",
        rating: 4.3,
        pros: [
          "Dæmper vibration",
          "Beskytter gulv",
          "Billig",
          "Nem gevinst",
        ],
        cons: [
          "Ikke nok alene til tungt løb",
          "Skal matches i mål",
          "Kan lugte lidt nyt",
        ],
        specs: [
          { label: "Type", value: "Måtte" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3187",
      },
    ],
    howToChoose:
      "Cardio uden drama? S72 eller anden magnetcykel (se støjsvag motionscykel-guiden). Skridt? Ascendic Essential / gåbånd. Helkrop? Ascendic 6004. Løb? Læs støjsvag løbebånd først — og vær realistisk. Køb måtte. Dybde pr. maskine: hubbens related guides. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Lejligheds-stack: den korte version",
        paragraphs: [
          "1) Magnetcykel eller gåbånd. 2) Måtte. 3) Evt. magnet-romaskine, hvis du har længden. 4) Elastik/håndvægte til styrke uden vægtdrop. Undgå airbike og sprint-løb oven på lette etagedæk, medmindre du har aftaler og dæmpning.",
        ],
      },
      {
        heading: "Hvor du skal læse videre",
        paragraphs: [
          "Støjsvag overblik: Bedste støjsvage træningsmaskiner til lejligheden. Cykel: Bedste støjsvag motionscykel. Løbebånd: Bedste støjsvag løbebånd. Romaskine: Bedste støjsvag romaskine. Crosstrainer: Bedste støjsvag crosstrainer. Underlag: Underlag under træningsmaskiner. Plads: Plads til hjemmegym.",
        ],
      },
      {
        heading: "Plads og fold i samme åndedrag",
        paragraphs: [
          "Støj er ikke den eneste constraint. Se fold/kompakt-guiden og 10 m²-hjemmegym, hvis maskinen skal dele stue med resten af livet.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvilken træningsmaskine er bedst i lejlighed?",
        answer:
          "Magnetisk motions-/spinningcykel eller gåbånd er de sikreste defaults. Magnet-romaskine, hvis du har længden. Undgå airbike som førstevalg.",
      },
      {
        question: "Kan man have løbebånd i lejlighed?",
        answer:
          "Ja, men strukturel støj er risikoen. Prioritér dæmpning, måtte, realistisk tempo — eller vælg gåbånd. Se støjsvag løbebånd-guiden.",
      },
      {
        question: "Er måtte nødvendigt?",
        answer:
          "I etagebyggeri: ja, planlæg det ind. Det er billig forsikring.",
      },
      {
        question: "Hvor ser jeg priser?",
        answer:
          "Klik “Se pris” på anbefalingerne.",
      },
    ],
    relatedSlugs: [
      "bedste-stoejsvage-traeningsmaskiner-lejlighed-2026",
      "bedste-stoejsvag-motionscykel-lejlighed-2026",
      "bedste-stoejsvag-loebebaand-lejlighed-2026",
      "bedste-stoejsvag-romaskine-2026",
      "bedste-stoejsvag-crosstrainer-2026",
      "underlag-under-traeningsmaskiner-lejlighed-2026",
      "bedste-foldbare-kompakte-traeningsmaskiner-2026",
      "plads-til-hjemmegym-2026",
      "home-gym-til-lille-vaerelse-10m2-2026",
    ],
  },
  {
    slug: "loebebaand-eller-motionscykel-2026",
    title: "Løbebånd eller motionscykel – hvad er bedst til hjemmet?",
    metaTitle:
      "Løbebånd eller motionscykel? (2026) – Til hjemmetræning",
    excerpt:
      "Løbebånd vs. motionscykel til hjemmet: led, støj, plads, træningsmål — og hvornår gåbånd er det tredje svar.",
    metaDescription:
      "Løbebånd eller motionscykel til hjemmet? Sammenlign led, støj og plads — plus anbefalinger med live priser fra danske partnere.",
    categorySlug: "loebebaand",
    alsoCategorySlugs: ["motionscykel"],
    recommendationsHeading: "Anbefalinger efter valg",
    tldrPicks: [
      { productId: "titan-t56-lvm", label: "Vælg løbebånd" },
      { productId: "titan-b56-lvm", label: "Vælg motionscykel" },
      { productId: "ascendic-pad-lvm", label: "Vælg gåbånd i stedet" },
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    intro:
      "Løbebånd eller motionscykel til hjemmet? Løbebåndet vinder, når målet er at blive bedre til at gå/løbe specifikt. Cyklen vinder, når knæ, støj eller “sæt dig og træn”-vanen er vigtigst. Denne guide er beslutningen — ikke en genudgivelse af Bedste løbebånd 2026 eller Bedste motionscykel 2026. Primært gang under skrivebord? Så er svaret ofte gåbånd — se Bedste gåbånd 2026. Romaskine i spil? Romaskine eller motionscykel?",
    criteria: [
      {
        title: "Træningsmål: løbespecifikt eller allround cardio?",
        description:
          "Vil du træne til løbeture, 5 km eller intervaller på benene? Løbebånd. Vil du have kondition, fedtforbrænding og skånsom rutine? Cykel er ofte mere ærlig — og lettere at bruge oftere.",
      },
      {
        title: "Led og restitution",
        description:
          "Løbebånd har stød (mindre end asfalt med god dæmpning, men stadig). Cykel er lav-stød. Har du knæ-/hoftegener, start cykel eller crosstrainer, medmindre gang på bånd er godkendt/behageligt.",
      },
      {
        title: "Støj i boligen",
        description:
          "Cykel (magnet) er typisk støjsvagere for naboer end løb på bånd. Gåbånd er kompromiset, hvis du vil have “bånd” uden sprintstød. Se Hjemmetræning i lejlighed.",
      },
      {
        title: "Plads",
        description:
          "Løbebånd er lange. Cykler fylder som et hjørne-møbel. Foldbart løbebånd hjælper — hvis du faktisk folder. Mål før køb: Plads til hjemmegym.",
      },
      {
        title: "Vane-barrieren",
        description:
          "Mange cykler mere, fordi det er nemt. Mange elsker løbebånd, fordi det matcher deres sport. Vælg den, der passer til 3× ugentligt i dit hjem — ikke den, der ser bedst ud i annoncen.",
      },
    ],
    products: [
      {
        id: "titan-t56-lvm",
        name: "Titan LIFE Treadmill T56",
        badge: "Hvis du vælger løbebånd",
        summary:
          "Allround hjemmeløbebånd til gang, jogging og løb. Vores default, når beslutningen er bånd — ikke walking pad.",
        rating: 4.8,
        pros: [
          "Ægte løbebånd",
          "Allround brug",
          "Fri fragt",
          "Bedre end billige 3-i-1",
        ],
        cons: [
          "Fylder",
          "Mere støj/stød end cykel",
          "Overkill til kun desk walking",
        ],
        specs: [
          { label: "Type", value: "Løbebånd" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3179",
      },
      {
        id: "titan-b56-lvm",
        name: "Titan Life Athlete B56",
        badge: "Hvis du vælger motionscykel",
        summary:
          "Allround kondicykel, når skånsom cardio og lav barriere er beslutningen. Solid midrange til jævnlig brug.",
        rating: 4.8,
        pros: [
          "Skånsom",
          "Ofte støjsvag",
          "Nem vane",
          "Fri fragt",
        ],
        cons: [
          "Ikke løbespecifik",
          "Pasform skal justeres",
          "Ikke helkrop som romaskine",
        ],
        specs: [
          { label: "Type", value: "Kondicykel" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3237",
      },
      {
        id: "ascendic-pad-lvm",
        name: "Ascendic Essential Walking Pad",
        badge: "Det tredje svar: gåbånd",
        summary:
          "Når du egentlig vil have “bånd”, men primært går — især i lejlighed. Ikke et løbebånd, ikke en cykel: walking pad.",
        rating: 4.5,
        pros: [
          "Mindst stød af bånd-typerne",
          "Kompakt",
          "God til skridt",
          "Lejlighedsvenlig",
        ],
        cons: [
          "Ikke til løb",
          "Moderat intensitet",
          "Ikke cykel-træning",
        ],
        specs: [
          { label: "Type", value: "Gåbånd" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:56388648173912",
      },
      {
        id: "titan-b35-lvm",
        name: "Titan Life B35",
        badge: "Billigste cykel-test",
        summary:
          "Hælder du til cykel, men vil teste vanen? B35 er en ærlig indgang. Opgrader til B56, når cyklen er ugentlig rutine.",
        rating: 4.3,
        pros: [
          "Lav pris",
          "Nem start",
          "Fri fragt",
          "Skånsom cardio",
        ],
        cons: [
          "Basale features",
          "Ikke spinning",
          "Opgrader ved hård daglig brug",
        ],
        specs: [
          { label: "Type", value: "Kondicykel" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2702",
      },
    ],
    howToChoose:
      "Skal kunne løbe hjemme? Titan T56 (eller T66 til seriøst løb). Skånsom cardio / lejlighed? B56 eller B35. Primært gang? Ascendic Essential / Bedste gåbånd. Knæ + ryglæn? Siddecykel. Tunge brugere på bånd? Løbebånd til tunge personer. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Hurtig afgørelse",
        paragraphs: [
          "Vælg løbebånd for løbespecifik træning. Vælg motionscykel for skånsom, støjsvag kondition. Vælg gåbånd, hvis søgningen egentlig er “flere skridt hjemme”.",
        ],
        comparison: {
          caption: "Løbebånd vs. motionscykel",
          rowHeaderLabel: "Faktor",
          columns: ["Løbebånd", "Motionscykel"],
          rows: [
            {
              label: "Sportsspecifikt",
              cells: ["Ja (gang/løb)", "Nej"],
            },
            {
              label: "Ledstød",
              cells: ["Mellem", "Meget lavt"],
            },
            {
              label: "Støj i lejlighed",
              cells: ["Højere ved løb", "Lav (magnet)"],
            },
            {
              label: "Plads",
              cells: ["Lang maskine", "Hjørne-møbel"],
            },
            {
              label: "Vane-barriere",
              cells: ["Mellem", "Lav"],
            },
          ],
        },
      },
      {
        heading: "Kalorier",
        paragraphs: [
          "Begge kan brænde meget ved høj intensitet. Løb kan være hårdere pr. minut; cykel er lettere at holde længere. Vægtab følger underskud + frekvens — se også Tabe sig på gåbånd, hvis gang er vejen.",
        ],
      },
      {
        heading: "Når romaskine er det bedre kompromis",
        paragraphs: [
          "Vil du have helkrop uden løbestød, og har du længden? Romaskine kan slå begge. Læs Romaskine eller motionscykel?",
        ],
      },
    ],
    faqs: [
      {
        question: "Er løbebånd eller motionscykel bedst til hjemmet?",
        answer:
          "Løbebånd hvis du vil løbe/gå specifikt. Motionscykel hvis du vil have skånsom, ofte støjsvag cardio med lav barriere.",
      },
      {
        question: "Hvad er bedst for knæene?",
        answer:
          "Typisk motionscykel (eller siddecykel). Løbebånd kan fungere til gang med fornuftig dæmpning — lyt til leddene.",
      },
      {
        question: "Hvad med vægttab?",
        answer:
          "Den, du bruger oftest, vinder. Intensitet og kost afgør resten.",
      },
      {
        question: "Hvor ser jeg priser?",
        answer:
          "Klik “Se pris” for live partnerpriser.",
      },
    ],
    relatedSlugs: [
      "bedste-loebebaand-2026",
      "bedste-motionscykel-2026",
      "loebebaand-eller-gaabaand-2026",
      "loebebaand-eller-crosstrainer-2026",
      "romaskine-eller-motionscykel-2026",
      "loebebaand-til-tunge-personer-2026",
      "hjemmetraening-i-lejlighed-2026",
      "bedste-gaabaand-2026",
      "tabe-sig-paa-gaabaand-2026",
    ],
  },
];
