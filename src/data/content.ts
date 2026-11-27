export interface GuideStep {
  number: string;
  id: 'widget' | 'split-day' | 'nutrition' | 'measurements';
  title: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  artVariant: 'forest-path' | 'urban-rhythm' | 'offline-coast';
  paragraphs: string[];
  featured: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BENEFITS_ITEMS = [
  'Pasīvs soļu skaitītājs',
  'Darbojas bezsaistē',
  'Bez reklāmām un kontiem',
  'Automātiska pusnakts atjaunošana',
] as const;

export const GUIDE_STEPS: GuideStep[] = [
  {
    number: '01',
    id: 'widget',
    title: '1. Uzstādi logrīku',
    description:
      'Pievieno Trittt logrīku tālruņa sākumekrānam. Dienas soļu skaits ir redzams vienā acu uzmetienā — bez liekas lietotnes virināšanas vai paziņojumiem.',
  },
  {
    number: '02',
    id: 'split-day',
    title: '2. Sadali dienu posmos',
    description:
      'Nav jāstaigā divas stundas no vietas. Trīs mierīgas 15–25 minūšu pastaigas — no rīta, pusdienlaikā un vakarā — viegli sakrāj 8 000 līdz 10 000 soļu.',
  },
  {
    number: '03',
    id: 'nutrition',
    title: '3. Apvieno ar sabalansētu uzturu',
    description:
      'Staigāšana palielina dienas enerģijas patēriņu, neizraisot bada lēkmes kā pārmērīgs kardio. Neliels, stabils kaloriju deficīts dod noturīgu tauku zudumu.',
  },
  {
    number: '04',
    id: 'measurements',
    title: '4. Seko līdzi mērījumiem',
    description:
      'Reizi nedēļā ieraksti svaru un apkārtmērus iebūvētajā U.S. Navy kalkulatorā. Salīdzini mēneša tendenci, nevis vienas dienas svārstības.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'klusas-pastaigas-disciplina',
    title: 'Kāpēc vienkārša staigāšana strādā labāk par īslaicīgiem treniņu uzrāvieniem',
    date: '2026. gada 14. novembris',
    readTime: '4 min lasījums',
    excerpt:
      'Lielākā daļa ambiciozu treniņu plānu apstājas trešajā nedēļā. Ikdienas pastaiga neprasa atjaunošanās dienas, zāles abonementu vai īpašu noskaņojumu — tikai iziet pa durvīm.',
    artVariant: 'forest-path',
    featured: true,
    paragraphs: [
      'Cilvēka ķermenis ir radīts zemas intensitātes, regulārai kustībai. Kad sākam pārāk strauji ar smagiem treniņiem piecas reizes nedēļā, nogurums un paaugstināta apetīte bieži izjauc sākotnējo apņēmību.',
      'Mierīga staigāšana darbojas citādi: tā maigi paaugstina ikdienas NEAT (ne-treniņu aktivitātes termoģenēzi), uzlabo glikozes izmantošanu pēc ēdienreizēm un nepārslogo centrālo nervu sistēmu.',
      'Trittt neuzstāda skaļus izaicinājumus. Tas vienkārši parāda faktisko dienas bilanci un ļauj redzēt, kā 20 minūtes katru rītu gada griezumā pārvēršas simtos nostaigātu kilometru.',
    ],
  },
  {
    id: 'tauku-procents-vs-svars',
    title: 'Svars uz svariem melo: kā U.S. Navy metode parāda reālo tauku zudumu',
    date: '2026. gada 2. novembris',
    readTime: '5 min lasījums',
    excerpt:
      'Ūdens aizture, sāls un miega ilgums var mainīt ķermeņa svaru par 1,5 kg vienas diennakts laikā. Vidukļa un kakla mērījumi atklāj patieso ķermeņa kompozīcijas virzienu.',
    artVariant: 'urban-rhythm',
    featured: true,
    paragraphs: [
      'Ikdienas svēršanās bez konteksta bieži rada maldīgu iespaidu, ka progress ir apstājies. Pat stabilā kaloriju deficītā svars mēdz stāvēt uz vietas vairākas dienas un tad pēkšņi nokrist.',
      'ASV Jūras spēku (U.S. Navy) antropometriskā formula izmanto augumu, kakla un vidukļa (sievietēm arī gurnu) apkārtmēru. Tā ir vienkārša, atkārtojama mājas apstākļos un neprasa dārgas viedās svaru ierīces.',
      'Apvienojot iknedēļas mērījumus Trittt lietotnē ar konsekventu soļu vēsturi, tu redzi skaidru kopsakarību starp ikdienas kustību un ķermeņa tauku īpatsvara samazināšanos.',
    ],
  },
  {
    id: 'bezsaistes-privata-lietotne',
    title: 'Lietotne bez konta, mākoņa un trokšņa: kāpēc taviem soļiem jāpaliek tavā tālrunī',
    date: '2026. gada 19. oktobris',
    readTime: '3 min lasījums',
    excerpt:
      'Lai saskaitītu, cik soļus šodien nostaigāji, nav vajadzīga reģistrācija ar e-pastu, GPS izsekošana vai ikmēneša maksa. Digitāls rīks var būt kluss un cienīt tavu uzmanību.',
    artVariant: 'offline-coast',
    featured: true,
    paragraphs: [
      'Daudzas veselības lietotnes sākās kā vienkārši rīki, bet pakāpeniski pārvērtās sociālajos tīklos ar reklāmām, spēļošanas paziņojumiem un obligātiem lietotāju profiliem.',
      'Trittt ir veidots pēc pretēja principa: aparatūras pedometra sensors darbojas tieši tavā Android ierīcē, un visa vairāku gadu vēsture tiek glabāta lokālā datubāzē bez interneta savienojuma.',
      'Kad lietotne neprasa tavu uzmanību ar sarkaniem punktiem un atgādinājumiem, pastaiga atkal kļūst par mierīgu laiku sev.',
    ],
  },
  {
    id: 'vakara-pastaiga-pec-vakarinaam',
    title: '15 minūtes pēc vakariņām: mazākais ieradums ar lielāko atdevi',
    date: '2026. gada 6. oktobris',
    readTime: '4 min lasījums',
    excerpt:
      'Īsa pastaiga 10–20 minūtes pēc dienas pēdējās ēdienreizes palīdz gremošanai, izlīdzina vakara enerģiju un atvieglo aizmigšanu bez piepūles.',
    artVariant: 'forest-path',
    featured: false,
    paragraphs: [
      'Pat tad, ja diena bijusi pie datora un šķiet, ka spēka vairs nav, 15 minūšu aplis pa kvartālu vai parku neprasa sporta tērpu.',
      'Šāds īss rituāls pievieno ap 1 500–2 000 soļu dienā — tas ir vairāk nekā pusmiljons soļu gadā tikai no vienas nelielas vakara izvēles.',
    ],
  },
  {
    id: 'ziemas-pastaigas-latvija',
    title: 'Kā neapstāties novembrī un ziemā: apģērbs, apavi un ritms Latvijā',
    date: '2026. gada 24. septembris',
    readTime: '5 min lasījums',
    excerpt:
      'Slapjdraņķis un īsās dienas ir galvenais pārbaudījums ikdienas soļu ritmam. Praktiski slāņošanas un maršruta padomi, lai "Ejam." turpinātos visu gadu.',
    artVariant: 'offline-coast',
    featured: false,
    paragraphs: [
      'Latvijas rudenī un ziemā izšķirošais nav gribasspēks, bet gatavība — sausi, mitrumizturīgi apavi pie durvīm un vienkāršs apgaismots loks tuvākajā apkārtnē.',
      'Samazinot berzi pirms iziešanas, pastaiga kļūst par automātisku dienas daļu jebkuros laikapstākļos.',
    ],
  },
];

export const APP_BULLETS = [
  'Minimālistisks sākumekrāna logrīks ar dienas soļiem un progresu',
  'Vairāku gadu lokālā soļu vēsture pa dienām, mēnešiem un gadiem',
  'Pastaigas foto kartīte sociālajai kopīgošanai ar tīru teksta pārklājumu',
  'U.S. Navy ķermeņa tauku procenta un svara mērījumu kalkulators',
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'apk-install',
    question: 'Kā instalēt Trittt Android APK failu savā tālrunī?',
    answer:
      'Lejupielādē trittt-v1.0.apk failu un atver to tālruņa paziņojumos vai failu pārvaldniekā. Ja Android prasa atļauju instalēt lietotnes no šī pārlūka ("Instalēt nezināmas lietotnes"), vienreiz apstiprini to iestatījumos — pēc tam instalācija aizņem dažas sekundes.',
  },
  {
    id: 'battery',
    question: 'Vai pasīvais soļu skaitītājs ātri izlādē akumulatoru?',
    answer:
      'Nē. Trittt izmanto Android tālrunī iebūvēto aparatūras soļu sensoru (Hardware Step Counter), nevis GPS vai nepārtrauktu fona izsekošanu. Akumulatora patēriņš parasti ir mazāks par 1% diennaktī.',
  },
  {
    id: 'offline',
    question: 'Vai lietotne skaita soļus arī tad, ja nav interneta vai mobilie dati ir izslēgti?',
    answer:
      'Jā, Trittt darbojas pilnībā bezsaistē. Gan soļu uzskaite, gan pusnakts automātiskā atjaunošana, gan svara un ķermeņa tauku aprēķini strādā bez Wi-Fi un bez mobilajiem datiem.',
  },
  {
    id: 'privacy',
    question: 'Kur tiek glabāti mani dati un vai nepieciešams izveidot kontu?',
    answer:
      'Konts nav nepieciešams, un mēs neprasām e-pastu vai vārdu. Visa tava soļu vēsture un ķermeņa mērījumi paliek tikai tava tālruņa iekšējā atmiņā — bez serveriem, bez analītikas izsekotājiem un bez reklāmām.',
  },
  {
    id: 'widget',
    question: 'Kā pievienot Trittt soļu logrīku sākumekrānam?',
    answer:
      'Pēc lietotnes atvēršanas un fiziskās aktivitātes sensora atļaujas apstiprināšanas, nospied un paturi brīvu vietu Android sākumekrānā, izvēlies "Logrīki" (Widgets), atrodi Trittt un pārvelc to vēlamajā ekrāna vietā.',
  },
];

export const ABOUT_EXTENDED_PARAGRAPHS = [
  'Trittt tapa kā personīgs rīks ikdienas pastaigām — ar vienkāršu mērķi: precīzi zināt dienas soļu skaitu un ķermeņa mērījumu virzienu, nesaskaroties ar abonementiem, paziņojumu troksni vai datu vākšanu.',
  'Kivi putns mūsu simbolā nav nejaušība. Tas nelido, bet stabili, pacietīgi un klusībā staigā pa meža zemi. Tieši tāda ir ilgtspējīga veselības disciplīna — bez trokšņa, soli pa solim.',
  'Lietotne tiek izstrādāta neatkarīgi, bez investoru spiediena pārvērst lietotāju par produktu. Tu lejupielādē APK, pievieno logrīku un ej savā tempā.',
];
