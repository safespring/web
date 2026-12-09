---
layout: "service-landing"
title: "S3-lagring i Sverige och Norge"
metatitle: "S3-lagring i Sverige och Norge"
language: "sv"
documentation: "Storage"
cardtitle: "Storskalig lagring"
megamenutitle: "Storage"
cardicon: "fak fa-safespring-s3"
cardcolor: "#f4670f"
cardorder: "4"
date: 2024-09-22T10:50:10+02:00
draft: false
intro: "S3-kompatibel objektlagring i Stockholm och Oslo. Lagra filer för din applikation, lås en extra säkerhetskopia eller arkivera stora filer i Stockholm."
cardintro: "S3-kompatibel objektlagring för applikationer, arkiv och extra säkerhetskopior."
background: "safespring-storage-background.svg"
form: "no"
sidebarlinkname: "Kontakta oss om S3"
sidebarlinkurl: "#contact"
sidebarlinkname2: "Pris för Storage"
sidebarlinkurl2: "/pris/#safespring-storage-s3"
socialmedia: "safespring-storage.jpg"
section: "Public cloud"
sidebarimage: "safespring-fredric.webp"
sidebartext: "Vill du prata om tjänsten? Jag heter Fredric Wallsten, ta gärna kontakt med mig om du har några frågor."
sidebarphone: "+46855107370"
sidebarmail: "hello@safespring.com"
megamenu: "yes"
slug: "s3"
aliases:
  - /tjanster/s3-kompatibel-objektlagring-i-sverige-och-norden/
  - /storage/
  - /safespring-storage/
  - /tjanster/safespring-storage/
---

<section id="storage-intro" class="service-section service-split service-intro" aria-labelledby="objektlasning">
<div class="service-copy">

## Objektlåsning (S3 Object Lock) {#objektlasning}

Objektlåsning finns för alla konton i Safespring Storage. Du kan skydda en viss version av en fil mot radering och överskrivning under en bestämd tid. Du aktiverar funktionen när du skapar en lagringsbehållare (bucket). Du kan ange låstiden när du laddar upp en fil eller välja en standardtid för nya objektversioner i behållaren. [Låsläget](#laslagen) avgör om någon kan kringgå skyddet.

</div>
<div>

{{< icon-block-horisontal icon="fa-solid fa-layer-group" color="#3C9BCD" text="S3 Standard för applikationer" description="För data som du ofta läser eller skriver." link="#standard" >}}

{{< icon-block-horisontal icon="fa-solid fa-boxes-packing" color="#3C9BCD" text="S3 Archive för arkivering" description="För stora filer som du sällan hämtar." link="#archive" >}}

{{< icon-block-horisontal icon="fa-solid fa-cloud-arrow-up" color="#3C9BCD" text="En extra kopia med ditt backupverktyg" description="Lägg säkerhetskopian på en annan plats." link="#extra-kopia" >}}

</div>
</section>

<section id="storage-backup" class="service-section" aria-labelledby="extra-kopia">

## En extra kopia med ditt backupverktyg {#extra-kopia}

Har du redan backup kan du använda ditt verktyg för att skicka en extra kopia till oss. Välj en annan plats än den där du har din vanliga backup. Kontrollera att din version av verktyget kan använda vår S3-adress. Vill du låsa kopian behöver verktyget också fungera med det låsläge och den låstid du väljer.

Storage säkerhetskopierar inte dina buckets eller objekt automatiskt. Du ansvarar för kopieringen och återläsningen. Gör en provkopia med ditt verktyg och testa att läsa tillbaka en fil. Om kopian ska vara låst, kontrollera också att objektversionen har fått den låstid du valt.

Söker du backup som tjänst? Läs om [Safespring Backup]({{< relref "/services/backup.md" >}}).

</section>

<section id="lagringstyper" class="service-section" aria-labelledby="lagringsplats">

## Var vill du lagra dina data? {#lagringsplats}

Måste dina data ligga enbart i Sverige eller enbart i Norge? Ange landet när du beställer. [S3-adresser per plats](https://docs.safespring.com/storage/getting-started/#connection-details) · [Personuppgiftsbiträdesavtal](/compliance/data_processing_agreement/)

Vårt ledningssystem för informationssäkerhet är certifierat enligt ISO/IEC 27001. [Se certifikatet och vad det omfattar]({{< relref "/compliance/iso-27001.md" >}}).

<div class="service-split">
<div>

### Standard för applikationer {#standard}

Välj Standard för till exempel bilder i en webbtjänst eller dokument som användare hämtar ofta. Standard finns i Stockholm och Oslo. Anslut applikationen till S3-adressen för den plats där ditt projekt finns.

</div>
<div>

### Archive för större objekt {#archive}

Archive finns i Stockholm (STO2). Välj arkivlagring för större filer som du skriver en gång och sedan sällan hämtar, till exempel inspelad video. Om hämtningen måste vara klar inom en viss tid kan du testa med en fil i den storlek du brukar använda.

</div>
</div>

### Objektlagring i praktiken

När du ser [vårt webbinarium om fysisk säkerhet]({{< relref "/webinar/ta-kontroll/fysisk-sakerhet.md" >}}) hämtar spelaren videon från Storage i Stockholm. SciLifeLab använder vår objektlagring för att [leverera data till forskare]({{< relref "/services/case/scilifelab.md" >}}).

</section>

<section id="storage-kostnad" class="service-section" aria-labelledby="pris">

## Vad kostar S3-lagring? {#pris}

För 30 dagars lagring kostar Standard **500 kr per TB** och Archive **350 kr per TB**, exklusive moms. Trafik till och från våra infrastrukturtjänster ingår.

[Se prislistan för Storage](/pris/#safespring-storage-s3)

</section>

<section id="storage-fragor" class="service-section" aria-labelledby="fragor">

## Vanliga frågor {#fragor}

{{% accordion id="laslagen" title="Vad skiljer Compliance från Governance?" %}}
I läget Compliance gäller låstiden även för kontoägaren. Ingen användare kan förkorta tiden, radera den låsta objektversionen eller skriva över den innan låstiden har gått ut. I läget Governance kan en användare med särskild behörighet kringgå låsningen. <a href="https://docs.safespring.com/storage/object-locking/">Läs guiden för Object Lock</a>.
{{% /accordion %}}

{{% accordion title="Kan jag köpa S3 utan att köpa Compute?" %}}
Ja. Du kan köra applikationen i din egen miljö och köpa enbart objektlagring. <a href="https://docs.safespring.com/storage/getting-started/">Kom igång med S3</a>.
{{% /accordion %}}

{{% accordion title="Hur vet jag om mitt S3-verktyg fungerar?" %}}
Ta reda på vilka S3-anrop ditt verktyg använder och jämför med <a href="https://docs.safespring.com/storage/s3-compatibility/">listan över funktioner som stöds</a>. Testa sedan att skriva och läsa ett objekt på den valda platsen. Det finns <a href="https://docs.safespring.com/storage/getting-started/#client-configuration-examples">inställningsexempel för bland annat AWS CLI och Cyberduck</a>.
{{% /accordion %}}

</section>

<section id="storage-kontakt" class="service-section service-form" aria-labelledby="contact">

## Diskutera ert behov av Storage {#contact}

Berätta vilket verktyg och vilken version du använder, hur mycket data du vill lagra och var. Vill du låsa kopian? Ange låsläge och önskad låstid, till exempel 30 eller 90 dagar.

{{< contact-form >}}

</section>
