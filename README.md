# MesterLog

Digital drift og projektstyring til håndværksvirksomheder.

Siden er én fil: `index.html`. Der er ingen byggetrin.

## Filer
- `index.html`: selve appen
- `manifest.webmanifest`, `sw.js` og mappen `icons/`: gør, at MesterLog kan installeres som app på mobil og tablet
- `vercel.json`: indstillinger til Vercel

Læg alle filer og mappen `icons` i repositoryet. Filerne skal ligge øverst, ikke inde i en undermappe.

## Installér som app
- iPhone og iPad: åbn mesterlog.dk i Safari, tryk på Del og vælg Føj til hjemmeskærm.
- Android: åbn mesterlog.dk i Chrome og vælg Installér app. Under Konto er der også en knap.
- Computer: installér fra ikonet i adresselinjen i Chrome eller Edge.
- Appen kræver internet, fordi data ligger i skyen.

## Opdater siden
1. Erstat `index.html` i GitHub-repositoryet med den nye fil.
2. Vercel udgiver automatisk den nye version.

## Login, virksomheder og roller
- Data ligger i Supabase-projektet "mesterlog" (EU, Frankfurt). Hver virksomhed ser kun sine egne data.
- Nye virksomheder oprettes kun med en invitationskode (MESTER-…) og kræver et CVR-nummer på 8 cifre.
- Medarbejdere inviteres under Konto med en kode (MEDARB-…) og et link. De opretter selv deres login.
- Roller: Ejer og administrator ser alt. Leder ser og laver tilbud, opgaver og priser. Svend og lærling ser deres opgaver og lægger timer ind.
- Data er delt i tre dele, som databasen beskytter efter rolle: drift (alle roller), priser (leder og op) og økonomi (ejer og administrator).

## Skal gøres i Supabase
- Authentication, URL Configuration: sæt Site URL til https://mesterlog.dk og tilføj https://mesterlog.dk og https://www.mesterlog.dk som Redirect URLs.
- Før du inviterer andre: sæt en egen e-mailafsender op (SMTP) under Authentication.
- Opgradér til en betalt plan, før rigtige kunder bruger MesterLog.

## Invitationer på e-mail
- Når du inviterer en medarbejder under Konto, sendes invitationen automatisk fra mesterlog.dk. Det sker via funktionen `send-invite` i Supabase og tjenesten Resend.
- Det kræver, at secret `RESEND_API_KEY` er sat i Supabase (Edge Functions, Secrets) og at mesterlog.dk er verificeret i Resend. Uden det viser siden en besked, som du kan sende selv.
- Valgfrie secrets: `MAIL_FROM` (fx `MesterLog <noreply@mesterlog.dk>`) og `SITE_URL`.

## Feedback og Hvad er nyt
- Alle roller kan sende idéer, fejl og ros under Feedback og idéer (svend og lærling under Konto). Administratoren ser alle henvendelser, sætter status og skriver svar.
- Hvad er nyt er en fast liste i filen (`CHANGELOG`). Tilføj en ny post øverst, når der er noget nyt. Brugerne får en prik ved menupunktet, indtil de har set den.

## Bemærk
- AI-funktionerne (kvitteringsaflæsning og overslag med AI) er slået fra her. De kræver en server med en API-nøgle.
- To brugere, der gemmer samtidig, kan overskrive hinanden. Siden viser en besked, hvis det sker.
