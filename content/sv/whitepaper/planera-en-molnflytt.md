---
title: "Planera en molnflytt – steg för steg"
slug: "planera-en-molnflytt"
intro: "Hur tar ni reda på om en verksamhetskritisk tjänst går att flytta? Följ de åtta stegen för att kartlägga beroenden, jämföra kostnader och pröva den nya driftmiljön innan ni tar den i bruk."
section: "White Paper"
language: "sv"
date: 2026-12-09
draft: false
outputs: ["HTML", "PRINT"]
tags: ["Svenska"]
toc: "Innehåll"
guide: "flytt"
---
{{< guide-tools >}}

Samla dem som ansvarar för tjänsten, infrastrukturen och de avtal som berörs. Välj en arbetsuppgift som måste fungera efter flytten. Låt någon som utför den till vardags vara med och utforma provet.

I guiden följer vi två fiktiva förvaltningar som delar ett ärendesystem. De vill byta driftmiljö utan att ändra vilka ärenden varje handläggare får läsa. Ni kan använda samma arbetssätt för andra tjänster där flera organisationer delar en plattform.

## 1. Bestäm vad provet ska visa

Skriv ner vilka delar av tjänsten ni tänker flytta och vilka som blir kvar. Ange vem som får godkänna resultatet. Bestäm också hur länge verksamheten kan klara sig utan tjänsten och hur mycket information som får gå förlorad vid ett avbrott.

**I exemplet** flyttar förvaltningarna en kopia av applikationen, databasen och bilagorna. De behåller sina egna inloggningstjänster. En handläggare vid den första förvaltningen ska kunna öppna ett ärende, läsa en bilaga och registrera ett beslut. En handläggare vid den andra förvaltningen ska nekas åtkomst till samma ärende.

## 2. Följ en användare genom systemen

Följ vad som händer från det att användaren loggar in tills arbetsuppgiften är klar. Anteckna vilka tjänster som anropas, vem som driver dem och vilka behörigheter de kräver. Gå också igenom det som sker utanför arbetstid, exempelvis överföringar till ett arkiv.

Be driftteamet visa hur de kommer in i miljön när den vanliga inloggningen ligger nere. Var finns instruktionerna och vem kan använda dem om även leverantörens administrationsportal är otillgänglig?

**I exemplet** finns ärendet i databasen medan bilagan ligger i en separat lagringstjänst. Applikationen måste kunna hitta rätt fil och använda den nyckel som filen är krypterad med. Ta med nyckelhanteringen i provet.

## 3. Klassificera informationen och gå igenom kraven {#krav}

Bedöm vilka följder det får om uppgifter röjs, ändras felaktigt eller blir otillgängliga. Gör bedömningen även för loggar och säkerhetskopior. Dokumentera var uppgifterna behandlas, vilka bolag som kan få åtkomst och från vilka länder de kan ge support.

Gå igenom kartläggningen med dem som ansvarar för avtal, dataskydd och informationssäkerhet. Vilka krav som gäller beror bland annat på verksamheten, uppgifterna och tjänsten ni köper.

- **GDPR.** Granska hur uppdraget regleras om leverantören behandlar personuppgifter för er räkning som personuppgiftsbiträde. Kontrollera också hur ni ska kunna återställa åtkomsten efter en incident. Se [artiklarna 28 och 32 i dataskyddsförordningen](https://eur-lex.europa.eu/eli/reg/2016/679/oj/swe).
- **NIS2.** Om er verksamhet omfattas av den svenska cybersäkerhetslagens krav på säkerhetsåtgärder ska ni bland annat arbeta med kontinuitetshantering och säkerhet i leveranskedjan. Be leverantören beskriva vad som händer vid ett avbrott hos en underleverantör. Se [2 kap. 3 § i cybersäkerhetslagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/cybersakerhetslag-20251506_sfs-2025-1506/).
- **DORA.** För finansiella företag som omfattas av [artikel 28.8 i DORA](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/swe) krävs exitstrategier för it-tjänster som stöder kritiska eller viktiga funktioner. Ta reda på hur ni ska testa och följa upp planen för att lämna tjänsten.

## 4. Jämför kostnaden över hela avtalsperioden {#kostnad}

Utgå från fakturor, arbetstid och uppmätt användning. Jämför alternativ med samma krav på beredskap, kapacitet och återställning. Ta med licenser och andra utgifter som blir kvar även om ni byter driftmiljö.

**Räkneexempel för tre år.** Anta att dagens drift kostar 300 000 kronor per månad och den nya 250 000 kronor. Projektarbetet kostar 900 000 kronor. Under övergången tillkommer 300 000 kronor för att hålla båda miljöerna i gång.

| Kostnad under 36 månader | Behålla | Flytta |
|---|---:|---:|
| Löpande drift | 10 800 000 kr | 9 000 000 kr |
| Projekt och dubbel drift | 0 kr | 1 200 000 kr |
| **Totalt** | **10 800 000 kr** | **10 200 000 kr** |

Skillnaden är 600 000 kronor på tre år. Om ni behöver betala ytterligare två månader för den gamla miljön till fullt pris försvinner hela besparingen. Beloppen är påhittade och vi har bortsett från ränta och prisändringar.

Använd gärna [Safesprings prislista](/pris/) för att räkna på resurserna. Be leverantören bekräfta när den kapacitet ni behöver finns tillgänglig på den aktuella driftplatsen.

## 5. Förbered den nya driftmiljön

Bestäm vilka delar ni ska köra i ett publikt eller privat moln och vilka som ska finnas kvar i er egen drift. Mät svarstiderna för anropen mellan miljöerna om ni kombinerar flera driftlösningar. Pröva vad användaren ser när förbindelsen bryts.

Ange vem som sköter varje del, från uppdatering av operativsystem till återläsning av säkerhetskopior. Låt det team som ska ta över driften följa instruktionerna och sätta upp en avskild testmiljö med påhittade uppgifter. Stäng av utskick och kopplingar som kan påverka den ordinarie verksamheten.

## 6. Genomför provflytten och kontrollera behörigheterna

Skriv ner vad en användare ska kunna göra med varje testkonto. Prova detta i den befintliga miljön. Upprepa samma moment efter flytten och jämför resultaten. Kontrollera även att det går att följa en ändring i efterhand.

**Så kan förvaltningarna pröva åtkomsten**

1. Skapa ett testärende med en bilaga i den första förvaltningen. Anteckna ärendets nummer och spara en kontrollsumma för filen.
2. Flytta testmaterialet. Logga in med den första förvaltningens testkonto, öppna bilagan och jämför kontrollsumman med originalets.
3. Registrera ett beslut. Kontrollera i loggen vilket konto som gjorde ändringen och när.
4. Använd den andra förvaltningens testkonto. Kontrollera att ärendet saknas i sökresultatet och att en direktlänk till bilagan inte ger åtkomst.

## 7. Mät avbrottet och öva på att gå tillbaka

Simulera ett avbrott i testmiljön. Ta tid från avbrottet tills en användare åter kan utföra den arbetsuppgift ni valde i steg 1. Kontrollera vilka ändringar som saknas efter återställningen.

**Exempel på testresultat.** Avbrottet började klockan 09.00. Klockan 09.40 svarade applikationen igen. Först klockan 10.15 kunde handläggaren öppna bilagan och registrera ett beslut. Avbrottet för verksamheten varade i en timme och en kvart.

Öva sedan på att avbryta flytten och återgå till den tidigare miljön. Hur tar ni hand om ändringar som användarna har gjort i den nya miljön under tiden? Ange när ni senast måste fatta beslutet för att hinna gå tillbaka och vem som har mandat att göra det.

I [den tekniska genomgången av Safespring Backup](/demo/teknisk-djupdykning-av-safespring-backup/) börjar avsnittet om återställningstester efter 1 minut och 30 sekunder.

## 8. Prova att lämna tjänsten och fatta beslut om drift

Exportera testmaterialet och låt en annan grupp läsa in det i en separat miljö. Kontrollera att sambanden mellan uppgifterna finns kvar och att behörigheterna fortfarande gäller. Dokumentera vilka delar gruppen fick återskapa på egen hand.

För databehandlingstjänster som omfattas av [artikel 25 i EU:s dataförordning (Data Act)](https://eur-lex.europa.eu/eli/reg/2023/2854/oj/swe) ska rättigheter och skyldigheter vid byte framgå av ett skriftligt avtal. Jämför avtalet med det ni faktiskt kunde flytta. Be om besked om tidsåtgång, arbetsfördelning och eventuell kostnad för det som återstår.

Använd gärna [Safesprings genomgång av leverantörsbyte](/perspektiv/nar-du-vill-behover-eller-tvingas-lamna-en-amerikansk-molnleverantor/) när ni går igenom beroendena.

Sammanställ resultatet i arbetsbladet. I exemplet behöver teamet rätta felet och göra om testet om handläggaren vid den andra förvaltningen kunde läsa bilagan. Låt den som ansvarar för verksamheten ta ställning till resultatet innan ni bokar en tid för övergången.

{{< guide-worksheet >}}

{{< guide-end >}}
