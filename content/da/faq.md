---
language: "da"
title: "Ofte stillede spørgsmål om Safespring, datacentre og vores drift"
section: "Om Safespring"
date: 2023-01-07T13:58:58+01:00
draft: false
intro: "Vores datacentre lever op til dine høje krav til driftssikkerhed og tilgængelighed. Du får samtidig en klimavenlig løsning, da vores datacentre drives 100 procent af strøm fra vedvarende energikilder."
background: "/safespring-datacenter-map-background.svg"
sidebarlinkname: "Vores sikkerhed (pdf)"
sidebarlinkurl: "/documents/safespring-datacenter-security.pdf"
socialmedia: "safespring-datacenter.jpg"
ai: true
slug: "frequently-asked-questions"
---
<div itemscope itemtype="https://schema.org/FAQPage">

## Spørgsmål om compliance

<div>

{{% question question="Hvordan overholder I GDPR?" %}}
Safespring følger europæisk lovgivning og hjælper vores kunder med at undgå overførsel af personoplysninger til tredjelande.
{{% /question %}}

{{% question question="Hvem er kontaktperson for spørgsmål om informationssikkerhed?" %}}
Amelia Andersdotter er din kontaktperson for alle spørgsmål om informationssikkerhed. Du kan kontakte hende på amelia.andersdotter @safespring.com.
{{% /question %}}

{{% question question="Kan jeg gennemgå jeres sikkerhedsarbejde?" %}}
Ja, hos Safespring er vi stolte af vores arbejde med informationssikkerhed og tilbyder mulighed for at gennemgå vores procedurer. Vi er i gang med at blive certificeret i henhold til standarden ISO27001. For mere information, send en e-mail til info@safespring.com og bed om Safesprings Cloud Controls.
{{% /question %}}

{{% question question="Hvilke underleverandører bruger I, og til hvilket formål?" %}}
For information om hvilke underleverandører vi bruger, og til hvilke formål, kontakt os og bed om vores "Data Processing Agreement" Appendix 1 - Instructions and sub-processors. Valget af underleverandører træffes omhyggeligt med hensyn til sikkerhed, kvalitet og pålidelighed.
{{% /question %}}

{{% question question="Tilbyder I DPA-aftaler?" %}}
Ja, vi tilbyder DPA-aftaler. For at få en kopi af dokumentet, kontakt os og bed om "General terms and conditions".
{{% /question %}}

</div>

## Spørgsmål om vores datacentre

<div>

{{% question question="Hvilke geografiske muligheder tilbyder I for datalagring?" %}}
Vi har adgang til tre sikre datacentre, to i Stockholm (STO1 og STO2) og ét i Oslo (OSL1), så vores kunder kan vælge den geografiske placering, der passer bedst til deres behov.
{{% /question %}}

{{% question question="Hvilken tilgængelighed garanterer I?" %}}
Vores SLA angiver mål for oppetid pr. kalendermåned for hver tjeneste.

- Compute (IaaS), netværk og bloklagring – **99,99 %**
- Kontrolplanet i Kubernetes – **99,95 %**
- Objektlagring (S3) – **99,95 %**
- Backup – **99,9 %**

For worker-noder i Kubernetes gælder målet for Compute. Målene giver ingen garanti for hele din applikations oppetid. Se vores [Service Level Agreement](/compliance/service_level_agreement/) for omfang, målemetode, undtagelser og kompensation.
{{% /question %}}

{{% question question="Har I en informationssikkerhedspolitik?" %}}
Ja, vi har en informationssikkerhedspolitik, der beskriver vores tiltag og retningslinjer til beskyttelse af følsomme oplysninger og personoplysninger. For at få adgang til vores informationssikkerhedspolitik, kontakt os og bed om "Safespring Information Security Guidelines".
{{% /question %}}

{{% question question="Hvordan håndteres fysisk adgang til datacentrene?" %}}
Fysisk adgang til vores datacentre er reguleret af strenge sikkerhedsprocedurer. Alle besøg skal forhåndsregistreres hos datahaladministrationen, og besøgende skal fremvise gyldigt ID. Ved ankomst til datacentret modtager den besøgende et midlertidigt nøglekort med pinkode, som kun virker til den specifikke hal og det specifikke bur, hvor vores udstyr er placeret.

For at sikre højeste sikkerhed har Safespring den højeste sikkerhedsklassificering i henhold til MSB's Tier 3. Datacentret er bygget efter standarder, der er specifikt designet til tilgængelighedskrav i henhold til Tier-3, MSB's højeste fysiske klassificering for datacentre. Dette omfatter sikkerhedsforanstaltninger som seks forskellige trin (pigtråd, fysiske vagter, forskellige sikkerhedsniveauer, før man når frem til serverne), 24/7 TV-overvågning, sikkerhedsvagter, adgangsbarrierer som f.eks. sluser med fingeraftrykslæsere og kontaktløse nøglekort med biometriske læsere.

For mere information om Safesprings datasentersikkerhed, læs vores dokument "Safespring Datacenter Security" på følgende link: [Safespring Datacenter-sikkerhed](/documents/safespring-datacenter-security.pdf).
{{% /question %}}

{{% question question="Redundans for strømforsyning, køling og netværk?" %}}
Ja. Datahallerne har backup-strømsystemer, der gør datacentret uafhængigt af elnettet. Branddetektion med luftanalyse, serverhaller med IT-venlige slukningssystemer, og brandalarmer direkte forbundet til vagtcentralen. Drevet af 100 % grøn strøm.

Rumtemperaturen må ikke variere uden for intervallet +18 °C til +23 °C. Rummet skal være udstyret med ventilation og køleanlæg (af typen præcisionskøling). Der bør anvendes køling under hævet gulv. Ventilations- og/eller klimasystemet bør skabe overtryk. Der skal være temperaturalarmer, forbundet til virksomhedens almindelige alarmovervågning.

Der bør anvendes udstyr til regulering af rummets luftfugtighed. Risiko for væskelækage fra kølesystemet skal tages i betragtning. Tilluften og luft, der passerer gennem klimasystemer, skal filtreres. Disse filtre skal udskiftes regelmæssigt. Tilluftskanaler skal være udstyret med røgdetektorer forbundet til brandspjæld eller automatiske ventilatorstop. Luftudskiftningen bør dimensioneres efter arbejdsmiljøkravene til det antal personer, der forventes at opholde sig kontinuerligt i rummet. Nød-køling (ekstra kølemedium) skal være til rådighed for at sikre kontinuerlig drift. Kølekapaciteten for rummets kølesystem bør undersøges, men bør dimensioneres til mindst 2 kilowatt pr. kvadratmeter areal.

Læs mere om [Safespring Datacenter-sikkerhed](/documents/safespring-datacenter-security.pdf).
{{% /question %}}

{{% question question="Tilbyder I et DR-site?" %}}
Ja, vi tilbyder mulighed for at bruge flere lokationer som en del af jeres Disaster Recovery-strategi. Kunden vælger, hvilken lokation der skal fungere som deres DR-site.
{{% /question %}}

{{% question question="Har I rutiner for at teste redundans?" %}}
Ja, vi gennemfører regelmæssige test af redundans via vores datacenterleverandører.
{{% /question %}}

</div>

## Spørgsmål om informationssikkerhed

<div>
	
{{% question question="Er I certificeret efter ISO 27001?" %}}
Ja. Safespring er certificeret efter ISO 27001 og arbejder systematisk med informationssikkerhed gennem et ledelsessystem for informationssikkerhed. Læs mere på siden om <a href="/compliance/iso-27001/">ISO 27001-certificeringen</a>.
{{% /question %}}

{{% question question="Har I en rutine for håndtering af ændringer i adgangsrettigheder?" %}}
Ja, vi har en rutine for håndtering af ændringer i adgangsrettigheder, når en medarbejder skifter stilling eller forlader virksomheden. Vi bruger hardware-nøgler som en sikker metode til at tilbagekalde adgangsrettigheder.
{{% /question %}}

{{% question question="Har I en kontinuitetsplan?" %}}
Ja, vi har en kontinuitetsplan på plads.
{{% /question %}}

{{% question question="Er der ekstern gennemgang af jeres informationssikkerhedsarbejde?" %}}
Ja, Safespring har en ekstern databeskyttelsesrådgiver (DPO), der gennemgår virksomhedens informationssikkerhedsarbejde for at sikre, at det overholder gældende databeskyttelseslovgivning og standarder for informationssikkerhed.
{{% /question %}}

</div>

## Spørgsmål om vores tjenester og drift

<div>
	
{{% question question="Tilbydes beskyttelse af data i hvile?" %}}
Ja, vi tilbyder diskkryptering for at beskytte data i hvile.
{{% /question %}}

{{% question question="Adgang til indholdet i kundens produktionssystemer eller databaser?" %}}
Ja.
{{% /question %}}

{{% question question="Har I en backup- og gendannelsesrutine?" %}}
Ja. Vi har backup- og gendannelsesrutiner for vores egne systemer. For kundedata kan dette købes som en service, men kunden er ansvarlig for gendannelsesrutinen.
{{% /question %}}

{{% question question="Er der etablerede rutiner for hændelseshåndtering?" %}}
Ja, vi har etablerede rutiner for hændelseshåndtering, der omfatter en struktureret proces til håndtering og afhjælpning af forskellige typer sikkerhedshændelser, herunder hændelsesanalyse, kommunikation, genopretning og rapportering. Disse rutiner sikrer, at vi hurtigt og effektivt kan håndtere og løse sikkerhedshændelser og minimere deres påvirkning af vores kunders tjenester og data.
{{% /question %}}

{{% question question="Er produktionsmiljøet beskyttet mod eksterne miljøtrusler?" %}}
Ja.
{{% /question %}}

{{% question question="Udføres sårbarhedsscanninger for at sikre, at tekniske sårbarheder håndteres?" %}}
Ja, vi udfører regelmæssige sårbarhedsscanninger for at sikre, at tekniske sårbarheder håndteres og afhjælpes.
{{% /question %}}

{{% question question="Findes der IPS/IDS/IDPS?" %}}
Tilgængeligt som tilvalg via Safesprings partnere.
{{% /question %}}

{{% question question="Har I separate netværk til administration af virtuelle værter?" %}}
Ja, vi har et separat netværk til administration af virtuelle værter for at sikre en høj sikkerhedsstandard og minimere risikoen for sikkerhedshændelser.
{{% /question %}}

{{% question question="Hvad indgår i jeres SLA (Service Level Agreement)?" %}}
Vores [Service Level Agreement](/compliance/service_level_agreement/) beskriver de omfattede tjenester, målene for oppetid pr. kalendermåned, hvordan vi måler nedetid, og hvilken kompensation du kan anmode om, hvis målene ikke nås. Undtagelserne omfatter blandt andet planlagt vedligeholdelse og hardwarefejl, der påvirker en enkelt Compute-vært. Du har ansvar for at overvåge dine instanser og kontrollere, at tjenesterne fungerer efter en afbrydelse. Du finder kontaktoplysninger, prioriteringer og svartider i vores [supportproces](/compliance/support_process/).
{{% /question %}}

</div></div>
