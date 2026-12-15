---
title: "Backup som tjänst i Sverige"
metatitle: "Backup som tjänst i Sverige | Safespring Backup"
intro: "Med Safespring Backup kan du säkerhetskopiera servrar till svenska datacenter och återställa enskilda filer eller hela maskiner. Du kan också beställa regelbundna återställningstester."
cardintro: "Backup som tjänst med ransomware-skydd, portal och nordisk drift."
language: "Se"
documentation: "Backup"
cardtitle: "Backup"
cardicon: "fa-solid fa-cloud-arrow-up"
cardcolor: "#29a929"
cardorder: "6"
date: 2019-01-07T13:58:58+01:00
draft: false
background: "safespring-backup-background.svg"
form: "yes"
sidebarlinkname: "Se demo"
sidebarlinkurl: "/demo/backup/"
sidebarlinkname2: "Pris för Backup"
sidebarlinkurl2: "/pris/#safespring-backup"
socialmedia: "safespring-backup.jpg"
sidebarimage: "safespring-fredric.webp"
sidebartext: "Jag heter Fredric Wallsten. Hör gärna av dig om du har frågor om Safespring Backup."
sidebarphone: "+46855107370"
sidebarmail: "hello@safespring.com"
aliases:
    - /backup/
    - /safespring-backup/
section: "Public Cloud" 
megamenu: "yes"
---

{{< icon-block-container >}}
    {{< icon-block icon="fa-solid fa-clock-rotate-left" text="Testa återställning" link="#kontrollera-att-säkerhetskopiorna-går-att-återställa" color="#32cd32" >}}
    {{< icon-block icon="fa-solid fa-server" text="Svenska datacenter" link="#så-fungerar-safespring-backup" color="#195F8C" >}}
    {{< icon-block icon="fa-solid fa-lock" text="Låsta kopior" link="#så-skyddas-säkerhetskopiorna-mot-ransomware" color="#3C9BCD" >}}
    {{< icon-block icon="fa-solid fa-code" text="Portal och API" link="#följ-upp-säkerhetskopior-och-kostnader-per-avdelning" color="#FA690F" >}}
    {{< icon-block icon="fa-solid fa-chart-pie" text="Kostnad per avdelning" link="#följ-upp-säkerhetskopior-och-kostnader-per-avdelning" color="#3C9BCD" >}}
    {{< icon-block icon="fa-solid fa-cloud-arrow-down" text="Ingen trafikavgift" link="#vad-kostar-safespring-backup" color="#3C9BCD" >}}
{{< /icon-block-container >}}

## Så fungerar Safespring Backup

Safespring är ett svenskt bolag som driver backuptjänsten i svenska datacenter. Du behöver ingen egen backupserver. Installera en klient på varje server du vill skydda och välj ett schema för säkerhetskopieringen.

Tjänsten bygger på IBM Spectrum Protect. Efter den första säkerhetskopieringen av ett filsystem kopierar klienten bara nya och ändrade filer. Du kan välja mellan olika kombinationer av lagringstid och högsta antal sparade versioner per fil.

Har du servrarna i en egen serverhall lagras kopiorna hos Safespring, åtskilda från din driftmiljö.

Du kan återställa en hel server på annan fysisk hårdvara eller som en ny virtuell maskin, till exempel i Safespring Compute.

### Kryptering på servern och i datacentret

Vi krypterar dina data under överföringen och på diskarna i datacentret. Du kan också låta klienten kryptera alla filer eller utvalda mappar innan de lämnar servern. [Läs om kryptering och hantering av nycklar](https://docs.safespring.com/backup/howto/encryption/).

### Så skyddas säkerhetskopiorna mot ransomware

Så länge lagringstiden gäller kan klienten på servern inte radera låsta säkerhetskopior. Det gäller även om en angripare tar kontroll över servern. Har du kvar en kopia från före angreppet kan du återställa filerna från den.

## Kontrollera att säkerhetskopiorna går att återställa

Med ett återställningstest kan du kontrollera att säkerhetskopian går att använda och mäta hur lång tid det tar att läsa tillbaka dina data.

Safespring erbjuder automatiserade återställningstester som en separat tjänst. Du väljer vilka servrar som ska ingå, hur ofta testerna ska köras och om du vill testa alla filer eller ett urval.

Vi kontrollerar att de återställda filerna går att läsa. Du får en rapport om resultatet och kan jämföra tiden för återställningen med hur länge verksamheten klarar sig utan servern.

## Följ upp säkerhetskopior och kostnader per avdelning

I webbportalen lägger du till servrar och skapar användarkonton. Med roller styr du vem som får göra vad. Du kan till exempel låta en administratör på en avdelning hantera enbart den avdelningens servrar.

Du ser vilka säkerhetskopieringar som har lyckats och kan schemalägga rapporter till de personer som ska följa upp dem.

![Safesprings backupportal](/img/safespring-backup-portal.webp)

Med tjänstens REST-API kan du automatisera arbetet med att lägga till nya servrar. Du kan också hämta uppgifter om förbrukningen per avdelning och använda dem för att fördela kostnaderna i ekonomisystemet.

## Se hur ett återställningstest går till

I filmen går Gabriel och Christian igenom återställningstester från 1:30 och kostnadsfördelning från 5:57.

{{< video "https://s3.sto1.safedc.net/a489f53964f14fe897308b4243d7138d:processedvideos/demo-backup-2/master.m3u8" "/img/webinar/thumbnails/demo-backup-2.webp" >}}

[Se alla tre filmerna om Safespring Backup](/demo/backup/)

## Vad kostar Safespring Backup?

Med BAAS-on.demand betalar du per gigabyte som du skyddar på servern. BAAS-small och BAAS-large har en fast månadsavgift och ett pris per lagrad gigabyte. I BAAS-small ingår 1 000 GB i månadsavgiften.

Safespring tar ingen trafikavgift när du läser tillbaka dina data, oavsett hur mycket du återställer.

[Jämför priser för Safespring Backup](/pris/#safespring-backup)

## Har du redan ett backupverktyg?

Med ditt befintliga backupverktyg kan du lagra en extra kopia på en annan plats via [Safespring Storage](/tjanster/safespring-storage/#extra-kopia). Kontrollera först att din version av verktyget kan ansluta till Safesprings S3-adress. Med Storage ansvarar du själv för att kopiera och läsa tillbaka dina data.
