import type { Guide } from "./guides";

/**
 * Efter købet: vedligehold, begynderprogrammer og underlag i lejligheden.
 * Produkter er maskiner og måtter, vi allerede anbefaler.
 */
export const aftercareGuides: Guide[] = [
  {
    slug: "saadan-smoerer-du-loebebaandet-2026",
    title: "Sådan smører du løbebåndet",
    excerpt:
      "Forebyggende smøring: silikone, interval og stikket trukket — før båndet begynder at glide eller hakke.",
    metaDescription:
      "Sådan smører du løbebåndet: silikoneolie, interval og sikkerhed. Forebyggende vedligehold 2026 — plus hvornår fejlfinding eller nyt bånd er næste skridt.",
    categorySlug: "loebebaand",
    recommendationsHeading: "Når smøring ikke er nok",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    intro:
      "Et løbebånd, der får silikone til tiden, holder længere end et bånd, der først får olie, når det hakker. Denne guide er kalenderen: hvornår du smører, hvad du bruger, og hvordan du gør det med stikket ude. Når båndet allerede glider, lugter brændt eller stopper, så er det Løbebåndet glider eller hakker? Sådan løser du det (og hvornår køb nyt) — ikke endnu en omgang “det går nok”.",
    criteria: [
      {
        title: "Kun silikone til løbebånd",
        description:
          "100 % silikoneolie beregnet til løbebånd. Universalspray, WD-40 og symaskineolie angriber dæk og lim. Følg flasken og manualen, ikke et forum-indlæg.",
      },
      {
        title: "Stikket er ude",
        description:
          "Sluk, træk stikket, og vent til alt står stille. Fingre, hår og snore hører ikke hjemme ved rullerne, mens du løfter dækket.",
      },
      {
        title: "Lidt olie, rigtigt sted",
        description:
          "Olien skal ind mellem dæk og plade, ikke ud over motoren. For meget olie samler støv og kan få dækket til at glide. Manualens mængde slår “hellere for meget”.",
      },
      {
        title: "Interval efter timer, ikke efter dårlig samvittighed",
        description:
          "Mange producenter siger efter et antal timer eller hver 1.–3. måned ved jævnlig brug. Skriv det i kalenderen. Et tørt dæk mærkes, før det hakker: mere modstand, en hvinen, et bånd der føles “tungt”.",
      },
      {
        title: "Måtte og vægt hører med",
        description:
          "Smøring redder ikke et bånd, der står skævt, eller et dæk der er for småt til din vægt. Underlag under træningsmaskiner i lejligheden dæmper etagen. Et for lille bånd slides hurtigere, uanset olie.",
      },
    ],
    products: [
      {
        id: "t56",
        name: "Titan LIFE Treadmill T56",
        badge: "Nem at holde",
        summary:
          "Allround-båndet, vi anbefaler til jævnlig gang og løb. Det skal stadig smøres. Det er bare et bånd, det kan betale sig at passe, fordi du bruger det.",
        rating: 4.8,
        pros: ["Til gang, jogging og løb", "Midrange du kan holde i gang", "Fri fragt hos partner"],
        cons: ["Kræver smøreinterval", "Fylder"],
        specs: [
          { label: "Type", value: "Løbebånd" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3179",
      },
      {
        id: "7021",
        name: "Ascendic 7021 Løbebånd",
        badge: "Budget der også skal smøres",
        summary:
          "Et ægte løbebånd med hældning til lavere pris. Billige bånd springes oftere over i vedligehold — og så dør de først.",
        rating: 4.3,
        pros: ["Ægte løb under midrange", "Automatisk hældning", "Kompakt"],
        cons: ["Samme smørekrav som dyrere bånd", "Ikke til dagligt hårdt interval"],
        specs: [
          { label: "Type", value: "Løbebånd" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:56336394781016",
      },
      {
        id: "irun",
        name: "Reebok i-Run 4.5 Løbebånd",
        badge: "Fold, men smør alligevel",
        summary:
          "Fold under sofaen ændrer ikke på, at dækket skal have silikone. Den er nem at gemme — og derfor nem at glemme.",
        rating: 4.5,
        pros: ["Foldes fladt", "Færdigsamlet hos partner", "Til hjem hvor båndet skal væk"],
        cons: ["Fold er ikke vedligehold", "Stadig et dæk der tørrer"],
        specs: [
          { label: "Type", value: "Foldbart løbebånd" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:15828",
      },
    ],
    howToChoose:
      "Smør det bånd, du har, med silikone og stikket ude, på det interval manualen angiver. Hakker det allerede: Løbebåndet glider eller hakker? Sådan løser du det (og hvornår køb nyt). Skal du købe nyt, fordi det gamle er slidt op: Bedste løbebånd 2026. Shop via “Se pris”.",
    howToSteps: [
      {
        name: "Sluk og træk stikket",
        text: "Vent til båndet står helt stille. Fjern sikkerhedsnøglen, hvis modellen har en.",
      },
      {
        name: "Løft dækket fra pladen",
        text: "Følg manualen. Olien skal ind mellem dæk og løbeplade, ikke ned i motoren.",
      },
      {
        name: "Læg en tynd stribe silikone",
        text: "Brug 100 % silikoneolie til løbebånd, i den mængde producenten angiver. Tør overskydende olie af.",
      },
      {
        name: "Kør båndet langsomt ind",
        text: "Sæt stikket i igen, start på lav hastighed uden at stå på båndet, og lad olien fordele sig i et par minutter.",
      },
      {
        name: "Sæt næste dato",
        text: "Notér timer eller kalender. Typisk hver 1.–3. måned ved jævnlig brug, eller det interval manualen siger.",
      },
    ],
    learningSections: [
      {
        heading: "En fast rytme",
        paragraphs: [
          "Skriv datoen på et stykke tape under konsollen, eller læg en påmindelse den dag, du alligevel træner. “Når det larmer” er for sent: friktionen har allerede ædt dækket.",
          "Går du meget og løber lidt, holder intervallet længere end ved dagligt løb. Timer slår kalenderen, hvis displayet tæller dem.",
        ],
      },
      {
        heading: "Det, der ikke er smøring",
        paragraphs: [
          "Et bånd der vandrer til siden, skal justeres i siden — ikke druknes i olie. En brændt lugt er motor eller friktion, der allerede er gået for vidt. Så er næste stop Løbebåndet glider eller hakker? Sådan løser du det (og hvornår køb nyt).",
          "Stå ikke på sidelisterne, når du starter. Det slider dækket skævt, og ingen olie retter en vane.",
        ],
      },
      {
        heading: "Lejlighed og gulv",
        paragraphs: [
          "Smøring gør båndet lettere at trække. Den gør ikke etagen lydløs. En måtte under fødderne tager vibration. Se Underlag under træningsmaskiner i lejligheden.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvilken olie skal jeg bruge?",
        answer:
          "100 % silikoneolie beregnet til løbebånd. Ikke WD-40, ikke madolie, ikke en tilfældig spray fra skuffen.",
      },
      {
        question: "Hvor ofte skal løbebåndet smøres?",
        answer:
          "Følg manualen. Ved jævnlig brug er hver 1.–3. måned et typisk interval, eller efter det timetal producenten angiver.",
      },
      {
        question: "Kan jeg smøre for meget?",
        answer:
          "Ja. Overskydende olie samler støv og kan få dækket til at glide. Brug den mængde, manualen siger, og tør af.",
      },
      {
        question: "Hvad hvis det stadig hakker?",
        answer:
          "Så er det fejlfinding, ikke forebyggelse. Læs Løbebåndet glider eller hakker? Sådan løser du det (og hvornår køb nyt).",
      },
      {
        question: "Skal et foldbart bånd også smøres?",
        answer:
          "Ja. Fold ændrer kun, hvor båndet står, når du ikke bruger det.",
      },
    ],
    relatedSlugs: [
      "loebebaand-glider-eller-hakker-fejlfinding-2026",
      "bedste-loebebaand-2026",
      "underlag-under-traeningsmaskiner-lejlighed-2026",
      "reebok-i-run-4-5-loebebaand-2026",
      "ascendic-7021-loebebaand-2026",
    ],
  },
  {
    slug: "rens-vandtanken-paa-romaskine-2026",
    title: "Rens vandtanken på en romaskine",
    excerpt:
      "Tømning, rens og hvornår tanken er færdig — kun til vandromaskiner. Magnet og luft har ingen tank.",
    metaDescription:
      "Rens vandtanken på en romaskine: tømning, tablet eller eddike efter manualen, og hvornår tanken skal skiftes. Guide til vandromaskiner 2026.",
    categorySlug: "romaskine",
    recommendationsHeading: "Vandromaskiner tanken hører til",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    intro:
      "Vandromaskinens tank er en lille dam. Uden rens bliver vandet uklart, og padlerne arbejder i biofilm. Magnet-romaskiner og luft-romaskiner har ingen tank — har du en af dem, kan du springe guiden over og gå til Bedste romaskine 2026. Her er rytmen for dem, der har vand: tøm, rens efter manualen, fyld igen, og vid hvornår tanken er slidt op.",
    criteria: [
      {
        title: "Kun hvis der er vand i maskinen",
        description:
          "Odin R1800, Ascendic-træmodellerne og andre vandromaskiner. En magnetmaskine bliver ikke bedre af, at du leder efter en tank, der ikke findes.",
      },
      {
        title: "Manualen slår husråd",
        description:
          "Nogle producenter vil have deres tablet. Andre tillader en svag eddikeopløsning. Hæld ikke klorin, sæbe eller “bare noget der lugter rent” i tanken. Pakninger og padler tåler ikke alt.",
      },
      {
        title: "Tøm helt, ikke halvt",
        description:
          "Restvand er der, algerne starter næste gang. Følg tømmeproppen eller den slange, manualen viser. Stil maskinen, så vandet kan løbe ud, uden at det løber ind i skinnen.",
      },
      {
        title: "Rent vand ind",
        description:
          "Fyld med rent vand til det niveau, producenten angiver. For lidt vand ændrer modstanden. For meget vand kan sprøjte mere, end rummet kan tåle.",
      },
      {
        title: "Tablet er vedligehold, ikke pynt",
        description:
          "En rensetank uden den kemi eller tablet, manualen kræver, er klar igen om en uge. Læg tabletterne ved siden af moppen, så de ikke bliver en særskilt indkøbstur, du udskyder.",
      },
    ],
    products: [
      {
        id: "r1800",
        name: "Odin R1800 Vandromaskine",
        badge: "Den de fleste har",
        summary:
          "Midrange-vand med en tank, der skal renses. Det er prisen for splash. Uden rytmen bliver følelsen hurtigt til lugt.",
        rating: 4.6,
        pros: ["Ægte vandmodstand", "Midrange-pris", "Tydelig tank at passe"],
        cons: ["Kræver rens", "Mere lyd end magnet"],
        specs: [
          { label: "Modstand", value: "Vand" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:15386",
      },
      {
        id: "a6015",
        name: "Ascendic 6015 Foldbar Vandromaskine i Asketræ",
        badge: "Træ i stuen",
        summary:
          "Samme vandjob i et møbel, der står fremme. Tanken skal stadig tømmes. Træet skal ikke have søl ud over sig.",
        rating: 4.6,
        pros: ["Foldbar", "Asketræ", "Vandmodstand"],
        cons: ["Tanken er stadig et job", "Dyrere end R1800"],
        specs: [
          { label: "Modstand", value: "Vand" },
          { label: "Partner", value: "Ascendic.dk" },
        ],
        feedProductId: "Ascendic.dk:47720712569176",
      },
      {
        id: "r1000",
        name: "Odin R1000 Vandromaskine",
        badge: "Billig vand, samme tank",
        summary:
          "Entry-vand er ikke vedligeholdelsesfrit. Den lille pris køber splash, ikke en tank der passer sig selv.",
        rating: 4.3,
        pros: ["Lav indgang til vand", "Ægte vandmodstand"],
        cons: ["Samme rensekrav", "Mindre møbel end træmodellerne"],
        specs: [
          { label: "Modstand", value: "Vand" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:12902",
      },
    ],
    howToChoose:
      "Har du vand i maskinen: tøm, rens efter manualen, fyld til stregen, og gentag før vandet lugter. Har du magnet: der er ingen tank — se Bedste støjsvage romaskine 2026. Skal du først købe vand: Bedste vandromaskine 2026. Shop via “Se pris”.",
    howToSteps: [
      {
        name: "Læs tank-afsnittet i manualen",
        text: "Find tømmeprop, anbefalet middel og vandniveau. Spring ikke til et husråd, manualen forbyder.",
      },
      {
        name: "Tøm tanken helt",
        text: "Stil maskinen, så vandet løber i en spand eller et afløb, ikke ind i skinnen eller ud på trægulvet.",
      },
      {
        name: "Rens efter anvisningen",
        text: "Brug producentens tablet eller den svage opløsning, manualen tillader. Lad det virke den tid, der står. Skyl, hvis manualen siger skyl.",
      },
      {
        name: "Fyld rent vand til niveauet",
        text: "For lidt vand ændrer trækket. For meget øger splash. Brug stregen på tanken.",
      },
      {
        name: "Sæt næste rens",
        text: "Ved jævnlig brug er et fast interval — ofte hver eller hver anden måned — bedre end at vente på grønt vand. Følg producentens kadence.",
      },
    ],
    learningSections: [
      {
        heading: "Hvornår tanken er færdig",
        paragraphs: [
          "Uklarhed der kommer igen få dage efter en rens, en revne, eller en pakning der drypper, er ikke “mere tablet”. Så er tanken eller pakningen slidt. Reparation kan betale sig på en træmodel, du vil beholde. På et entry-kar, der allerede er utæt, er et nyt køb ofte ærligere.",
          "Dryp under maskinen er vand, der ikke er i tanken. Tør op med det samme. Trægulve buler. Se Underlag under træningsmaskiner i lejligheden, hvis du alligevel skal have noget under skinnen.",
        ],
      },
      {
        heading: "Magnet og luft er et andet job",
        paragraphs: [
          "Concept2 og andre luftmaskiner har en kæde eller et bælte og en vifte, ikke en dam. Masterfit 170 og Ascendic 6004 er magnet. De skal ikke have vand i. Hæld ikke “lidt alligevel” i en magnetmaskine.",
          "Sammenligningen mellem luft og billig magnet står i Concept2 Model D vs. Masterfit 170 — 2026.",
        ],
      },
      {
        heading: "Rens er ikke et træningsprogram",
        paragraphs: [
          "Når tanken er ren, er næste skridt at ro. 4-ugers begynderprogram til romaskine er til teknik og vane, ikke til flere tabletter.",
        ],
      },
    ],
    faqs: [
      {
        question: "Skal jeg rense en magnet-romaskine?",
        answer:
          "Ikke en vandtank — den har ingen. Tør sved af skinnen, og hold den fri for støv. Denne guide er kun til vandmodstand.",
      },
      {
        question: "Må jeg bruge eddike?",
        answer:
          "Kun hvis manualen tillader det, og kun i den styrke den angiver. Ellers brug producentens tablet.",
      },
      {
        question: "Hvor ofte skal tanken renses?",
        answer:
          "Før vandet lugter eller bliver uklart. Ved jævnlig brug er et fast månedligt eller hver-anden-måned-interval et godt udgangspunkt, med mindre manualen siger noget andet.",
      },
      {
        question: "Hvorfor ændrer modstanden sig?",
        answer:
          "Vandniveauet. For lidt vand giver et andet træk. Fyld til stregen efter hver rens, og tjek niveauet, hvis rotaget pludselig føles forkert.",
      },
      {
        question: "Kan jeg lade vandet stå hele vinteren?",
        answer:
          "Stående vand uden rens bliver en dam. Tøm, hvis maskinen ikke bruges i en længere periode, og fyld frisk, når du starter igen.",
      },
    ],
    relatedSlugs: [
      "bedste-vandromaskine-2026",
      "odin-r1800-vandromaskine-2026",
      "4-ugers-program-til-romaskine-2026",
      "bedste-romaskine-2026",
      "concept2-model-d-vs-masterfit-170-2026",
    ],
  },
  {
    slug: "stram-kabler-paa-multistation-2026",
    title: "Stram kabler på en multistation",
    excerpt:
      "Slør i kablet, skæv vægtstak og hvornår kablet skal skiftes — ikke strammes endnu en omgang.",
    metaDescription:
      "Stram kabler på en multistation: symptomer, sikkerhed og hvornår et flosset kabel skal skiftes. Guide til home gym 2026.",
    categorySlug: "styrkemaskiner",
    recommendationsHeading: "Stationer det kan betale sig at holde",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    intro:
      "Et kabel med slør føles som om stakken kommer for sent. Et kabel der er flosset, er ikke et justeringsproblem. Denne guide er til home gym og multistation: hvad slør betyder, hvordan du strammer det, manualen viser, og hvornår du stopper og skifter kablet. Den gælder ikke et vægmonteret kabeltårn med en anden konstruktion — der følger du den models manual. Købsvalget sidder i Bedste multistation / Home Gym 2026.",
    criteria: [
      {
        title: "Slør er ikke “mere vægt”",
        description:
          "De første centimeter, hvor håndtaget bevæger sig uden at stakken letter, er slør. Det kommer af et kabel, der har sat sig, eller en lås der er gledet. Det er ikke et tegn på, at du er blevet stærkere.",
      },
      {
        title: "Se på kablet, før du strammer",
        description:
          "Knæk, flossede tråde, et kabel der løber skævt over en talje, eller en talje der skurrer: stop. Stramning gør et slidt kabel mere farligt, ikke mere sikkert.",
      },
      {
        title: "Stakken skal hænge lige",
        description:
          "En skæv stak betyder, at kablet trækker til den ene side. Ret føringen, før du skruer. En stak der hænger fast i tårnet, er et spor-problem, ikke et “stram hårdere”-problem.",
      },
      {
        title: "Følg justeringen på din model",
        description:
          "De fleste stationer har en bolt, en kæde eller et gevind ved stakken eller ved den nederste talje. Manualen viser hvilken. En universalnøgle på den forkerte bolt løsner rammen.",
      },
      {
        title: "Lidt stramt, så test uden load",
        description:
          "Stram til sløret er væk, og kablet stadig løber frit. Et kabel der synger eller en talje der binder, er for stramt. Kør bevægelsen tom, før du lægger stak på.",
      },
    ],
    products: [
      {
        id: "valhalla-100",
        name: "Odin Valhalla Home Gym Multistation 100 kg",
        badge: "Den vi oftest anbefaler",
        summary:
          "100 kg-stakken er den, de fleste bør eje længe nok til, at kablet når at sætte sig. Den skal efterses, ikke udskiftes, fordi grebet føles blødt den første måned.",
        rating: 4.7,
        pros: ["100 kg holder længe", "Kabelstation til hjemmet", "Værd at vedligeholde"],
        cons: ["Kræver loft", "Kablet sætter sig med tiden"],
        specs: [
          { label: "Vægtstak", value: "100 kg" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:15327",
      },
      {
        id: "valhalla-67",
        name: "Odin Valhalla Home Gym Multistation 67 kg",
        badge: "Begynderstak",
        summary:
          "Samme kabelprincip, mindre stak. Slør mærkes tydeligere, når vægtene er lette, fordi du ikke kan “trække igennem” det.",
        rating: 4.3,
        pros: ["Lav indgang", "Samme øvelsesidé"],
        cons: ["67 kg bliver småt", "Stadig et kabel der skal ses efter"],
        specs: [
          { label: "Vægtstak", value: "67 kg" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:15325",
      },
      {
        id: "titan-ii",
        name: "TITAN LIFE Home Gym II (75 kg)",
        badge: "Alternativ stak",
        summary:
          "75 kg og en anden ramme end Valhalla. Justeringen sidder, hvor TITAN har lagt den — ikke hvor Odin-videoen viser.",
        rating: 4.4,
        pros: ["75 kg midt i feltet", "Fri fragt hos partner"],
        cons: ["Følg TITAN-manualen", "Fylder"],
        specs: [
          { label: "Vægtstak", value: "75 kg" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2759",
      },
    ],
    howToChoose:
      "Slør og et helt kabel: stram den justering, manualen viser, og test tomt. Flosset kabel, skæv talje eller en stak der binder: skift kablet eller få stationen set på, før du træner. Ny station: Bedste multistation / Home Gym 2026. Shop via “Se pris”.",
    howToSteps: [
      {
        name: "Aflast stationen",
        text: "Tag vægtpinden ud, så stakken hviler. Træk ikke i håndtaget, mens du kigger på taljerne.",
      },
      {
        name: "Gå kablet efter",
        text: "Kig efter flossede tråde, knæk og et kabel der er hoppet af en talje. Stop, hvis kablet er slidt.",
      },
      {
        name: "Find justeringen i manualen",
        text: "Det er typisk en bolt eller et gevind ved stakken. Brug den, ikke en tilfældig bolt i rammen.",
      },
      {
        name: "Stram til sløret er væk",
        text: "Håndtaget må ikke bevæge sig langt, før stakken letter. Kablet skal stadig løbe uden at binde.",
      },
      {
        name: "Test uden maks-vægt",
        text: "Kør lat pulldown og en row med let stak. Stop ved skurren, et ryk eller et kabel der vandrer.",
      },
    ],
    learningSections: [
      {
        heading: "Skift, når trådene viser sig",
        paragraphs: [
          "Et kabel er en sliddel. Flosser det, har det et knæk ved taljen, eller har det allerede rykket en gang, så er næste skridt et nyt kabel — ikke endnu en omgang med nøglen. Et kabel der springer under load, rammer ikke pænt.",
          "Bestil kablet til din model. Et “universal-kabel” med forkert længde flytter bare problemet.",
        ],
      },
      {
        heading: "Det, stramning ikke fikser",
        paragraphs: [
          "En pude der er slidt, en pind der ikke låser, eller en stak der ruster fast, er andre dele. Tør stakken af, og hold den fri for støv og kridt. Smør ikke kablet ind i olie, medmindre manualen siger det — olie på en talje samler snavs.",
          "Multistation til garage og kælder gennemgår placering. Et skævt gulv giver en skæv stak, uanset hvor stramt kablet er.",
        ],
      },
      {
        heading: "Børn og belastning",
        paragraphs: [
          "Lad ikke stationen stå med pinden i en tung stak og håndtaget i gulvhøjde, hvis der er børn i rummet. Slør inviterer til et ryk. Et justeret kabel er også et mere forudsigeligt kabel.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvorfor føles kablet løst?",
        answer:
          "Kablet har sat sig, eller låsen er gledet. Det er normalt efter de første måneder. Stram den justering, manualen viser, hvis kablet ellers er helt.",
      },
      {
        question: "Hvornår skal kablet skiftes?",
        answer:
          "Når der er flossede tråde, et knæk, eller kablet er hoppet af og allerede har været belastet skævt. Stram ikke et slidt kabel.",
      },
      {
        question: "Kan jeg bruge olie på kablet?",
        answer:
          "Kun hvis manualen siger det. Olie på taljer samler støv. De fleste hjemmestationer skal være tørre og rene, ikke smurt som en cykelkæde.",
      },
      {
        question: "Stakken hænger skævt. Er det kablet?",
        answer:
          "Ofte føringen eller en talje, ikke bare spændingen. Ret kablet ind i sporet, før du strammer. Binder stakken, så stop.",
      },
      {
        question: "Gælder det også et kabeltårn på væggen?",
        answer:
          "Principperne ligner hinanden, men justeringen sidder et andet sted. Følg den models manual. Se Bedste kabeltårne og funktionelle trænere (2026), hvis du skal købe.",
      },
    ],
    relatedSlugs: [
      "bedste-multistation-2026",
      "multistation-til-garage-kaelder-2026",
      "bedste-vaegmonteret-kabeltaarn-2026",
      "bedste-styrkemaskiner-2026",
    ],
  },
  {
    slug: "4-ugers-program-til-romaskine-2026",
    title: "4-ugers begynderprogram til romaskine",
    excerpt:
      "Tre pas om ugen i fire uger: teknik før pace, så roning bliver en vane og ikke ondt i lænden.",
    metaDescription:
      "4-ugers begynderprogram til romaskine. Tre pas om ugen, teknik før pace, med konkrete minutter. Ikke medicinsk rådgivning.",
    categorySlug: "romaskine",
    recommendationsHeading: "Maskiner programmet passer til",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    intro:
      "Fire uger, tre pas om ugen. Målet er ikke en 2 km-tid. Målet er, at ben, krop og arme kommer i den rækkefølge, og at du stadig har lyst i uge 4. Programmet passer til magnet, vand og luft. Det er ikke en genoptræning og ikke et løfte om vægttab. Har du ondt i ryggen, så stop og få det set på, før du “ror dig igennem det”. Maskinvalget sidder i Bedste romaskine 2026.",
    criteria: [
      {
        title: "Tre pas, ikke seks",
        description:
          "Mandag, onsdag, fredag — eller en anden rytme med en fridag imellem. En fridag er en del af programmet. Ømme ben er normalt. Skarp smerte i lænd eller knæ er stop.",
      },
      {
        title: "Rækkefølgen er ben, krop, arme",
        description:
          "Skub med benene, læn dig let tilbage, træk hænderne ind til ribbenene til sidst. Armene starter ikke taget. De fleste begynderfejl sidder dér, og de sidder i lænden bagefter.",
      },
      {
        title: "Pace er det sidste, du skruer på",
        description:
          "Uge 1–2 er minutter i et tempo, hvor du kan sige en sætning. Uge 3 lægger korte stykker ovenpå. Uge 4 samler det. Du jagter ikke spilt.",
      },
      {
        title: "Samme maskine alle fire uger",
        description:
          "Skift ikke fra magnet til vand midt i ugen og kald det et nyt program. Lær den maskine, du har. Damper og luft føles forskellige. Teknikken er den samme.",
      },
      {
        title: "Det er ikke lægeligt",
        description:
          "Programmet er til raske begyndere. Graviditet, ny skade eller en ryg, der allerede protesterer: få en fagperson med, før du følger en tabel på en hjemmeside.",
      },
    ],
    products: [
      {
        id: "r10",
        name: "Titan LIFE Rower R10",
        badge: "Stille start",
        summary:
          "Magnet og lav pris. God maskine at lære taget på, hvis lejligheden ikke tåler en vifte.",
        rating: 4.3,
        pros: ["Lav pris", "Magnet", "Til at lære teknik"],
        cons: ["Ikke luft-følelse", "Høje brugere skal tjekke skinnen"],
        specs: [
          { label: "Modstand", value: "Magnet" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2801",
      },
      {
        id: "zjet",
        name: "Reebok ZJET Rower",
        badge: "Hvis vanen sidder",
        summary:
          "Midrange, når de fire uger er ovre, og du ved, at roning er grejen. Ikke et krav for at starte.",
        rating: 4.8,
        pros: ["Allround hjemmeroning", "Kendt linje"],
        cons: ["Dyrere end R10", "Fylder i brug"],
        specs: [
          { label: "Modstand", value: "Magnet" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:2330",
      },
      {
        id: "r1800",
        name: "Odin R1800 Vandromaskine",
        badge: "Hvis du vil have vand",
        summary:
          "Samme fire uger på vand, hvis splash motiverer dig mere end stilhed. Husk tanken bagefter: Rens vandtanken på en romaskine.",
        rating: 4.6,
        pros: ["Vandfølelse", "Midrange"],
        cons: ["Mere lyd", "Tanken skal renses"],
        specs: [
          { label: "Modstand", value: "Vand" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:15386",
      },
    ],
    howToChoose:
      "Følg ugerne nedenfor på den romaskine, du har. Teknik før pace. Tre pas, en fridag imellem. Ondt et sted, der ikke er almindelig ømhed: stop. Maskine mangler du: Bedste romaskine 2026. Vandtank bagefter: Rens vandtanken på en romaskine.",
    howToSteps: [
      {
        name: "Uge 1: 3×12 minutter",
        text: "Tre pas. Hvert pas: 2 minutter meget let, 8 minutter jævnt tempo hvor du kan tale, 2 minutter let. Fokus på benene først.",
      },
      {
        name: "Uge 2: 3×16 minutter",
        text: "Samme struktur, fire minutter mere i det jævne stykke. Hold samme følelse, ikke højere tempo.",
      },
      {
        name: "Uge 3: 3×18 minutter med fire stykker",
        text: "Efter opvarmning: fire gange 2 minutter lidt hårdere, med 1 minut let imellem. Afslut let. Det hårde stykke skal stadig være kontrolleret.",
      },
      {
        name: "Uge 4: 3×20 minutter",
        text: "To pas som uge 2, bare længere. Ét pas som uge 3. Det er nok. Uge 5 er den uge, du gentager uge 4, hvis du vil fortsætte.",
      },
    ],
    learningSections: [
      {
        heading: "Uge for uge",
        paragraphs: [
          "Uge 1 er 12 minutter. Det føles kort. Det er meningen. Du øver rækkefølgen, indtil den sidder, når du bliver træt — og på 12 minutter bliver du ikke træt nok til at falde sammen i lænden.",
          "Uge 2 lægger tid på, ikke stolthed. Uge 3 er første gang, tempoet må variere. Uge 4 samler det til 20 minutter. Derefter kan du blive ved med uge 4, eller læse Bedste romaskine 2026, hvis maskinen er det, der begrænser dig.",
        ],
        comparison: {
          caption: "Tre pas om ugen",
          rowHeaderLabel: "Uge",
          columns: ["Tid", "Indhold"],
          rows: [
            { label: "1", cells: ["3×12 min", "Let, jævnt, let"] },
            { label: "2", cells: ["3×16 min", "Samme, lidt længere"] },
            { label: "3", cells: ["3×18 min", "Fire korte hårde stykker"] },
            { label: "4", cells: ["3×20 min", "To jævne pas, ét med stykker"] },
          ],
        },
      },
      {
        heading: "Det tag, der skåner lænden",
        paragraphs: [
          "Sid rank på sædet. Stræk benene uden at låse knæene hårdt. Læn overkroppen en smule tilbage, når benene er næsten strakte, og træk så hænderne ind. Armene fører ikke. De kommer med.",
          "Tilbage er den modsatte rækkefølge: arme ud, krop med, knæ bøjer. Et tag, der starter med et ryk i armene, ender i lænden. Sænk modstanden, hvis du ikke kan holde rækkefølgen.",
        ],
      },
      {
        heading: "Hvad du ikke skal gøre",
        paragraphs: [
          "Ikke dagligt de første fire uger. Ikke med en rem så stram, at du holder vejret. Ikke som erstatning for at få en ryg vurderet, hvis smerten var der, før du satte dig.",
          "Kalorietallet på displayet er et estimat. Vil du have et andet estimat ved siden af, så brug kalorieberegneren på siden — og behandl begge som vejledende.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvor ofte skal en begynder ro?",
        answer:
          "Tre gange om ugen i dette program, med en fridag imellem. Ikke hver dag de første fire uger.",
      },
      {
        question: "Gør det ondt i lænden?",
        answer:
          "Almindelig træthed i ben og ryg kan forekomme. Skarp smerte er stop. Tjek at taget starter med benene. Fortsætter smerten, så få den set på.",
      },
      {
        question: "Virker programmet på vand og magnet?",
        answer:
          "Ja. Minutterne er de samme. Følelsen er forskellig. Hold teknikken, og lad være med at jagte det tal, naboens Concept2 viser.",
      },
      {
        question: "Kan jeg gøre passene længere?",
        answer:
          "Ikke i uge 1. Hvis uge 4 føles let, så gentag den, før du finder på en time. Teknikken ryger, når du er for træt.",
      },
      {
        question: "Er det et vægttabsprogram?",
        answer:
          "Nej. Det er fire uger, der skal gøre roning til noget, du kan gentage. Kost og søvn ligger uden for guiden.",
      },
    ],
    relatedSlugs: [
      "bedste-romaskine-til-begyndere-2026",
      "bedste-romaskine-2026",
      "rens-vandtanken-paa-romaskine-2026",
      "bedste-stoejsvag-romaskine-2026",
      "concept2-model-d-vs-masterfit-170-2026",
      "masterfit-170-romaskine-2026",
    ],
  },
  {
    slug: "20-minutters-hiit-til-airbike-2026",
    title: "20-minutters HIIT til airbike",
    excerpt:
      "Et konkret 20-minutters pas: opvarmning, ti intervaller og nedkøling. Airbike larmer — planlæg tidspunktet.",
    metaDescription:
      "20-minutters HIIT til airbike. Intervaller med opvarmning og nedkøling, plus støj-forbehold. Ikke medicinsk rådgivning.",
    categorySlug: "motionscykel",
    recommendationsHeading: "Airbikes passet er bygget til",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    intro:
      "Tyve minutter er nok på en airbike, fordi vindmodstanden stiger, når du træder hårdere. Passet er 4 minutter let, ti gange 40 sekunder hårdt og 20 sekunder let, og 4 minutter ned. Det er til hus, kælder eller dagtimer. En airbike klokken 22 i en lejlighed er et naboproblem, ikke et træningsproblem. Maskinerne står i Bedste airbike 2026.",
    criteria: [
      {
        title: "40/20 er arbejdet",
        description:
          "40 sekunder, hvor du ikke kan småsnakke. 20 sekunder, hvor du trækker vejret og holder kadencen i gang. Ti runder. Ikke tyve, fordi du følte dig tapper den første.",
      },
      {
        title: "Arme og ben sammen",
        description:
          "Skub og træk i armene i samme rytme som benene. En airbike, du kun træder, er en dårlig kondicykel. En airbike, du kun hiver i, er ondt i skuldrene.",
      },
      {
        title: "Støj er en del af valget",
        description:
          "Viften larmer. Bor du i etagebyggeri, så læg passet midt på dagen, eller lad være. Find din maskine på hjemme-gym-siden frasorterer airbike, når stilhed er et krav.",
      },
      {
        title: "Ét pas er ikke en uge",
        description:
          "To eller tre af de her pas om ugen er meget. Læg dem ikke oven i et andet hårdt pas samme dag de første uger. Ømhed i ben og skuldre er forventeligt. Brystsmerter er stop og hjælp.",
      },
      {
        title: "Ikke for alle",
        description:
          "Nyt i træning, højt blodtryk, eller en skulder der allerede er irriteret: start roligere end 40 sekunder all-out, eller vælg en magnetcykel. Dette er ikke en lægelig anvisning.",
      },
    ],
    products: [
      {
        id: "a1000",
        name: "Odin A1000 Airbike",
        badge: "Til det her pas",
        summary:
          "Allround-airbiken, passet er skrevet til. Vindmodstand nok til at de 40 sekunder er ærlige.",
        rating: 4.8,
        pros: ["Midrange til hjemmet", "Bygget til intervaller"],
        cons: ["Støjer", "Ikke til lejlighed om aftenen"],
        specs: [
          { label: "Type", value: "Airbike" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:12006",
      },
      {
        id: "a800",
        name: "Odin A800 Airbike",
        badge: "Samme pas, lavere pris",
        summary:
          "Minutterne er de samme. A800 er indgangen, hvis du vil prøve formatet, før du køber A1000.",
        rating: 4.3,
        pros: ["Lavere pris", "Samme interval-idé"],
        cons: ["Mindre maskine", "Støjer også"],
        specs: [
          { label: "Type", value: "Airbike" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:15467",
      },
      {
        id: "assault",
        name: "Assault Fitness AssaultBike Classic",
        badge: "Hvis det er referencen",
        summary:
          "Samme 20 minutter på den klassiske Assault, hvis du allerede ved, at airbike er din kondition.",
        rating: 4.4,
        pros: ["Kendt HIIT-følelse", "Til hårde pas"],
        cons: ["Dyrere", "Lige så højlydt"],
        specs: [
          { label: "Type", value: "Assault Bike" },
          { label: "Partner", value: "Fitnessengros.dk" },
        ],
        feedProductId: "Fitnessengros.dk:LCASSAIRBIKE",
      },
    ],
    howToChoose:
      "Kør passet nedenfor, hvis du er vant til at blive forpustet, og rummet tåler lyden. To–tre gange om ugen er nok. Lejlighed og aften: lad være, og se Bedste motionscykel 2026. Maskine: Bedste airbike 2026.",
    howToSteps: [
      {
        name: "4 minutter let",
        text: "Træd og træk i et tempo, hvor du kan tale. Sædet skal være sat, så benet næsten strækkes i bunden uden at hoften vipper.",
      },
      {
        name: "10 runder af 40 sekunder hårdt og 20 sekunder let",
        text: "De 40 sekunder er hårde, ikke en sprint du dør i runde to. De 20 sekunder er lette, men du stopper ikke helt. Tæl runderne. Stop ved ti.",
      },
      {
        name: "4 minutter ned",
        text: "Let tempo, indtil pulsen er faldet, og du kan tale i sætninger. Stig af, før du er svimmel. Drik vand.",
      },
    ],
    learningSections: [
      {
        heading: "Passet på et ur",
        paragraphs: [
          "Minut 0–4: let. Minut 4–14: ti runder, 40 sekunder på og 20 sekunder af. Minut 14–18 er bufferen, hvis du tæller langsomt, og minut 16–20 er nedkøling, hvis uret passer. Hold dig til 20 minutter den første måned.",
          "Et køkkenur er nok. Airbikens display må gerne vise tid. Du behøver ikke en app for at tælle til ti.",
        ],
      },
      {
        heading: "Hvem der skal gøre intervallerne kortere",
        paragraphs: [
          "Er du ny, så kør 20 sekunder hårdt og 40 sekunder let i de samme ti runder. Formen er den samme. Dosis er lavere. Byg op over et par uger, før du bytter tallene om.",
          "Svimmelhed, brystsmerter eller en skulder der stikker: stop. Passet er kondition for raske mennesker, ikke en test af hvor tæt du kan komme på at blive dårlig.",
        ],
      },
      {
        heading: "Støj og naboer",
        paragraphs: [
          "Sæt maskinen på et underlag, og læg ikke passet oven på nogen, der sover. Underlag under træningsmaskiner i lejligheden hjælper på vibration. Det fjerner ikke viften.",
          "Er stilhed et krav, så er airbike det forkerte redskab. Byggeren på Find din maskine bytter den ud, når du svarer lejlighed.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvor langt er et HIIT-pas på airbike?",
        answer:
          "20 minutter i denne guide: 4 minutter let, ti gange 40/20, og nedkøling. Mere er ikke bedre de første uger.",
      },
      {
        question: "Hvor ofte?",
        answer:
          "To eller tre gange om ugen, ikke hver dag, og ikke oven i et andet all-out-pas samme dag.",
      },
      {
        question: "Kan jeg køre det i en lejlighed?",
        answer:
          "Kun hvis naboerne kan tåle viften, og kun på et tidspunkt der er høfligt. Om aftenen er svaret oftest nej.",
      },
      {
        question: "Hvad hvis jeg er begynder?",
        answer:
          "Byt om på intervallerne: 20 sekunder hårdt og 40 sekunder let. Eller vælg en stille cykel, indtil du er tryg ved at blive forpustet.",
      },
      {
        question: "Erstatter det styrketræning?",
        answer:
          "Nej. Det er kondition. Ben og skuldre bliver trætte. Det bygger ikke et styrkeprogram.",
      },
    ],
    relatedSlugs: [
      "bedste-airbike-2026",
      "odin-a1000-airbike-2026",
      "airbike-eller-romaskine-vaegttab-2026",
      "underlag-under-traeningsmaskiner-lejlighed-2026",
      "bedste-motionscykel-2026",
    ],
  },
  {
    slug: "underlag-under-traeningsmaskiner-lejlighed-2026",
    title: "Underlag under træningsmaskiner i lejligheden",
    excerpt:
      "Måtte under løbebånd, romaskine og cykel: hvad der dæmper vibration mod underboen, og hvad der kun redder lakken.",
    metaDescription:
      "Underlag under træningsmaskiner i lejligheden 2026. Vibrationsdæmpning til løbebånd, romaskine og cykel — med live priser. Ikke et gulv til vægtstang.",
    categorySlug: "tilbehoer",
    alsoCategorySlugs: ["loebebaand", "romaskine", "motionscykel", "crosstrainer"],
    recommendationsHeading: "Underlag til maskiner",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    intro:
      "I en lejlighed er det etageadskillelsen, der bærer lyden. Motoren kan være stille, og underboen hører alligevel skridtene. En måtte under maskinen tager en del af vibrationen og redder gulvet. Den gør ikke et løbebånd lydløst, og den er ikke det gulv, du dropper en vægtstang på. Tungt gummigulv til jern står i Bedste træningsmåtte til gulvbeskyttelse / home gym 2026. Sjip og den tynde pad-måtte som del af et tov-køb står i Bedste sjippetov og træningsmåtte til lejligheden. Her er valget under selve maskinen.",
    criteria: [
      {
        title: "Dæk fødderne, ikke hele stuen",
        description:
          "Måtten skal være længere og bredere end maskinens fodaftryk, så den ikke vandrer ud over kanten, når du træder. En flise på 1×1 meter er for lille under et løbebånd. Den kan være nok under en cykel, hvis du lægger flere.",
      },
      {
        title: "Tykkelse mod vibration, ikke mod ridser",
        description:
          "0,6 cm PVC beskytter lakken og tager lidt af et gåbånd. 25 mm gummi tager mere af skridt og en romaskines skinne. Jo tyndere, jo mere er det gulvbeskyttelse. Jo tykkere, jo mere er det underboen.",
      },
      {
        title: "Maskinen må ikke stå og gynge",
        description:
          "Et for blødt lag under et løbebånd eller en cykel får rammen til at vandre og belaster samlingerne. Gummi der er fast under fødderne slår en madras. Mærk efter: maskinen skal stå stille, når du træder op.",
      },
      {
        title: "Tidspunkt slår måtte",
        description:
          "En måtte dæmper. Den fjerner ikke løb klokken 22. Gåbånd og magnetcykel er stadig de stille valg. Airbike og ægte løb er stadig høje, uanset gummi.",
      },
      {
        title: "Ikke en drop-zone",
        description:
          "Denne guide er til maskiner der står. Vægtstang, bumper plates og kettlebells der lander, hører til i fitnessgulv-guiden. En cykelmåtte under et rack er den forkerte tykkelse.",
      },
    ],
    products: [
      {
        id: "titan-mat",
        name: "Titan Life Floor Guard Mat",
        badge: "Under cykel og crosstrainer",
        summary:
          "Måtten til et cykel-fodaftryk. Den tager vibrationen fra en kondicykel eller crosstrainer og beskytter laminat. Den er ikke et løbebåndsgulv alene.",
        rating: 4.4,
        pros: [
          "Passer til cykel og crosstrainer",
          "Dæmper strukturel støj",
          "Beskytter gulvet",
        ],
        cons: [
          "For lille under et løbebånd",
          "Ikke til drop",
        ],
        specs: [
          { label: "Job", value: "Cykel / crosstrainer" },
          { label: "Partner", value: "HomeX.dk" },
        ],
        feedProductId: "HomeX.dk:3187",
      },
      {
        id: "pvc-pad",
        name: "Gulvbeskyttelsesmåtte 200×90×0,6 cm",
        badge: "Under gåbånd",
        summary:
          "Ét stykke i walking pad-format. Den beskytter gulvet og tager statisk elektricitet. 6 mm er ærligt: den dæmper mindre end 25 mm gummi.",
        rating: 4.3,
        pros: ["200×90 cm i ét stykke", "Til walking pad", "Let at lægge"],
        cons: ["Tynd mod løb", "Beskytter lakken mere end underboen"],
        specs: [
          { label: "Mål", value: "200×90×0,6 cm" },
          { label: "Partner", value: "Billig-fitness.dk" },
        ],
        feedProductId: "Billig-fitness.dk:55961226051970",
      },
      {
        id: "nf-25",
        name: "Nordic Fighter Floor Guards 25 mm",
        badge: "Mere dæmpning under maskinen",
        summary:
          "25 mm gummi, når gåbåndsmåtten er for tynd: under en romaskines skinne eller løbebåndets fødder. Køb fliser nok til hele fodaftrykket. Én flise er 1×1 meter.",
        rating: 4.7,
        pros: ["25 mm", "Kan bygges ud", "Tager mere stød end PVC"],
        cons: ["Én flise dækker ikke et bånd", "Tungere end en rullemåtte"],
        specs: [
          { label: "Tykkelse", value: "25 mm" },
          { label: "Mål", value: "1×1 m pr. flise" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:5136",
      },
      {
        id: "odin-8",
        name: "Odin Floor Guards Fitnessgulv (8 stk. / 2,88 m²)",
        badge: "Når zonen er større",
        summary:
          "Næsten 3 m² i 10 mm, hvis både cykel og et hjørne med gulvarbejde skal stå på samme flade. Tyndere end 25 mm. Bedre end bar laminat.",
        rating: 4.5,
        pros: ["2,88 m² fra start", "Udvidbar", "Stabilt under udstyr"],
        cons: ["10 mm dæmper mindre end 25 mm", "Ikke en madras under løb"],
        specs: [
          { label: "Tykkelse", value: "10 mm" },
          { label: "Dækning", value: "Ca. 2,88 m²" },
          { label: "Partner", value: "Apuls.dk" },
        ],
        feedProductId: "Apuls.dk:5084",
      },
    ],
    howToChoose:
      "Cykel eller crosstrainer: Titan Life Floor Guard Mat. Kun et gåbånd: 200×90 cm PVC, og accepter at den er tynd. Romaskine eller løbebånd, hvor underboen er sagen: Nordic Fighter 25 mm, nok fliser til fødderne. En større zone: Odin 8-pak, og læg 25 mm der, hvor skridtene lander, hvis 10 mm ikke rækker. Drop og vægtstang: Bedste træningsmåtte til gulvbeskyttelse / home gym 2026. Shop via “Se pris”.",
    learningSections: [
      {
        heading: "Hvad underboen faktisk hører",
        paragraphs: [
          "Tre lag: motoren i rummet, slaget fra foden, og vibrationen i betonen. Måtten rammer det tredje. Den gør ikke motoren stille, og den gør ikke en airbike høflig.",
          "Magnetcykel og gåbånd plus en ordentlig måtte er det, lejligheden kan bære. Løb og airbike kræver et tidspunkt, ikke kun gummi. Se Bedste støjsvage træningsmaskiner til lejligheden.",
        ],
        comparison: {
          caption: "Underlag efter maskine",
          rowHeaderLabel: "Maskine",
          columns: ["Start med", "Hvis underboen stadig hører det"],
          rows: [
            {
              label: "Cykel / crosstrainer",
              cells: ["Titan Life-måtte", "Flere 25 mm-fliser under fødderne"],
            },
            {
              label: "Gåbånd",
              cells: ["200×90 cm PVC", "25 mm under fødderne, hvis PVC er for tynd"],
            },
            {
              label: "Romaskine",
              cells: ["25 mm under skinne og fødder", "Træn tidligere, ikke hårdere"],
            },
            {
              label: "Løbebånd",
              cells: ["25 mm under hele fodaftrykket", "Gå i stedet for at løbe, eller skift tidspunkt"],
            },
          ],
        },
      },
      {
        heading: "Sådan lægger du det",
        paragraphs: [
          "Gulvet skal være plant og tørt. Skub måtten ind under maskinen, før du stiller den, hvis du kan. En maskine der står halvt på måtten og halvt på gulvet, vipper.",
          "Tør sved af. Gummi på laminat kan mærke fugt. Rul ikke en tyk måtte sammen og stil maskinen på kanten.",
        ],
      },
      {
        heading: "Det, guiden ikke dækker",
        paragraphs: [
          "Vægtstang, rack og drops: Bedste træningsmåtte til gulvbeskyttelse / home gym 2026. Sjippetov: Bedste sjippetov og træningsmåtte til lejligheden. Selve maskinvalget, når støj er et hårdt krav: Find din maskine.",
        ],
      },
    ],
    faqs: [
      {
        question: "Fjerner en måtte støjen fra et løbebånd?",
        answer:
          "Den dæmper vibrationen ned i etagen. Den fjerner ikke lyden i rummet, og den gør ikke løb klokken 22 stille. Tykkere gummi dæmper mere end 6 mm PVC.",
      },
      {
        question: "Hvad skal jeg lægge under en romaskine?",
        answer:
          "Noget der dækker skinne og fødder. 25 mm gummi tager mere end en tynd yogamåtte. Sædet på skinnen larmer stadig lidt.",
      },
      {
        question: "Er en yogamåtte nok under en cykel?",
        answer:
          "Den beskytter lidt mod ridser. Den dæmper dårligt. En maskinmåtte i cykel-størrelse er det, der mærkes under dig.",
      },
      {
        question: "Kan jeg bruge det samme under en vægtstang?",
        answer:
          "Nej. Drop og stang kræver fitnessgulv, der er bygget til punktbelastning. Se Bedste træningsmåtte til gulvbeskyttelse / home gym 2026.",
      },
      {
        question: "Hvor stor skal måtten være?",
        answer:
          "Større end maskinens fodaftryk, så fødderne ikke står på kanten. Et løbebånd kræver mere end én 1×1-meter-flise.",
      },
    ],
    relatedSlugs: [
      "hjemmetraening-i-lejlighed-2026",
      "plads-til-hjemmegym-2026",
      "bedste-traeningsmaatte-gulvbeskyttelse-home-gym-2026",
      "bedste-sjippetov-traeningsmaatte-lejlighed-2026",
      "bedste-stoejsvage-traeningsmaskiner-lejlighed-2026",
      "saadan-smoerer-du-loebebaandet-2026",
      "bedste-loebebaand-2026",
      "bedste-romaskine-2026",
    ],
  },
];
