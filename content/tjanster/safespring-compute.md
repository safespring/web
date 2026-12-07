---
title: "Svensk OpenStack IaaS för reglerade verksamheter"
metatitle: "OpenStack IaaS i Sverige och Norden | Safespring Compute"
intro: "Safespring Compute är en svensk och europeisk IaaS-plattform för virtuella servrar, automation och skalbar infrastruktur med dataplacering i Norden och tydlig kontroll."
cardtitle: "Compute"
cardintro: "OpenStack-baserad IaaS med kontroll, automation och drift från Norden."
language: "Se"
documentation: "Compute"
cardicon: "fa-solid fa-server"
cardcolor: "#417DA5"
cardorder: "3"
date: 2022-12-07T13:58:58+01:00
draft: false
background: "safespring-compute-background.svg"
form: "yes"
sidebarlinkname: "Se demo"
sidebarlinkurl: "/demo/compute/"
sidebarlinkname2: "Pris för Compute"
sidebarlinkurl2: "/pris/#safespring-compute"
socialmedia: "safespring-compute.jpg"
sidebarimage: "safespring-fredric.webp"
sidebartext: "Vill du prata om tjänsten? Jag heter Fredric Wallsten, ta gärna kontakt med mig om du har några frågor."
sidebarphone: "+46855107370"
sidebarmail: "hello@safespring.com"
aliases:
    - /compute/
    - /safespring-compute/
devops: ""
section: "Public Cloud"
megamenu: "yes"
---

{{< icon-block-container >}}
    {{< icon-block icon="fa-solid fa-server" text="Central blocklagring" link="#central-blocklagring" color="#195F8C" >}}
    {{< icon-block icon="fa-solid fa-user-lock" text="Data Sovereignty" link="" color="#32cd32" >}}
    {{< icon-block icon="fa-solid fa-lock-open" text="No vendor lock-in" link="" color="#195F8C" >}}
    {{< icon-block icon="fa-solid fa-chart-line" text="Skalbar infrastruktur" link="" color="#3C9BCD" >}}
    {{< icon-block icon="fa-solid fa-code" text="Open source" link="" color="#3C9BCD" >}}
    {{< icon-block icon="fa-solid fa-cloud-upload-alt" text="99,99 % enligt SLA" link="#tillganglighet-och-sla" color="#32cd32" >}}
{{< /icon-block-container >}}


## OpenStack-baserad IaaS i Sverige

{{< ingress >}}
Safespring Compute ger organisationer en flexibel infrastrukturplattform för virtuella servrar, automation och skalbar drift utan hyperscaler-inlåsning.
{{< /ingress >}}

Med Safespring kan du skapa, starta och stoppa virtuella maskiner med bara några få enkla steg. Det är enkelt att anpassa efter dina behov tack vare vår självbetjäning och fullständiga automation.

### Tillgänglighet och SLA {#tillganglighet-och-sla}

Compute (IaaS), nätverk och blocklagring har ett tillgänglighetsmål på **99,99 % per kalendermånad**, enligt Safesprings [Service Level Agreement](/compliance/service_level_agreement/). Avtalet beskriver mätning, undantag och kompensation. Bland annat undantas hårdvarufel som påverkar en enskild compute-värd. Kunden ansvarar för applikationens redundans och för att övervaka sina egna instanser.

### Din data är GDPR säker

Vi erbjuder högsta nivå av säkerhet och tillgänglighet med våra datahallar belägna inom Sveriges gränser. Safespring Compute är flexibel, automatiserad och ger dig enklare efterlevnad av lagar och regler kring datalagring. Alla data lagras på krypterade hårddiskar.

Med Safespring Compute får du tillgång till marknadsledande molnteknologi direkt ifrån våra säkra och tillförlitliga datahallar i Sverige. Din data stannar inom landets gränser, vilket ger extra datasäkerhet.

{{< distance >}}

{{% custom-card image="/img/card/safespring-move-from-vmware.svg" cardtitle="Få en kostnadsfri bedömning för att migrera dina VMware-workloads till Safespring" %}}
Safespring hjälper dig migrera från VMware till Safespring, kostnadsfritt och anpassat efter dina behov. Bedömningen inkluderar att identifiera era nuvarande VMware-produkter, bedöma automationsnivåer och skapa ett koncepttest för migration.

{{< localbutton icon="fa fa-external-link" text="Starta bedömningen" link="https://next.safespring.com/apps/forms/s/miJx5AFAb988X5EjwCLF5LGd" >}}

{{% /custom-card %}}

{{< distance >}}

### Samarbeta effektivt med Safespring Compute
Vår tjänst underlättar samarbete mellan olika avdelningar eller grupper, förenklar IT-hantering och tillför effektivitet till din organisation.


### Byggt på öppen källkod
Safespring Compute är byggd på Open Source, vilket möjliggör för företag och organisationer att dela på produktutvecklingen och innovation. Detta gynnar alla parter - företag, organisationer och slutanvändare.

{{% accordion title="VPN tjänster" %}}

Med Safespring Compute kan du stärka din organisation med robusta och flexibla VPN-alternativ som WireGuard och ZeroTier. Vår automatiserade lösning för WireGuard VPN-servrar ger en säker och effektiv startpunkt för åtkomst till privata nätverk från vilken plats som helst, perfekt för företag som kräver fjärråtkomst och hög datasekretess. WireGuard erbjuder en strömlinjeformad och lättkonfigurerad VPN-arkitektur som garanterar att dina företagsdata är säkra och åtkomliga oavsett var dina anställda befinner sig.

För organisationer som söker en ännu mer skalbar VPN-lösning är ZeroTier ett utmärkt alternativ. Med ZeroTier kan du enkelt skapa virtuella nätverk med krypterade tunnlar, som möjliggör säker och omedelbar kommunikation mellan noder globalt. Denna plattform är idealisk för snabb konfiguration och enkel skalbarhet, utan behovet av traditionell VPN-hårdvara eller komplexa installationsprocesser.

På Safespring är vi stolta över att erbjuda dessa avancerade VPN-möjligheter integrerade direkt i vår Compute-plattform. Med bara några få klick kan du konfigurera och deploya en fullständig VPN-lösning som stöder både WireGuard och ZeroTier, vilket säkerställer att din organisation alltid har tillgång till säkra och flexibla nätverksalternativ.

[Läs mer i vår dokumentation](https://docs.safespring.com/compute/vpn/).

{{% /accordion %}}

{{< accordion-script >}}

## Central blocklagring

{{< ingress >}}
Vår centraliserade blocklagring erbjuder säker och flexibel lagringskapacitet som är separerad från de noder där dina instanser körs. 
{{< /ingress >}}

Detta möjliggör hög tillgänglighet och tillförlitlighet. Genom ett distribuerat Ceph-kluster kan vi garantera optimal prestanda och skalbarhet för dina specifika behov. Våra blocklagringsalternativ finns i två varianter, anpassade för olika användnings­områden: FAST och LARGE.

{{< icon-block-horisontal color="#195F8C" icon="fas fa-rocket" text="FAST" description="Vår FAST-lagring är optimerad för prestanda och designad för applikationer som kräver låga latenser och höga IOPS (Input/Output Operations Per Second). Den är idealisk för databaser, virtuella maskiner och andra prestandakritiska applikationer som kräver snabb responstid och pålitlig tillgänglighet." >}}
{{< icon-block-horisontal color="#195F8C" icon="fas fa-hdd" text="LARGE" description="LARGE-lagringen är designad för att erbjuda kostnadseffektiv blocklagring med hög kapacitet. Det är det perfekta valet för applikationer där lagringskapacitet prioriteras framför prestanda, såsom arkivering, säkerhetskopior och hantering av stora datamängder där kostnad per gigabyte är en avgörande faktor." >}}
{{< distance >}}

{{< video "https://s3.sto1.safedc.net/a489f53964f14fe897308b4243d7138d:processedvideos/safespring-demo-instans-svenska/master.m3u8" "/img/card/safespring-demo-instans-svenska.webp" >}}
{{< distance >}}

{{< horisontal-card image="/img/card/safespring-image.svg" cardtitle="NIS 2 direktivet" link="/gdpr" linktext="Safesprings säkerhet" text="NIS 2 direktivet utökar kraven på företag inom kritiska sektorer att implementera riskhanteringsstrategier, säkerställa incidenthantering och kontinuitet, samt garantera leverantörskedjans säkerhet." >}}


## OpenStack och Kubernetes
OpenStack och Kubernetes gör det enkelt att automatisera och skalera din applikationsuppsättning. Oavsett var du väljer att köra dina applikationer kan Safespring erbjuda en enhetlig och smidig lösning.

Även om vår plattform är baserad på öppen källkod och Linux, stödjer vi även Windows på våra virtuella maskiner. Safespring samarbetar med CloudBase för att erbjuda startklara Windows-avbildningar, så att du snabbt kan komma igång.

{{< readfile "Vad är IaaS?" "/content/read-more/iaas-vs-colocation.md" >}}


{{< distance >}}

{{< horisontal-card image="/img/card/safespring-scaleut_use-case-ebba.webp" cardtitle="Ebba från Scaleout som samarbetat med Safespring berättar om vikten av hantering av känslig data " link="/tjanster/case/scaleout/" linktext="Läs Use Case" text="“Eftersom maskininlärning och AI-initiativ av detta slaget kräver hantering av stora mängder känslig data, är det viktigt att företag har kontroll och kan förlita sig på en pålitlig leverantör med hög datasäkerhet och integritet.”" >}}

{{< distance >}}
