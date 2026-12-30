# Ændringslog

Kort log over ændringer på siden, og hvordan de fortrydes.
Hver ændring er et commit i Git. Fortryd et commit med `git revert <commit>` (laver et nyt commit, der vender ændringen om; intet slettes).

## 2026-12-16 · Menu, billedtæller og tre nye billeder

Branch: `claude/menu-og-billeder`

- **Menu:** "Stald og lade" tilføjet i både computer- og telefonmenuen (mellem Økologi og Muligheder). Sidste punkt hedder nu "Åbent hus" i begge menuer (før "Kontakt" på computer).
- **Billedgalleri på telefon:** tælleren ("1 / 29") tæller nu selv billederne, så den ikke skal rettes, når der kommer billeder til.
- **Nye billeder** (WebP i 640, 960, 1280 og 1500 px, let skærpet efter nedskalering):
  - `img/up-dining-eve-*.webp`: spisepladsen på 1. sal om aftenen
  - `img/up-stue-*.webp`: stuen på 1. sal
  - `img/gaard-laenger-*.webp`: længerne med de røde porte og brostensgården
  - Computer: ny række med to billeder fra 1. sal under Stuehuset; Stald og lade har nu tre billeder i stedet for to.
  - Telefon: alle tre er lagt i billedgalleriet (nu 29 billeder). Lysboksen får dem automatisk.

**Fortryd:** `git revert` på dette commit fjerner det hele igen, både kode og billedfiler.

## 2026-12-16 · Tekst på telefon og ét billede mere

Branch: `claude/mobiltekst-og-gaardfoto`

- **Telefon:** de tre afsnit, der før var skjult på telefoner, vises nu også dér: vejen op til gården (intro), haven (Stuehuset) og huset fra 1916 (Plantegning). Ændringen er at fjerne `.xm{display:none}` i CSS'en.
- **Nyt billede** `img/gaard-port-*.webp` (640, 960, 1280, 1600 px): længen med den røde dobbeltport og brostensgården, beskåret, så skammel og malerbøtte er væk. Ligger i telefongalleriet (nu 30 billeder) og på computer.
- **Stald og lade på computer:** nu to rækker med to billeder: Stalden og Laden, og derunder det nye billede og Gårdspladsen.

**Fortryd:** `git revert` på dette commit. Vil man kun skjule afsnittene igen på telefon, sættes `.xm{display:none}` tilbage i `@media(max-width:760px)`.

## 2026-12-16 · Dato i telefonens bundbjælke og bekræftelse ved tilmelding

Branch: `claude/bundbjaelke-dato`

- **Telefonens bundbjælke:** den højre knap viser nu datoen som fremhævning ("ÅBENT HUS / tir. 29. dec. kl. 10–14") i stedet for "Tilmeld åbent hus". Et tryk fører ned til afsnittet om åbent hus i stedet for at åbne en e-mail.
- **Kontaktafsnittet:** "…info@okohaven.dk, og I modtager en bekræftelse retur." er tilføjet i teksten om tilmelding.
- Dato og klokkeslæt holdes på én linje, så "kl. 10–14" ikke deles ved tankestregen.

**Fortryd:** `git revert` på dette commit.

## 2026-12-16 · Forbehold fjernet fra bunden af siden

Branch: `claude/bundbjaelke-dato`

- Sætningen "Oplysningerne er givet efter bedste overbevisning og indgår ikke i en købsaftale." er fjernet fra sidefoden. Kun "Dronefoto: Den flyvende Svane" står tilbage.

**Fortryd:** `git revert` på dette commit sætter sætningen tilbage.

## 2026-12-17 · Nøgletal: "20 min. til Vejle" i stedet for fordelingen af jorden

Branch: `claude/noegletal-vejle`

- Nøgletallene under introen er nu fire: 28,2 ha · 20 min. til Vejle · 2 etager · 6,1 mio. De to tal "ca. 14 ha eng og natur" og "ca. 14 ha landbrugsjord" er fjernet derfra (fordelingen står stadig i faktatabellen).
- På telefon står de fire tal nu i et 2 × 2-gitter (CSS: kun et ulige sidste tal fylder hele rækken).

**Fortryd:** `git revert` på dette commit.

## 2026-12-17 · Slagleklipper og flytning af billeder

Branch: `claude/maskiner-og-billedflyt`

- **Maskinpark som tilkøb:** "slagleklipper" er tilføjet i listen over maskiner.
- **Rækken med de to billeder af længerne** (rød port og sort sokkel) under Stald og lade er fjernet.
- **Billedet af længerne med den røde port** (`gaard-laenger`) står nu i rækken under plantegningerne, nederst til venstre, hvor det store træ stod.
- **Det store træ** (`big-tree`) står nu sammen med naturbillederne under "Unik natur" (gangbroen og engen), som derfor er tre billeder i stedet for to.
- Billedet med hunden (`gaard-port`) er kun i telefongalleriet nu, så lysboksen på computer har 29 billeder (telefongalleriet har stadig 30).

**Fortryd:** `git revert` på dette commit.

## 2026-12-21 · Dannebrogsvinduer og links om naturen

Branch: `claude/dannebrogsvinduer`

- **Tekst under "Et gammelt hus med sjæl":** "de hvide sprossevinduer i gammel stil" er rettet til "de hvide dannebrogsvinduer i gammel stil".
- **Unik natur:** ny linje med links til Danmarks Naturfredningsforening, Vejle ("Mølgårde – overdrev, kilder og kær") og Jydsk Naturhistorisk Forenings beretning fra ekskursionen i 2021. Linkene åbner i en ny fane.

**Fortryd:** `git revert` på dette commit.

## 2026-12-21 · Nyt link til Danmarks Naturfredningsforening

Branch: `claude/dn-link`

- **Unik natur:** linket "Mølgårde – overdrev, kilder og kær" peger nu på foreningens nye adresse (`…/naturomrader/molgarde-overdrev-kilder-og-kaer/`).

**Fortryd:** `git revert` på dette commit.

## 2026-12-21 · Ekstra jord og køb af en andel

Branch: `claude/muligheder-forpagtning`

- **Muligheder, indledningen:** ny sætning om, at man kan kontakte os, hvis man vil købe en andel af ejendommen sammen med den nuværende forpagter.
- **Kortet "Andre dyr eller mere produktion":** ny sætning om mulighed for at forpagte et tilstødende græsareal hos naboen, så det samlede areal bliver ca. 37 ha.

**Fortryd:** `git revert` på dette commit.

## 2026-12-21 · Kortere sætning om køb af en andel, hestene og åbent hus-teksten

Branch: `claude/andel-kort`

- **Muligheder, indledningen:** "sammen med den nuværende forpagter" er fjernet, så sætningen nu lyder: "Man er også velkommen til at kontakte os, hvis man er interesseret i at købe en andel af ejendommen."
- **Kortet "Hestene og naturplejen":** "Er man interesseret i hestene, kan man tale med os om dem." er ændret til "Der er mulighed for at tilkøbe hestene og fortsætte naturplejen."
- **Åbent hus:** "Skriv også gerne, hvis I har spørgsmål, eller hvis I vil have kort og plantegning tilsendt på forhånd." er forkortet til "Skriv også gerne, hvis I har spørgsmål."

**Fortryd:** `git revert` på de tre commits på denne branch.

## 2026-12-21 · Kortere sætning om vinduerne og ny tekst om hestene

Branch: `claude/vinduer-kort`

- **Et gammelt hus med sjæl:** "i gammel stil med små ruder" er fjernet, så der nu står "de hvide dannebrogsvinduer rammer udsigten ind til haven og gårdspladsen".
- **Kortet "Hestene og naturplejen":** teksten er skrevet om, så den ikke gentager sig selv: "Fjordhesten er en robust og nøjsom race, der går sikkert i det bakkede og våde terræn på engen. Der er mulighed for at tilkøbe hestene og fortsætte naturplejen, så plejen af engen kan fortsætte uden afbrydelse, og der er attraktive tilskud at søge til naturplejen."

**Fortryd:** `git revert` på de to commits på denne branch.

## 2026-12-30 · Nyt åbent hus: lørdag den 16. januar

Branch: `claude/aabent-hus-16-januar` (bygget om på den nyeste main, da `claude/efter-aabent-hus` var lavet på en ældre version)

- **Åbent hus:** datoen er ændret fra tirsdag den 29. december til lørdag den 16. januar kl. 10–14, i teksten, i emnelinjen på begge tilmeldingslinks og i knappen i bunden på telefon ("lør. 16. jan. kl. 10–14").
- **Beskrivelse til Google og deling (meta og og:description):** "Åbent hus 16. januar."

**Fortryd:** `git revert` på dette commit.
