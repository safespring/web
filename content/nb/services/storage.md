---
title: "S3-lagring i Norge og Sverige"
metatitle: "S3-lagring i Norge og Sverige"
slug: "s3"
language: "nb"
documentation: "Storage"
cardtitle: "Lagring i stor skala"
cardicon: "fak fa-safespring-s3"
cardcolor: "#f4670f"
cardorder: "2"
date: 2024-12-13
draft: false
intro: "S3-kompatibel objektlagring i Oslo og Stockholm. Lagre applikasjonsdata, lås en ekstra sikkerhetskopi eller arkiver store filer i Stockholm."
cardintro: "S3-kompatibel objektlagring for applikasjoner, arkiv og ekstra sikkerhetskopier."
background: "safespring-storage-background.svg"
form: "no"
sidebarlinkname: "Kontakt oss om S3"
sidebarlinkurl: "#contact"
sidebarlinkname2: "Pris for Storage"
sidebarlinkurl2: "/pris/#safespring-storage-s3"
socialmedia: "safespring-storage.jpg"
section: "Public cloud"
megamenu: "yes"
sidebarimage: "safespring-fredric.webp"
sidebartext: "Jeg heter Fredric Wallsten. Ta gjerne kontakt hvis du vil diskutere hvilken lagring som passer for deg."
sidebarphone: "+4735688870"
sidebarmail: "hello@safespring.com"
aliases:
  - /tjenester/safespring-s3-skalerbar-og-hoyytelses-objektlagring/
  - /no/storage/
  - /no/safespring-storage/
  - /no/tjenester/storage/
---

{{< icon-block-horisontal icon="fa-solid fa-layer-group" color="#3C9BCD" text="S3 Standard for applikasjoner" description="For data du ofte leser eller skriver." link="#standard" >}}

{{< icon-block-horisontal icon="fa-solid fa-boxes-packing" color="#3C9BCD" text="S3 Archive for arkivering" description="For store filer du sjelden henter." link="#archive" >}}

{{< icon-block-horisontal icon="fa-solid fa-cloud-arrow-up" color="#3C9BCD" text="En ekstra kopi med backupverktøyet ditt" description="Oppbevar sikkerhetskopien et annet sted." link="#ekstra-kopi" >}}

{{< distance >}}

## Objektlåsing (S3 Object Lock) {#objektlasing}

Objektlåsing er tilgjengelig for alle kontoer i Safespring Storage. Du kan beskytte en bestemt versjon av en fil mot sletting og overskriving i en periode du velger. Du slår på funksjonen når du oppretter en lagringsbeholder (S3-bucket). Angi låsetiden når du laster opp filen, eller velg en standard låsetid for nye objektversjoner i beholderen. [Låsemodusen](#lasemoduser) avgjør om noen kan omgå låsen.

### En ekstra kopi med backupverktøyet ditt {#ekstra-kopi}

Har du allerede en backupløsning, kan du bruke den til å sende en ekstra kopi til oss. Velg et annet lagringssted enn det du bruker til den vanlige sikkerhetskopien. Sjekk at din versjon av verktøyet støtter S3-adressen vår. Hvis du vil låse kopien, må verktøyet også støtte låsemodusen og låsetiden du velger.

Storage tar ingen automatiske sikkerhetskopier av lagringsbeholderne eller objektene dine. Du har selv ansvar for å ta sikkerhetskopier og gjenopprette data fra dem. Ta en sikkerhetskopi med verktøyet ditt og test at du kan gjenopprette en fil. Hvis kopien skal være låst, sjekk også at objektversjonen har fått riktig låsetid.

Les mer om [3-2-1-regelen for sikkerhetskopiering]({{< relref "/solution-brief/immutable-storage.md" >}}). Ser du etter sikkerhetskopiering som tjeneste? Les om [Safespring Backup]({{< relref "/services/backup.md" >}}).

{{< distance >}}

## Hvor vil du lagre dataene dine? {#lagringssted}

Har du krav om at dataene bare skal lagres i Norge eller bare i Sverige? Oppgi hvilket land du trenger når du bestiller. [S3-adresser for hvert lagringssted](https://docs.safespring.com/storage/getting-started/#connection-details) · [Databehandleravtalen](/compliance/data_processing_agreement/)

Ledelsessystemet vårt for informasjonssikkerhet er sertifisert etter ISO/IEC 27001. [Se sertifikatet og hva det omfatter]({{< relref "/compliance/iso-27001.md" >}}).

### Standard for applikasjoner {#standard}

Standard passer for eksempel til bilder i en nettjeneste eller dokumenter brukerne henter ofte. Standard er tilgjengelig i Oslo og Stockholm. Koble applikasjonen til S3-adressen for stedet der prosjektet ditt ligger.

### Archive for større objekter {#archive}

Archive er tilgjengelig i Stockholm (STO2). Velg arkivlagring for større filer du skriver én gang og sjelden henter, for eksempel videoopptak. Hvis du har en tidsfrist for å hente ut data, kan du måle hvor lang tid det tar med en fil av typisk størrelse.

### Objektlagring i praksis

Når du ser [webinaret vårt om fysisk sikkerhet (på svensk)]({{< relref "/webinar/ta-kontroll/fysisk-sakerhet.md" >}}), henter spilleren videoen fra Storage i Stockholm. SciLifeLab bruker objektlagringen vår til å [levere data til forskere]({{< relref "/services/case/scilifelab.md" >}}).

{{< distance >}}

## Hva koster S3-lagring? {#pris}

For 30 dagers lagring koster Standard **500 NOK per TB** og Archive **350 NOK per TB**, ekskl. mva. Datatrafikk til og fra infrastrukturtjenestene våre er inkludert.

[Se prislisten for Storage](/pris/#safespring-storage-s3)

{{< distance >}}

## Ofte stilte spørsmål {#sporsmal}

{{% accordion id="lasemoduser" title="Hva er forskjellen på Compliance og Governance?" %}}
I Compliance-modus gjelder låsetiden også for kontoeieren. Ingen brukere kan forkorte låsetiden, slette den låste objektversjonen eller skrive over den før låsetiden er utløpt. I Governance-modus kan en bruker med særskilt tillatelse omgå låsen. <a href="https://docs.safespring.com/storage/object-locking/">Les veiledningen for Object Lock</a>.
{{% /accordion %}}

{{% accordion title="Kan jeg kjøpe S3 uten å kjøpe Compute?" %}}
Ja. Du kan kjøre applikasjonen i ditt eget miljø og kjøpe bare objektlagring hos oss. <a href="https://docs.safespring.com/storage/getting-started/">Kom i gang med S3</a>.
{{% /accordion %}}

{{% accordion title="Hvordan vet jeg om S3-verktøyet mitt fungerer?" %}}
Finn ut hvilke S3-kall verktøyet bruker, og sammenlign dem med <a href="https://docs.safespring.com/storage/s3-compatibility/">listen over funksjoner vi støtter</a>. Prøv deretter å skrive og lese et objekt på lagringsstedet du har valgt. Se <a href="https://docs.safespring.com/storage/getting-started/#client-configuration-examples">eksempler på oppsett for blant annet AWS CLI og Cyberduck</a>.
{{% /accordion %}}

{{< distance >}}

## Diskuter deres behov for Storage {#contact}

Fortell oss hvilket verktøy du bruker, hvilken versjon du har, hvor mye data du vil lagre og hvor du vil lagre dem. Vil du låse kopien? Oppgi låsemodus og ønsket låsetid, for eksempel 30 eller 90 dager.

{{< contact-form >}}
