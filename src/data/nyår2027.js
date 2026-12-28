// Dynamisk import av alla bilder från ../img-mappen
const importAllImages = (r) => {
    let images = {};
    r.keys().map((item) => { images[item.replace('./', '')] = r(item); });
    return images;
  };
  
  // Ladda alla bilder från img-mappen
  const images = importAllImages(require.context('../images/nyår2027', true, /\.(avif|jpeg|png|jpg|svg|WEBP|webp)$/));
  
//EXEMPEL
//   {
//     id: 1,
//     level: 100,
//     question: "Detta är Sveriges huvudstad.",
//     answer: "Vad är Stockholm",
//     image: images["stockholm.jpg"], (Valfritt)
//     imageSource: "Bild från Kulturcenter.se" (Valfritt)
// }

export default [
 
    {
        label: "Nyår 2027",
        category: "Årets toner",
        questions: [
            {
                id: 1,
                level: 100,
                question: "Trots förstaplatsen på Spotifys Topp-50 fick Jacubs <i>Jag vet, du är inte min</i> inte vara med på Sverigetopplistan – allt på grund av detta.",
                answer: "Vad är AI (AI-skapande/ej mänslig röst etc.)?",
                image: images["jacub.avif"],
                imageSource: "Image from Spotify"
            },
            {
                id: 2,
                level: 200,
                question: "Denna låt toppade Spotifys topplista över mest spelade låt 2026. Den släpptes ursprungligen 2022 och fick en ny, enorm våg i samband med <i>Stranger Things</i>.",
                answer: "Vad är <i>End of Beginning</i> (Djo)?",
                image: images["eob.png"],
                imageSource: "Image from Wikipedia"
            },
            {
                id: 3,
                level: 300,
                question: "Den här amerikanska popstjärnan grundade välgörenhetsfestivalen <i>Daisy Chain Fields</i> med enbart kvinnliga artister.",
                answer: "Vem är Olivia Rodrigo?",
                image: images["dcf.jpg"],
                imageSource: "Image from INQUIRER.net"
            },
            {
                id: 4,
                level: 400,
                question: "Madonna, Shakira, Justin Bieber och den här popgruppen delade på huvudnumret under halvtidsshowen i fotbolls-VM 2026.",
                answer: "Vilka är BTS?",
                image: images["bts.jpeg"],
                imageSource: "Image from Instagram BTS official"
            },
            {
                id: 5,
                level: 500,
                question: "Zara Larsson startade en 12 dagar lång TikTok-utmaning där hon dansade till <i>Midnight Sun</i> varje dag tills konserten i den här staden sålde slut.",
                answer: "Vad är Bangkok?",
                image: images["zara-tt-trend.jpeg"],
                imageSource: "Image from TikTok Zara Larsson official"
            },
        ],
    },
    { category: "Svenska 2.0",
        questions: [
            {
                id: 21,
                level: 100,
                question: "Lurviga larver vars hårstrån kan orsaka allergiska reaktioner, klåda, smärtsamma nässelutslag och andnöd hos människor. I Danmark blev ekprocessionspinnarlarven – i folkmun kallad <i>detta</i> – något av en sommarplåga.",
                answer: "Vad är <i>helveteslarv</i>?",
                image: images["helveteslarv.jpeg"],
                imageSource: "Image from Facebook"
            },
            {
                id: 22,
                level: 200,
                question: "svamp som infekterar värddjuret och styr dess agerande fram till döden",
                answer: "Vad är <i>zombiesvamp</i>?",
                image: images["zombiesvamp.webp"],
                imageSource: "Image from PressReader"
            },
            {
                id: 23,
                level: 300,
                question: "om matutbud där det saknas animaliska alternativ",
                answer: "Vad är <i>tvångsvegetarisk</i>?",
                image: images["tvångsvegetarisk.jpeg"],
                imageSource: "Image from Facebook"
            },
            {
                id: 24,
                level: 400,
                question: "upplevd skillnad i utstrålning mellan två personer som är i en parrelation",
                answer: "Vad är <i>swag-gap</i>?",
                image: images["swag-gap.jpeg"],
                imageSource: "Image from Instagram"
            },
            {
                id: 25,
                level: 500,
                question: "överglänsa, utklassa<br>Precis som vi vill vara bäst på pingis och höjdhopp borde vi vilja vara bäst på film, bäst på litteratur, bäst på konst. I alla fall bättre än Norge, kan man tycka, nu när de just ... oss i fotboll.",
                answer: "Vad är <i>mogga</i>?",
                image: images["mogga.png"],
                imageSource: "Image from vadbetyderdet.se"
            },
        
        ],
    },
    {
        category: "På vita duken",
        questions: [
            {
                id: 11,
                level: 100,
                question: "Denna avslutande delen i ökentrilogi hade premiär på svenska biografer samma dag som <i>Avengers: Doomsday</i>.",
                answer: "Vad är <i>Dune: Part Three</i>?",
                image: images["dune.jpg"],
                imageSource: "Image from IMDB"
            },
            {
                id: 12,
                level: 200,
                question: "Tjugo år efter originalet återförenades Meryl Streep, Anne Hathaway och Emily Blunt i denna uppföljaren.",
                answer: "Vad är <i>Djävulen bär Prada 2</i> (<i>The Devil Wears Prada 2</i>)?",
                image: images["dwp.jpg"],
                imageSource: "Image from IMDB"
            },
            {
                id: 13,
                level: 300,
                question: "Denna Christopher Nolan-filmen skrev filmhistoria som den första långfilmen någonsin som spelades in helt från start till mål med 70 mm IMAX-kameror.",
                answer: "Vad är <i>The Odyssey</i>?",
                image: images["odyssey.jpg"],
                imageSource: "Image from IMDB"
            },
            {
                id: 14,
                level: 400,
                question: "Under 2026 kammade den här svenske kompositören hem både Oscar, Golden Globe, BAFTA och två Grammys för musiken till <i>Sinners</i>.",
                answer: "Vem är Ludwig Göransson?",
                image: images["ludwig.webp"],
                imageSource: "Image from Nyheter24"
            },
            {
                id: 15,
                level: 500,
                question: "Vid Oscarsgalan tog detta amerikanska kriminaldrama hem sex priser, inklusive Bästa film.",
                answer: "Vad är <i>One Battle After Another</i>?",
                image: images["obaa.jpg"],
                imageSource: "Image from IMDB"
            },
        ],
    },
    {
        category: "What the Trump?!",
        questions: [
            {
                id: 16,
                level: 100,
                question: "Efter att Vita huset använt låten <i>Midnight Sun</i> i en TikTok-video om ICE slog denna svenska popstjärnan tillbaka med orden '<i>You guys are such fucking losers</i>'.",
                answer: "Vem är Zara Larsson?",
                image: images["zl-ice.jpeg"],
                imageSource: "Image from Instagram headquartersnewsroom"
            },
            {
                id: 17,
                level: 200,
                question: "Med orden <i>'Open The Fuckin Strait, You Crazy Bastards</i>' på Truth Social krävde Donald Trump att Iran skulle öppna detta.",
                answer: "Vad är Hormuzsundet?",
                image: images["dt-hormuzsundet.jpeg"],
                imageSource: "Image from Truth Social"
            },
            {
                id: 18,
                level: 300,
                question: "När Vita huset använde låten <i>Bye</i> i en TikTok-video om ICE kommenterade den här amerikanska artisten: '<i>Please do not use my music in relation to this barbaric, inhumane, heinous nonsense'</i>.",
                answer: "Vem är Ariana Grande?",
                image: images["ag-ice.jpeg"],
                imageSource: "Image from X"
            },
            {
                id: 19,
                level: 400,
                question: "Donald Trump uppmanade sina anhängare att bojkotta denna amerikanske rocklegendaren och skrev att han <i>'looks like a dried up prune who has suffered greatly from the work of a really bad plastic surgeon'</i>.",
                answer: "Vem är Bruce Springsteen?",
                image: images["spingsteen.jpeg"],
                imageSource: "Image from Facebook USA TODAY"
            },
            {
                id: 20,
                level: 500,
                question: "Inför halloween fick Vita huset kritik på plattformen X för en bild med texten '<i>Spooky szn is here</i>', där denna typ av huvudbonad hade karvats ut i en pumpa.",
                answer: "Vad är en sombrero?",
                image: images["sombrero.jpeg"],
                imageSource: "Image from X"
            },
        ],
    },
    {
        category: "Årets gott och blandat",
        questions: [
            {
                id: 6,
                level: 100,
                question: "På Coachella satt denna popstjärnan på en pall med en laptop och sjöng med till gamla YouTube-klipp.",
                answer: "Vem är Justin Bieber?",
                image: images["jb.avif"],
                imageSource: "Image from La Tercera" 
            },
            {
                id: 7,
                level: 200,
                question: "Detta nationella förbud gäller i alla Sveriges grundskolor från och med höstterminen 2026.",
                answer: "Vad är mobilförbud?",
                image: images["mobilförbud.jpeg"],
                imageSource: "Image from Facebook group 'Det händer i Ängelholm '"
            },
            {
                id: 8,
                level: 300,
                question: "Cambridge Dictionary utsåg det här engelska ordet (motsatsen till AI) till årets ord 2026.",
                answer: "Vad är 'Human' (mänskig)?",
                image: images["human.jpeg"],
                imageSource: "Image from Cambridge Independent"
            },
            {
                id: 9,
                level: 400,
                question: "Denna rymdfärd av NASA genomföre den första bemannade resan förbi månen sedan Apollo 17 år 1972.",
                answer: "Vad är Artemis II?",
                image: images["artemis.webp"],
                imageSource: "Image from Laurus International School of Science"
            },
            {
                id: 10,
                level: 500,
                question: "Denna uppkopplade byggklossen hamnade på TechRadars lista över 2026 års mest uppmärksammade prylar.",
                answer: "Vad är LEGO Smart Brick?",
                image: images["lego.png"],
                imageSource: "Image from LEGO"
            },
        ],
    },
]