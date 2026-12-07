---
title: "S3-lagring i Sverige och Norge"
metatitle: "S3-lagring i Sverige och Norge"
intro: "S3-kompatibel objektlagring i Stockholm och Oslo. Lagra filer för din applikation, lås en extra säkerhetskopia eller arkivera stora filer i Stockholm."
cardintro: "S3-kompatibel objektlagring för applikationer, arkiv och extra säkerhetskopior."
language: "Se"
documentation: "Storage"
cardtitle: "Storskalig lagring"
megamenutitle: "Storage"
cardicon: "fak fa-safespring-s3"
cardcolor: "#f4670f"
cardorder: "4"
date: 2024-09-22T10:50:10+02:00
draft: false
background: "safespring-storage-background.svg"
form: "no"
distanceContactAnchor: false
translationGroup: storage
sidebarlinkname: "Kontakta oss om S3"
sidebarlinkurl: "#contact"
sidebarlinkname2: "Pris för Storage"
sidebarlinkurl2: "/pris/#safespring-storage-s3"
section: "Public cloud"
socialmedia: "/safespring-start.jpg"
sidebarimage: "safespring-fredric.webp"
sidebartext: "Vill du prata om tjänsten? Jag heter Fredric Wallsten, ta gärna kontakt med mig om du har några frågor."
sidebarphone: "+46855107370"
sidebarmail: "hello@safespring.com"
megamenu: "yes"
aliases:
    - /storage/
    - /safespring-storage/
---

{{< icon-block-horisontal icon="fa-solid fa-layer-group" color="#3C9BCD" text="S3 Standard för applikationer" description="För data som du ofta läser eller skriver." link="#standard" >}}

{{< icon-block-horisontal icon="fa-solid fa-box-archive" color="#3C9BCD" text="S3 Archive för arkivering" description="För stora filer som du sällan hämtar." link="#archive" >}}

{{< icon-block-horisontal icon="fa-solid fa-copy" color="#3C9BCD" text="En extra kopia med ditt backupverktyg" description="Lägg säkerhetskopian på en annan plats." link="#extra-kopia" >}}

{{< distance >}}

## Objektlåsning (S3 Object Lock) {#objektlasning}

Objektlåsning finns för alla konton i Safespring Storage. Du kan skydda en viss version av en fil mot radering och överskrivning under en bestämd tid. Du aktiverar funktionen när du skapar en lagringsbehållare (bucket). Du kan ange låstiden när du laddar upp en fil eller välja en standardtid för nya objektversioner i behållaren. [Låsläget](#laslagen) avgör om någon kan kringgå skyddet.

### En extra kopia med ditt backupverktyg {#extra-kopia}

Har du redan backup kan du använda ditt verktyg för att skicka en extra kopia till oss. Välj en annan plats än den där du har din vanliga backup. Kontrollera att din version av verktyget kan använda vår S3-adress. Vill du låsa kopian behöver verktyget också fungera med det låsläge och den låstid du väljer.

Storage säkerhetskopierar inte dina buckets eller objekt automatiskt. Du ansvarar för kopieringen och återläsningen. Gör en provkopia med ditt verktyg och testa att läsa tillbaka en fil. Om kopian ska vara låst, kontrollera också att objektversionen har fått den låstid du valt.

Söker du backup som tjänst? Läs om [Safespring Backup](/tjanster/safespring-backup/).

{{< distance >}}

## Var vill du lagra dina data? {#lagringsplats}

Måste dina data ligga enbart i Sverige eller enbart i Norge? Ange landet när du beställer. [S3-adresser per plats](https://docs.safespring.com/storage/getting-started/#connection-details) · [Personuppgiftsbiträdesavtal](/compliance/data_processing_agreement/)

Vårt ledningssystem för informationssäkerhet är certifierat enligt ISO/IEC 27001. [Se certifikatet och vad det omfattar](/om-safespring/iso-27001/).

### Standard för applikationer {#standard}

Välj Standard för till exempel bilder i en webbtjänst eller dokument som användare hämtar ofta. Standard finns i Stockholm och Oslo. Anslut applikationen till S3-adressen för den plats där ditt projekt finns.

### Archive för större objekt {#archive}

Archive finns i Stockholm (STO2). Välj arkivlagring för större filer som du skriver en gång och sedan sällan hämtar, till exempel inspelad video. Om hämtningen måste vara klar inom en viss tid kan du testa med en fil i den storlek du brukar använda.

### Objektlagring i praktiken

När du ser [vårt webbinarium om fysisk säkerhet](/webinar/ta-kontroll/fysisk-sakerhet/) hämtar spelaren videon från Storage i Stockholm. SciLifeLab använder vår objektlagring för att [leverera data till forskare](/tjanster/case/scilifelab/).

{{< distance >}}

## S3-lagring från 350 kr per TB för 30 dagar {#pris}

Det priset gäller **Archive**, som passar för större filer som du sällan hämtar, till exempel en extra säkerhetskopia.

För data som dina applikationer använder ofta kostar **Standard 500 kr per TB** för samma period.

Priserna är exklusive moms. Trafik till och från våra infrastrukturtjänster ingår.

[Se prislistan för Storage](/pris/#safespring-storage-s3)

{{< distance >}}

## Vanliga frågor {#fragor}

<div>
{{< question id="laslagen" question="Vad skiljer Compliance från Governance?" >}}
I läget Compliance gäller låstiden även för kontoägaren. Ingen användare kan förkorta tiden, radera den låsta objektversionen eller skriva över den innan låstiden har gått ut. I läget Governance kan en användare med särskild behörighet kringgå låsningen. <a href="https://docs.safespring.com/storage/object-locking/">Läs guiden för Object Lock</a>.
{{< /question >}}

{{< question question="Kan jag köpa S3 utan att köpa Compute?" >}}
Ja. Du kan köra applikationen i din egen miljö och köpa enbart objektlagring. <a href="https://docs.safespring.com/storage/getting-started/">Kom igång med S3</a>.
{{< /question >}}

{{< question question="Hur vet jag om mitt S3-verktyg fungerar?" >}}
Ta reda på vilka S3-anrop ditt verktyg använder och jämför med <a href="https://docs.safespring.com/storage/s3-compatibility/">listan över funktioner som stöds</a>. Testa sedan att skriva och läsa ett objekt på den valda platsen. Det finns <a href="https://docs.safespring.com/storage/getting-started/#client-configuration-examples">inställningsexempel för bland annat AWS CLI och Cyberduck</a>.
{{< /question >}}

</div>

{{< accordion-script >}}

{{< distance >}}

## Diskutera ert behov av Storage {#contact}

Berätta vilket verktyg och vilken version du använder, hur mycket data du vill lagra och var. Vill du låsa kopian? Ange låsläge och önskad låstid, till exempel 30 eller 90 dagar.

{{< contact-form >}}
