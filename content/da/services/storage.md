---
ai: true
title: "S3-lagring i Sverige og Norge"
metatitle: "S3-lagring i Sverige og Norge"
slug: "s3"
language: "da"
documentation: "Storage"
cardtitle: "Lagring i stor skala"
cardicon: "fak fa-safespring-s3"
cardcolor: "#f4670f"
cardorder: "2"
date: "2025-05-23"
draft: false
intro: "S3-kompatibel objektlagring i Stockholm og Oslo. Gem filer til din applikation, lås en ekstra sikkerhedskopi eller arkivér store filer i Stockholm."
cardintro: "S3-kompatibel objektlagring til applikationer, arkiver og ekstra sikkerhedskopier."
background: "safespring-storage-background.svg"
form: "no"
sidebarlinkname: "Kontakt os om S3"
sidebarlinkurl: "#contact"
sidebarlinkname2: "Priser på Storage"
sidebarlinkurl2: "/price/#safespring-storage-s3"
section: "Public cloud"
socialmedia: "safespring-storage.jpg"
megamenu: "yes"
aliases:
  - /tjenester/safespring-s3-skalerbar-og-hojtydende-objektlagring/
  - /da/storage/
  - /da/safespring-storage/
  - /da/tjenester/storage/
---

{{< icon-block-horisontal icon="fa-solid fa-layer-group" color="#3C9BCD" text="S3 Standard til applikationer" description="Til data, du ofte læser eller skriver." link="#standard" >}}

{{< icon-block-horisontal icon="fa-solid fa-boxes-packing" color="#3C9BCD" text="S3 Archive til arkivering" description="Til store filer, du sjældent henter." link="#archive" >}}

{{< icon-block-horisontal icon="fa-solid fa-cloud-arrow-up" color="#3C9BCD" text="En ekstra kopi med dit backupværktøj" description="Gem sikkerhedskopien et andet sted." link="#ekstra-kopi" >}}

{{< distance >}}

## Beskyt en filversion med S3 Object Lock {#object-lock}

S3 Object Lock er tilgængelig på alle Safespring Storage-konti. Du kan beskytte en bestemt version af en fil mod sletning og overskrivning i en periode, du selv vælger. Aktivér funktionen, når du opretter en bucket. Du kan angive perioden, når du uploader en fil, eller vælge en standardperiode for nye objektversioner i din bucket. [Låsetilstanden](#laasetilstande) afgør, hvem der kan omgå låsen.

### En ekstra kopi med dit backupværktøj {#ekstra-kopi}

Du kan bruge dit eksisterende backupværktøj til at sende en ekstra kopi til os. Vælg et andet sted end det, hvor du normalt gemmer dine sikkerhedskopier. Kontrollér, at din version af værktøjet understøtter vores S3-adresse. Vil du låse kopien, skal værktøjet også understøtte den låsetilstand og den periode, du vælger.

Storage tager ikke automatisk sikkerhedskopier af dine buckets eller objekter. Du har selv ansvaret for at kopiere og gendanne data. Tag en sikkerhedskopi med dit værktøj, og prøv at gendanne en fil. Hvis kopien skal være låst, så kontrollér også, at objektversionen er låst i den valgte periode.

Læs om [3-2-1-reglen for sikkerhedskopiering]({{< relref "/solution-brief/immutable-storage.md" >}}). Har du brug for backup som en tjeneste? Læs om [Safespring Backup]({{< relref "/services/backup.md" >}}).

{{< distance >}}

## Hvor vil du gemme dine data? {#placering}

Skal dine data blive i enten Sverige eller Norge? Angiv landet, når du bestiller. [S3-adresser efter placering](https://docs.safespring.com/storage/getting-started/#connection-details) · [Databehandleraftale](/compliance/data_processing_agreement/)

Vores ledelsessystem for informationssikkerhed er certificeret efter ISO/IEC 27001. [Se certifikatet, og hvad det omfatter]({{< relref "/compliance/iso-27001.md" >}}).

### Standard til applikationer {#standard}

Vælg Standard til for eksempel billeder i en webtjeneste eller dokumenter, som brugerne ofte henter. Standard er tilgængelig i Stockholm og Oslo. Tilslut applikationen til S3-adressen for dit projekts placering.

### Archive til større objekter {#archive}

Archive er tilgængelig i Stockholm (STO2). Vælg arkivlagring til større filer, du skriver én gang og sjældent henter, for eksempel videooptagelser. Hvis du har en tidsfrist for at hente en fil, kan du måle, hvor lang tid det tager med en fil af typisk størrelse.

### Objektlagring i praksis

Når du ser [vores svensksprogede webinar om fysisk sikkerhed]({{< relref "/webinar/ta-kontroll/fysisk-sakerhet.md" >}}), henter afspilleren videoen fra Storage i Stockholm. SciLifeLab bruger vores objektlagring til at [levere data til forskere]({{< relref "/services/case/scilifelab.md" >}}).

{{< distance >}}

## Hvad koster S3-lagring? {#pris}

For 30 dages lagring koster Standard **44,50 € pr. TB** og Archive **31,15 € pr. TB**, ekskl. moms. Datatrafik til og fra vores infrastrukturtjenester er inkluderet.

[Se prislisten for Storage](/price/#safespring-storage-s3)

{{< distance >}}

## Ofte stillede spørgsmål {#sporgsmal}

{{% accordion id="laasetilstande" title="Hvad er forskellen på Compliance og Governance?" %}}
I Compliance-tilstand gælder låseperioden også for kontoejeren. Ingen kan forkorte perioden, slette den låste objektversion eller overskrive den, før perioden er udløbet. I Governance-tilstand kan en bruger med særlig tilladelse omgå låsen. [Læs vejledningen til Object Lock](https://docs.safespring.com/storage/object-locking/).
{{% /accordion %}}

{{% accordion title="Kan jeg købe S3 uden at købe Compute?" %}}
Ja. Du kan køre applikationen i dit eget miljø og købe objektlagring separat. [Kom i gang med S3](https://docs.safespring.com/storage/getting-started/).
{{% /accordion %}}

{{% accordion title="Hvordan ved jeg, om mit S3-værktøj fungerer?" %}}
Find ud af, hvilke S3-kald dit værktøj bruger, og sammenlign dem med [listen over understøttede funktioner](https://docs.safespring.com/storage/s3-compatibility/). Prøv derefter at skrive og læse et objekt på det valgte sted. Se [eksempler på opsætning af blandt andet AWS CLI og Cyberduck](https://docs.safespring.com/storage/getting-started/#client-configuration-examples).
{{% /accordion %}}

{{< distance >}}

## Tal med os om dit behov for Storage {#contact}

Fortæl os, hvilket værktøj og hvilken version du bruger, hvor meget data du vil gemme, og hvor du vil gemme dem. Vil du låse kopien? Angiv låsetilstanden og den ønskede periode, for eksempel 30 eller 90 dage.

{{< contact-form >}}
