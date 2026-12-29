---
title: "Från VMware till OpenStack hos Safespring"
section: "Demo"
language: "Se"
date: "2026-12-29"
draft: false
tags: []
card: "/img/webinar/thumbnails/safespring-vmware-to-openstack-migration-sv-4k-0b80a0bb2fbccecf.jpg"
thumbnail: "/img/webinar/thumbnails/safespring-vmware-to-openstack-migration-sv-4k-0b80a0bb2fbccecf.jpg"
intro: "Vi flyttade en Windows-server med tillhörande databas från VMware till Safespring Compute. Här går vi igenom vilka behörigheter som behövdes, hur vi kopplade ihop miljöerna med NetBird och vad vi kontrollerade efter flytten."
videoURL: "https://s3.sto1.safedc.net/a489f53964f14fe897308b4243d7138d:processedvideos/safespring-vmware-to-openstack-migration-sv-4k-0b80a0bb2fbccecf/master.m3u8"
episode: "9"
series: "true"
chaptersTitle: "Kapitel"
chapters:
  - title: "Från VMware till OpenStack"
    time: 0
    timeFormatted: "0:00"
  - title: "Så hänger de två miljöerna ihop"
    time: 33
    timeFormatted: "0:33"
  - title: "Migrering utan agent på Windows-servern"
    time: 71
    timeFormatted: "1:11"
  - title: "Fyra saker att förbereda inför flytten"
    time: 92
    timeFormatted: "1:32"
  - title: "Diskåtkomst utan extra installationer"
    time: 159
    timeFormatted: "2:39"
  - title: "NetBird och reglerna i brandväggen"
    time: 174
    timeFormatted: "2:54"
  - title: "Så arbetar Coriolis i Safespring Compute"
    time: 225
    timeFormatted: "3:45"
  - title: "Replikering och övergång till KVM"
    time: 253
    timeFormatted: "4:13"
  - title: "Vad finns kvar av VMware Tools?"
    time: 283
    timeFormatted: "4:43"
  - title: "SQL Server och byte av backupagent"
    time: 314
    timeFormatted: "5:14"
  - title: "Kontroll av databasen efter flytten"
    time: 356
    timeFormatted: "5:56"
---

Vi använde Coriolis för att kopiera Windows-serverns diskar från VMware till Safespring Compute. Det krävde ingen agent på Windows-servern.

De två miljöerna låg i separata nät. Vi kopplade ihop dem tillfälligt med en krypterad förbindelse via NetBird. Eftersom NetBird-noden i det externa datacentret startade anslutningen behövde vi inte öppna brandväggen för nya inkommande anslutningar från internet.

{{< diagram-zoom src="/img/graphics/vmware-to-openstack.png" title="Från VMware till Safespring Compute" alt="Windows-servern i VMware visas till vänster och NetBird i mitten. Till höger visas Coriolis och den nya KVM-servern hos Safespring." >}}

## Fyra saker att ordna före flytten

Gå igenom listan i god tid tillsammans med den som sköter er VMware-miljö.

- **Servicekonto.** Kontot i vSphere eller ESXi behöver läsbehörighet till inventariet, datalagren och diskarna. Det ska också kunna skapa och ta bort ögonblicksbilder (snapshots).
- **Changed Block Tracking.** Aktivera funktionen på diskarna. Efter den första kopieringen behöver Coriolis då bara överföra de block som har ändrats.
- **Nätverksåtkomst.** Kontrollera att det går att slå upp ESXi-värdens namn och nå både API:et och dataporten från Safespring via NetBird.
- **Tid för övergången.** Kom överens om när ni kan stänga av Windows-servern i VMware och starta den i Safespring Compute.

## Så kontrollerade vi databasen

Vi körde SQL Servers konsistenskontroll (`DBCC CHECKDB`) före och efter flytten. Båda körningarna gick igenom utan anmärkning. Vi jämförde också antalet rader i varje tabell i databasen AdventureWorks. Antalet stämde i alla 72 tabeller, med totalt 1 160 837 rader.
