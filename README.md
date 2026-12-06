# MesterLog

Digital drift og projektstyring til håndværksvirksomheder.

Siden er én fil: `index.html`. Der er ingen byggetrin.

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

## Bemærk
- AI-funktionerne (kvitteringsaflæsning og overslag med AI) er slået fra her. De kræver en server med en API-nøgle.
- To brugere, der gemmer samtidig, kan overskrive hinanden. Siden viser en besked, hvis det sker.
