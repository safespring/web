---
title: "Backup som tjeneste i Sverige"
language: "No"
documentation: "Backup"
cardtitle: "Backup"
cardicon: "fa-solid fa-cloud-arrow-up"
cardcolor: "#29a929"
cardorder: "5"
date: 2022-12-22T13:58:58+01:00
draft: false
intro: "Med Safespring Backup kan du sikkerhetskopiere servere til svenske datasentre og gjenopprette enkeltfiler eller hele servere. Du kan også bestille regelmessige tester av gjenoppretting."
cardintro: "Sikkerhetskopiering i Sverige med beskyttelse mot løsepengevirus og en selvbetjeningsportal."
background: "safespring-backup-background.svg"
form: "yes"
sidebarlinkname: "Se demo (svensk)"
sidebarlinkurl: "/demo/backup/"
sidebarlinkname2: "Priser for Backup"
sidebarlinkurl2: "/no/pris/#safespring-backup"
socialmedia: "safespring-backup.jpg"
section: "Public Cloud"
megamenu: "yes"
metatitle: "Backup som tjeneste i Sverige | Safespring Backup"
sidebartext: "Jeg heter Fredric Wallsten. Ta gjerne kontakt hvis du har spørsmål om Safespring Backup."
sidebarimage: "safespring-fredric.webp"
sidebarphone: "+46855107370"
sidebarmail: "hello@safespring.com"
---

{{< icon-block-container >}}
    {{< icon-block icon="fa-solid fa-clock-rotate-left" text="Test av backup" link="#gjenoppretting" color="#32cd32" >}}
    {{< icon-block icon="fa-solid fa-server" text="Svenske datasentre" link="#slik-fungerer-tjenesten" color="#195F8C" >}}
    {{< icon-block icon="fa-solid fa-lock" text="Låste kopier" link="#losepengevirus" color="#3C9BCD" >}}
    {{< icon-block icon="fa-solid fa-code" text="Portal og API" link="#avdelinger" color="#FA690F" >}}
    {{< icon-block icon="fa-solid fa-chart-pie" text="Kostnad per avdeling" link="#avdelinger" color="#3C9BCD" >}}
    {{< icon-block icon="fa-solid fa-cloud-arrow-down" text="Ingen trafikkavgift" link="#priser" color="#3C9BCD" >}}
{{< /icon-block-container >}}

## Slik fungerer Safespring Backup {#slik-fungerer-tjenesten}

Safespring er et svensk selskap som driver backuptjenesten i svenske datasentre. Du trenger ingen egen backupserver. Installer en klient på hver server du vil beskytte, og velg en tidsplan for sikkerhetskopieringen.

Tjenesten bygger på IBM Spectrum Protect. Etter den første sikkerhetskopieringen av et filsystem kopierer klienten bare nye og endrede filer. Du kan velge mellom ulike kombinasjoner av lagringstid og maksimalt antall lagrede versjoner av hver fil.

Har du serverne i ditt eget datasenter, lagrer Safespring sikkerhetskopiene atskilt fra driftsmiljøet ditt.

Du kan gjenopprette en hel server på annen fysisk maskinvare eller som en ny virtuell maskin, for eksempel i Safespring Compute.

### Kryptering på serveren og i datasenteret

Vi krypterer dataene dine under overføring og på diskene i datasenteret. Du kan også la klienten kryptere alle filer eller utvalgte mapper før de forlater serveren. [Les om kryptering og nøkkelhåndtering på engelsk](https://docs.safespring.com/backup/howto/encryption/).

### Slik beskyttes sikkerhetskopiene mot løsepengevirus {#losepengevirus}

Klienten på serveren kan ikke slette låste sikkerhetskopier før lagringstiden er ute. Det gjelder også hvis en angriper tar kontroll over serveren. Har du fortsatt en kopi fra før angrepet, kan du gjenopprette filene fra den.

## Sjekk at du kan gjenopprette data fra sikkerhetskopiene {#gjenoppretting}

Med en gjenopprettingstest kan du sjekke at sikkerhetskopien fungerer, og måle hvor lang tid det tar å gjenopprette dataene dine.

Safespring tilbyr automatiserte gjenopprettingstester som en egen tjeneste. Du velger hvilke servere som skal inngå, hvor ofte testene skal kjøres, og om du vil teste alle filene eller et utvalg.

Vi kontrollerer at de gjenopprettede filene kan leses. Du får en rapport med resultatene og kan sammenligne tiden det tok å gjenopprette dataene, med hvor lenge virksomheten kan klare seg uten serveren.

## Følg opp sikkerhetskopier og kostnader per avdeling {#avdelinger}

I nettportalen legger du til servere og oppretter brukerkontoer. Med roller styrer du hvem som kan gjøre hva. Du kan for eksempel gi en administrator tilgang til å administrere bare serverne i egen avdeling.

Du ser hvilke sikkerhetskopieringer som var vellykkede, og kan planlegge når rapportene skal sendes til dem som følger opp resultatene.

![Safesprings backupportal](/img/safespring-backup-portal.webp)

Med tjenestens REST-API kan du automatisere registreringen av nye servere. Du kan også hente ut forbrukstall per avdeling og bruke dem til å fordele kostnadene i økonomisystemet.

## Se hvordan en gjenopprettingstest foregår

I denne videoen på svensk forklarer Gabriel og Christian hvordan de tester gjenoppretting fra 1:30, og hvordan de fordeler kostnader fra 5:57.

{{< video "https://s3.sto1.safedc.net/a489f53964f14fe897308b4243d7138d:processedvideos/demo-backup-2/master.m3u8" "/img/webinar/thumbnails/demo-backup-2.webp" >}}

[Se alle tre videoene om Safespring Backup på svensk](/demo/backup/)

## Hva koster Safespring Backup? {#priser}

Med BAAS-on.demand betaler du per gigabyte du beskytter på serveren. BAAS-small og BAAS-large har en fast månedspris og en pris per lagret gigabyte. Med BAAS-small er 1 000 GB inkludert i månedsprisen.

Safespring tar ingen trafikkavgift når du gjenoppretter data, uansett hvor mye du gjenoppretter.

[Sammenlign priser for Safespring Backup](/no/pris/#safespring-backup)

## Har du allerede et backupverktøy?

Med backupverktøyet du bruker i dag, kan du lagre en ekstra kopi et annet sted med [Safespring Storage](/no/tjenester/storage/#ekstra-kopi). Sjekk først at din versjon av verktøyet kan koble seg til Safesprings S3-endepunkt. Med Storage har du selv ansvar for å kopiere og gjenopprette dataene dine.
