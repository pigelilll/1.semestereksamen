# Portfolio for Pigelilll

Byg et responsivt portfolio i PHP, HTML og CSS til praktiksteder og arbejdsgivere. Siden skal vise designerens profil, kompetencer og proces med særlig relevans for mode og visuel kommunikation. Brug JavaScript til de interaktioner, der kræver det.

Følg de aktive mobil-, tablet- og desktopdesigns på [ny forside i Figma](https://www.figma.com/design/deAJzXBWjNirvqczkQLGKK/Portfolie?node-id=594-3263). Brug de seneste aktive frames som reference for indhold, typografi, billeder og placering. Den lyseblå designfarve er `#D2E4F0`.

## Arbejdsform

- Første opgave er forsiden og den fælles navigation. Arbejd derefter med én afgrænset del ad gangen efter aftale.
- Læs projektets eksisterende struktur og dokumentation. Brug projektets opsætning i PhpStorm og eksisterende PHP-mønstre til genbrug. Aftal nye afhængigheder, før de tilføjes.
- Brug de bekræftede projekttekster og kontaktoplysninger. Afklar manglende oplysninger, hvis de blokerer arbejdet.
- Genbrug header, footer, knapper og projektkort på tværs af siderne. Brug blandt andet Figma-sektionen **Komponenter / Mobile knapper og projektkort** som reference. Bevar brugerens igangværende ændringer.
- Afslut hver del med de relevante kontroller og en kort status på dansk. Giv brugeren mulighed for at gennemgå ændringerne og selv pushe til GitHub. Publicering og deploy kræver særskilt aftale.

## Sider og interaktioner

- **Forsiden.** Navigationens *Om mig* fører til sektionen på forsiden. Burgermenuen starter lukket, åbner øverst og viser et kryds, mens den er åben. Luk den ved valg af menupunkt. Brug den centrerede hero-knap og det aftalte linjeskift fra Figma.
- **Kameraet.** Saml billederne i én liste, så de kan tilføjes, udskiftes og flyttes ét sted. Følg rækkefølgen fra venstre mod højre i sektionen **Kamerabilleder**, med barndomsbilledet først i den godkendte rækkefølge. Begge pile skal bladre gennem hele listen, og billederne skal blive inden for kameraskærmen.
- **Tidligere projekter.** Projektoversigten linker til Vibe-N, Rococo Tattoo Studio og Homie. Brug det godkendte omfang og indhold i Figma. Hver case viser opgaven, målgruppen, designerens bidrag, processen, resultatet og læring. Bevar fold ud-tekster og navigation mellem projekterne.
- **Homie.** Vis de tre videoplaceringer side om side som i det seneste design, også på mobil. Tilslut videoerne, når de endelige filer eller links er klar. Brug den synlige tekst om designerens bidrag i videosektionen.
- **Min garderobe.** Skabet starter lukket. Første tryk åbner **Min vej hertil**. Kategorierne og de klikbare ikoner følger Figma. Infobokse skal kunne lukkes med **Luk**, Escape og et tryk uden for boksen. Giv fokus tilbage til ikonet, når boksen lukkes.
- **Kontakt.** Gør Navn, E-mail og Besked skrivbare. Vis fejl og en bekræftelse efter vellykket afsendelse. Aftal modtager og afsendelsesmetode før tilslutning.

## Kontrol

- Brug semantisk HTML, tydelige labels, synligt tastaturfokus og meningsfulde alt-tekster. Escap dynamisk indhold.
- Kontrollér layout og klik i browseren på mobil, liggende tablet og desktop samt ved bredderne mellem dem. Brug relevante eksisterende projektkontroller, og angiv, hvad der faktisk er testet.
