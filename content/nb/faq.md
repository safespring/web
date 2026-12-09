---
language: "nb"
title: "Ofte stilte spørsmål om Safespring, datasentre og driften vår"
section: "Om Safespring"
date: 2023-01-07T13:58:58+01:00
draft: false
intro: "Våre datasentre oppfyller dine høye krav til driftssikkerhet og tilgjengelighet. Du får også en klimavennlig løsning, ettersom datasentrene våre drives 100 prosent av strøm fra fornybare energikilder."
background: "/safespring-datacenter-map-background.svg"
sidebarlinkname: "Vår sikkerhet (pdf)"
sidebarlinkurl: "/documents/safespring-datacenter-security.pdf"
socialmedia: "safespring-datacenter.jpg"
ai: true
slug: "frequently-asked-questions"
---
<div itemscope itemtype="https://schema.org/FAQPage">

## Spørsmål om etterlevelse

<div>

{{% question question="Hvordan etterlever dere GDPR?" %}}
Safespring følger europeisk lovgivning og hjelper kundene våre å unngå overføring av personopplysninger til tredjeland.
{{% /question %}}

{{% question question="Hvem er kontaktperson for spørsmål om informasjonssikkerhet?" %}}
Amelia Andersdotter er kontaktpersonen din for alle spørsmål om informasjonssikkerhet. Du kan nå henne på amelia.andersdotter @safespring.com.
{{% /question %}}

{{% question question="Kan jeg gjennomgå sikkerhetsarbeidet deres?" %}}
Ja, hos Safespring er vi stolte av arbeidet vårt med informasjonssikkerhet og tilbyr mulighet til å gjennomgå våre prosedyrer. Vi er i prosess med å sertifisere oss i henhold til standarden ISO 27001. For mer informasjon, send en e-post til info@safespring.com og be om Safesprings Cloud Controls.
{{% /question %}}

{{% question question="Hvilke underleverandører bruker dere og til hvilket formål?" %}}
For informasjon om hvilke underleverandører vi bruker og til hvilke formål, vennligst kontakt oss og be om vårt "Data Processing Agreement" Appendix 1 - Instructions and sub-processors. Valg av underleverandører gjøres nøye med hensyn til sikkerhet, kvalitet og pålitelighet.
{{% /question %}}

{{% question question="Tilbyr dere DPA-avtaler?" %}}
Ja, vi tilbyr DPA-avtaler. For å få en kopi av dokumentet, kontakt oss og be om "General terms and conditions".
{{% /question %}}

</div>

## Spørsmål om datasentrene våre

<div>

{{% question question="Hvilke geografiske alternativer tilbyr dere for datalagring?" %}}
Vi har tilgang til tre sikre datasentre, to i Stockholm (STO1 og STO2) og ett i Oslo (OSL1), slik at kundene våre kan velge den geografiske plasseringen som passer best for deres behov.
{{% /question %}}

{{% question question="Hvilken tilgjengelighet garanterer dere?" %}}
SLA-en angir mål for oppetid per kalendermåned for hver tjeneste.

- Compute (IaaS), nettverk og blokklagring – **99,99 %**
- Kontrollplanet i Kubernetes – **99,95 %**
- Objektlagring (S3) – **99,95 %**
- Backup – **99,9 %**

For worker-noder i Kubernetes gjelder målet for Compute. Målene gir ingen garanti for oppetiden til hele applikasjonen din. Se vår [Service Level Agreement](/compliance/service_level_agreement/) for omfang, målemetode, unntak og kompensasjon.
{{% /question %}}

{{% question question="Har dere en policy for informasjonssikkerhet?" %}}
Ja, vi har en informasjonssikkerhetspolicy som beskriver våre tiltak og retningslinjer for å beskytte sensitiv informasjon og personopplysninger. For å få tilgang til informasjonssikkerhetspolicyen vår, vennligst kontakt oss og be om "Safespring Information Security Guidelines".
{{% /question %}}

{{% question question="Hvordan håndteres fysisk adgang til datasentrene?" %}}
Fysisk adgang til datasentrene våre reguleres av strenge sikkerhetsprosedyrer. Alle besøk må forhåndsregistreres hos administrasjonen for datahallene, og besøkende må fremvise gyldig legitimasjon. Ved ankomst til datasenteret får besøkende et midlertidig nøkkelkort med en PIN-kode som bare fungerer for den aktuelle hallen og det aktuelle buret der utstyret vårt står.

For å sikre høyest mulig sikkerhetsnivå har Safespring høyeste sikkerhetsklassifisering i henhold til MSBs Tier 3. Datasenteret er bygget etter standarder spesielt utformet for tilgjengelighetskrav i henhold til Tier-3, MSBs høyeste fysiske klassifisering for datasentre. Dette inkluderer sikkerhetstiltak som seks ulike trinn (piggtråd, fysiske vakter, ulike sikkerhetsnivåer før man når serverne), kameraovervåkning 24/7, sikkerhetsvakter, adgangsbarrierer som sluser med fingeravtrykkslesere, samt kontaktløse nøkkelkort med biometriske lesere.

For mer informasjon om Safesprings datasentersikkerhet, vennligst les dokumentet "Safespring Datacenter Security" på følgende lenke: [Safespring datasentersikkerhet](/documents/safespring-datacenter-security.pdf).
{{% /question %}}

{{% question question="Redundans for strømforsyning, kjøling og nettverk?" %}}
Ja. Datahallene har reservesystemer for strøm som gjør datasenteret uavhengig av strømnettet. Brannvarsling med luftanalyse, serverhaller med IT-vennlige slukkesystemer og brannalarmer direkte tilknyttet alarmsentral. Drevet av 100 % grønn strøm.

Romtemperaturen må ikke variere utenfor temperaturgrensene +18 °C til +23 °C. Rommet skal være utstyrt med ventilasjon og kjøleenheter (av typen presisjonskjøling). Kjøling i dobbeltgulv bør brukes. Ventilasjons- og/eller klimasystemet bør gi positivt trykk. Temperaturalarmer, tilkoblet selskapets ordinære alarmovervåking, må finnes.

Det bør brukes utstyr for å regulere rommets luftfuktighet. Risiko for væslekkasje fra kjølesystemet må vurderes. Tilluft og luft som passerer gjennom klimautstyr må filtreres. Disse filtrene må byttes jevnlig. Tilluftskanaler skal være utstyrt med røykdetektorer koblet til brannspjeld eller automatisk viftestopp. Luftutskifting bør dimensjoneres etter kravene i arbeidsmiljøet for antall personer som er ment å være kontinuerlig til stede i rommet. Nødkjøling (tilleggskjølemedium) må være tilgjengelig for å sikre kontinuerlig drift. Kapasiteten til rommets kjølesystem bør undersøkes, men bør dimensjoneres til minst 2 kilowatt per kvadratmeter areal.

Les mer om [Safespring datasentersikkerhet](/documents/safespring-datacenter-security.pdf).
{{% /question %}}

{{% question question="Tilbyr dere et DR-site?" %}}
Ja, vi tilbyr muligheten til å bruke flere lokasjoner som del av din Disaster Recovery (DR)-strategi. Kunden velger hvilken lokasjon som skal fungere som deres DR-site.
{{% /question %}}

{{% question question="Har dere rutiner for å teste redundans?" %}}
Ja, vi har jevnlige tester av redundans hos våre datasenterleverandører.
{{% /question %}}

</div>

## Spørsmål om informasjonssikkerhet

<div>
	
{{% question question="Er dere sertifisert i henhold til ISO 27001?" %}}
Ja. Safespring er sertifisert i henhold til ISO 27001 og arbeider systematisk med informasjonssikkerhet gjennom et ledelsessystem for informasjonssikkerhet. Les mer på siden om <a href="/compliance/iso-27001/">ISO 27001-sertifiseringen</a>.
{{% /question %}}

{{% question question="Har dere rutiner for å håndtere endringer i tilgangsrettigheter?" %}}
Ja, vi har en rutine for å håndtere endringer i tilgangsrettigheter når en medarbeider bytter stilling eller slutter i selskapet. Vi bruker maskinvarebaserte sikkerhetsnøkler som en sikker metode for blant annet å kunne inndra tilganger.
{{% /question %}}

{{% question question="Har dere en kontinuitetsplan?" %}}
Ja, vi har en kontinuitetsplan på plass.
{{% /question %}}

{{% question question="Foretas det ekstern gjennomgang av informasjonssikkerhetsarbeidet deres?" %}}
Ja, Safespring har et eksternt personvernombud (DPO) som gjennomgår selskapets informasjonssikkerhetsarbeid for å sikre at det er i samsvar med gjeldende personvernlovgivning og standarder for informasjonssikkerhet.
{{% /question %}}

</div>

## Spørsmål om tjenestene og driften vår

<div>
	
{{% question question="Tilbys beskyttelse av data i ro?" %}}
Ja, vi tilbyr diskkryptering for å beskytte data i ro.
{{% /question %}}

{{% question question="Tilgang til innholdet i kundens produksjonssystemer eller databaser?" %}}
Ja.
{{% /question %}}

{{% question question="Har dere rutiner for sikkerhetskopiering og gjenoppretting?" %}}
Ja. Vi har rutiner for sikkerhetskopiering og gjenoppretting for våre egne systemer. For kundedata kan dette kjøpes som en tjeneste, men kunden er ansvarlig for gjenopprettingsrutinen.
{{% /question %}}

{{% question question="Har dere etablerte rutiner for hendelseshåndtering?" %}}
Ja, vi har etablerte rutiner for hendelseshåndtering som inkluderer en strukturert prosess for håndtering og oppfølging av ulike typer sikkerhetshendelser, inkludert hendelsesanalyse, kommunikasjon, gjenoppretting og rapportering. Disse rutinene sikrer at vi raskt og effektivt kan håndtere og løse sikkerhetshendelser og minimere påvirkningen på kundenes tjenester og data.
{{% /question %}}

{{% question question="Er produksjonsmiljøet beskyttet mot ytre miljøtrusler?" %}}
Ja.
{{% /question %}}

{{% question question="Utføres sårbarhetsskanninger for å sikre at tekniske sårbarheter håndteres?" %}}
Ja, vi gjennomfører jevnlig sårbarhetsskanninger for å sikre at tekniske sårbarheter håndteres og lukkes.
{{% /question %}}

{{% question question="Finnes IPS/IDS/IDPS?" %}}
Tilgjengelig som et tilvalg via Safesprings partnere.
{{% /question %}}

{{% question question="Har dere separate nettverk for administrasjon av virtuelle verter?" %}}
Ja, vi har et separat nettverk for administrasjon av virtuelle verter for å sikre høy sikkerhetsstandard og minimere risikoen for sikkerhetshendelser.
{{% /question %}}

{{% question question="Hva er inkludert i SLA-en deres (Service Level Agreement)?" %}}
Vår [Service Level Agreement](/compliance/service_level_agreement/) beskriver hvilke tjenester som omfattes, målene for oppetid per kalendermåned, hvordan vi måler nedetid og hvilken kompensasjon du kan kreve dersom målene ikke nås. Unntakene omfatter blant annet planlagt vedlikehold og maskinvarefeil som rammer én enkelt Compute-vert. Du har ansvar for å overvåke egne instanser og kontrollere at tjenestene fungerer etter et avbrudd. I [supportprosessen](/compliance/support_process/) finner du kontaktinformasjon, prioriteringer og svartider.
{{% /question %}}

</div></div>
