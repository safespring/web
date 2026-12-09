---
title: "Planera en molnflytt – steg för steg"
slug: "planera-en-molnflytt"
intro: "Följ en beställning från webbutik till lager och testa vad som händer om ni måste avbryta flytten. Använd de åtta stegen och arbetsbladet för att planera er egen provflytt."
section: "White Paper"
language: "sv"
date: 2026-12-09
draft: false
tags: ["Svenska"]
toc: "Innehåll"
guide: "flytt"
---
{{< guide-tools >}}

En kund har betalat och fått en orderbekräftelse, men lagret har inte fått någon order att plocka.

Den här guiden följer en påhittad webbutik som ska flytta sitt ordersystem. Byt gärna ut beställningen mot ett ärende som era användare behöver kunna slutföra. Låt en av dem vara med och avgöra när tjänsten fungerar igen.

## 1. Välj ett första system

Jämför två eller tre system. Skriv upp när varje system behöver uppgraderas, vilka avtal som löper ut och vem som kan testa systemet. Kan något av systemen stå kvar där det är tills ni ändå ska avveckla det?

Webbutikens it-team kan köra en kopia av orderflödet med testdata utan att skicka riktiga varor. Målet är att lagret ska behandla varje betald order exakt en gång.

## 2. Följ uppgifterna hela vägen

Rita upp hur en beställning rör sig mellan systemen. Ta hjälp av den som felsöker när en order fastnar. Lägg till sådant som bara sker ibland, till exempel nattens avstämning mot ekonomisystemet.

{{< guide-figure >}}

Anteckna vid varje steg vem som skickar vad, hur mottagaren identifierar sig och hur ni ser att meddelandet kom fram. Följ samma ordernummer i loggarna på båda sidor.

Bryt förbindelsen i testmiljön när lagret har tagit emot beställningen men innan bekräftelsen har nått ordertjänsten. Skickas ordern en gång till? Kontrollera att lagret upptäcker dubbletten innan någon plockar varorna.

## 3. Klassificera data och reda ut ansvaret {#krav}

Gå igenom kunduppgifter, orderhistorik, loggar och säkerhetskopior var för sig. Vad händer om en uppgift blir synlig för fel person, ändras eller inte går att komma åt? Dokumentera vem som får åtkomst, var uppgifterna behandlas och vem som får besluta om radering.

Visa kartläggningen för dem som ansvarar för avtal och dataskydd. Vilka regler som gäller beror bland annat på verksamheten, uppgifterna och tjänsten ni köper.

- **GDPR.** Om leverantören behandlar personuppgifter för er räkning som personuppgiftsbiträde, granska hur uppdraget regleras. Kontrollera också hur ni ska kunna återställa åtkomsten efter en incident. Se [artiklarna 28 och 32 i dataskyddsförordningen](https://eur-lex.europa.eu/eli/reg/2016/679/oj/swe).
- **NIS2.** Om er verksamhet omfattas av den svenska cybersäkerhetslagens krav på säkerhetsåtgärder ska ni bland annat arbeta med kontinuitetshantering och säkerhet i leveranskedjan. Be leverantören beskriva vad som händer vid ett avbrott hos en underleverantör. Se [2 kap. 3 § i cybersäkerhetslagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/cybersakerhetslag-20251506_sfs-2025-1506/).
- **DORA.** För finansiella företag som omfattas av [artikel 28.8 i DORA](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/swe) krävs exitstrategier för it-tjänster som stöder kritiska eller viktiga funktioner. Ta reda på hur ni ska testa och följa upp planen för att lämna tjänsten.

## 4. Räkna på samma period

Utgå från fakturor, arbetstid och uppmätt användning. Skilj på utgifter som försvinner vid flytten och sådana som blir kvar, exempelvis ett befintligt licensavtal. Räkna med samma krav på support, tillgänglighet och återställning i båda alternativen.

**Räkneexempel för tre år.** Anta att dagens drift kostar 21 000 kronor per månad och den nya 18 000 kronor, inklusive de utgifter ni har kvar. Flyttarbetet kostar 60 000 kronor och den extra driften under övergången 30 000 kronor.

| Kostnad under 36 månader | Behålla | Flytta |
|---|---:|---:|
| Löpande drift | 756 000 kr | 648 000 kr |
| Flytt och dubbel drift | 0 kr | 90 000 kr |
| **Totalt** | **756 000 kr** | **738 000 kr** |

Med de här siffrorna sparar ni 18 000 kronor på tre år. Om den nya driften kostar 500 kronor mer per månad än ni räknat med försvinner hela besparingen. Beloppen är påhittade och vi har bortsett från ränta och prisändringar.

Räkna också på en månad med mycket trafik. Använd gärna [Safesprings prislista](/pris/) som underlag för resurskostnaderna. Lägg till er egen tid för drift och beredskap.

## 5. Välj var varje del ska köras

För webbutiken ser frågorna olika ut beroende på var ordertjänsten och lagersystemet ska köras.

- **Publikt moln.** Sätt upp en avgränsad testmiljö i leverantörens gemensamma infrastruktur. Kontrollera hur ni styr åtkomst och följer kostnaden när antalet order ökar.
- **Privat moln.** Om bara er organisation ska använda infrastrukturen, vem sköter då uppgraderingar och hur lång tid tar det att få mer kapacitet?
- **Hybridmoln.** Mät svarstiden mellan ordertjänsten i det publika molnet och lagersystemet i ert privata moln. Prova vad som händer när förbindelsen bryts.

När ni har valt ett alternativ, skriv ner vem som ansvarar för operativsystemet, databasen och säkerhetskopiorna. För virtuella servrar kan ni utgå från [Safespring Compute](/tjanster/compute/).

## 6. Genomför en provflytt

Skapa några testbeställningar. Ta med en avbruten betalning, en retur och en beställning som kommer in två gånger. Skriv ner det förväntade resultatet innan ni kör testet.

1. Spara en kopia av utgångsläget och kontrollera att den går att läsa.
2. Flytta en kopia av data och inställningar till testmiljön. Håll riktiga betalningar och leveranser avstängda.
3. Kör beställningarna och jämför ordernummer, belopp och lagerstatus med det förväntade resultatet.
4. Öva på att gå tillbaka. Bestäm hur ni fångar upp order som hunnit registreras i den nya miljön så att ingen tappas bort eller behandlas två gånger.

Bestäm i förväg hur sent ni kan avbryta och ändå hinna gå tillbaka. Ange klockslaget i planen och utse den som får fatta beslutet.

## 7. Mät tiden tills lagret kan skicka en beställning igen

Börja ta tid när ni simulerar avbrottet. Återställ systemet i en avskild miljö och notera vilken order som registrerades sist i säkerhetskopian. Jämför med betalningarna för samma period.

Låt lagerpersonalen logga in och skriva ut en fraktsedel för en testorder. Stoppa klockan när de har kontrollerat att ordern är komplett och bara finns en gång. Dokumentera både avbrottets längd och hur många order som behövde återskapas.

Avsnittet om återställningstester börjar efter 1 minut och 30 sekunder i [den tekniska genomgången av Safespring Backup](/demo/teknisk-djupdykning-av-safespring-backup/).

## 8. Prova att lämna tjänsten

Be leverantören exportera testbeställningarna. Läs in dem i en annan miljö och kontrollera att orderraderna fortfarande hör till rätt beställning. Dokumentera hur ni flyttar behörigheter, loggar och inställningar som saknas i exporten.

För databehandlingstjänster som omfattas av [artikel 25 i EU:s dataförordning (Data Act)](https://eur-lex.europa.eu/eli/reg/2023/2854/oj/swe) ska rättigheter och skyldigheter vid byte framgå av ett skriftligt avtal. Jämför avtalet med det ni faktiskt kunde flytta. Be om besked om tidsåtgång, arbetsfördelning och eventuell kostnad för det som återstår.

Använd gärna [Safesprings genomgång av leverantörsbyte](/perspektiv/nar-du-vill-behover-eller-tvingas-lamna-en-amerikansk-molnleverantor/) när ni går igenom beroendena.

{{< guide-worksheet >}}

{{< guide-end >}}
