---
title: "Safespring tar inte ut några trafikavgifter"
date: "2023-03-20"
lastmod: "2026-11-11"
intro: "Egress cost, eller avgifter för utgående trafik, kan påverka både molnkostnaden och valet av leverantör. Hos oss ingår trafiken i priset för våra egna infrastrukturtjänster."
draft: false
tags: ["Svenska"]
showthedate: true
card: "safespring_card_46.svg"
eventbild: ""
socialmediabild: ""
section: "blog"
language: "sv"
toc: ""
sidebarlinkname: "Se demo"
sidebarlinkurl: "/demo/compute/"
sidebarlinkname2: "Kontakta oss"
sidebarlinkurl2: "/kontakt/"
aliases:
  - /blogg/2023/2023-03-egress-cost/
  - /blogg/2023-03-egress-cost/
---

*Uppdaterad den 11 november 2026. Ursprungligen publicerad den 20 mars 2023.*

{{< egress-comparison >}}

{{< ingress >}}
Egress cost refererar till kostnaden för att skicka data från molnet till en användares enhet eller en annan molntjänst utanför det specifika molnet.
{{< /ingress >}}

Kostnaden för att överföra data är en viktig faktor att ta hänsyn till när man använder molntjänster. Genom att vara medveten om trafikavgifterna och planera för dem i förväg kan man undvika oönskade kostnader och använda molntjänster mer kostnadseffektivt.

## Varför är egress cost en viktig faktor att beakta när man använder molntjänster?

För det första kan det bli en oväntad kostnad för användare som inte är medvetna om den. Avgifter för utgående trafik kan bli en betydande post i ett företags budget, och kostnaden kan vara svår att förutsäga eller planera för. För det andra kan den påverka valet av IaaS-leverantör. Eftersom trafikavgifterna skiljer sig åt mellan molnleverantörer kan de påverka vilket alternativ som är mest kostnadseffektivt för en viss organisation eller användning.

Trafikkostnader kan också bidra till inlåsning och påverka hur en organisation flyttar och använder sina data. [AWS](https://aws.amazon.com/ec2/faqs/), [Azure](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/cancel-azure-subscription) och [Google Cloud](https://cloud.google.com/exit-cloud) erbjuder numera avgiftsfri utflyttning under särskilda villkor, medan löpande trafik fortfarande kan kosta. Det är därför viktigt att överväga både direkta och indirekta kostnader när man väljer molnleverantör.

## Varför tar vi inte ut trafikavgifter?

Vi tror på vikten av öppna standarder och programvara med öppen källkod för att främja innovation, samarbete och frihet inom IT-branschen. Genom att använda öppna standarder och öppen källkod kan vi erbjuda en flexibel och skalbar molnlösning som går att anpassa efter våra kunders behov och önskemål.

Vi tror också på vikten av digital suveränitet, vilket innebär att du ska ha kontroll över dina egna data. Med [Safespring Compute]({{% relref "/services/compute.md" %}}) erbjuder vi molninfrastruktur som bygger på OpenStack, en öppen plattform för molntjänster.

Genom att fokusera på öppna standarder, öppen källkod och datasuveränitet vill vi erbjuda en pålitlig och flexibel molnlösning där du har kontroll över dina data. I våra egna infrastrukturtjänster [ingår både inkommande och utgående trafik i priset]({{% relref "/price.md" %}}#natverk).

{{% horisontal-card image="/img/graphics/safespring-image.svg" linkref="/services/compute.md" linktext="Läs mer om Compute" cardtitle="Virtuella servrar med OpenStack" text="Vi erbjuder virtuella servrar med OpenStack. Inkommande och utgående trafik ingår i priset." %}}
