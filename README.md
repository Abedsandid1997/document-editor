SSK Editor — SSR collaborative editor

Projektöversikt
Denna applikation är en SSR-baserad editor där användare kan skapa konto, lägga till dokument (vanlig text eller kod) och samarbeta i realtid. Dokument kan delas med andra och flera användare kan redigera samtidigt tack vare websockets för realtidskommunikation.

Arkitektur
- Client: Next.js-app (React) som hanterar UI, autentisering och anrop mot servern.
- Server: Node.js/Express/SSR-server som erbjuder API, GraphQL, autentisering, datalagring och socket-hantering för realtidsuppdateringar.

Huvudfunktioner
- Kontoregistrering och inloggning
- Skapa, redigera och ta bort dokument (text & kod)
- Dela dokument med andra användare
- Realtids-samarbete via sockets (live cursors/edits)
- GraphQL-endpoint för strukturerade förfrågningar

Teknikstack (översikt)
- Client: Next.js, React, TypeScript (delvis), CSS (postcss)
- Server: Node.js, Express, GraphQL, WebSocket/socket.io
- Databas: (se projekt) — projekt innehåller databaskonfiguration under `db/` och `server/db/`

Krav / Förutsättningar
- Node.js (LTS rekommenderas)
- npm eller yarn
- Tillgång till projektets miljövariabler (se nedan)

Komma igång — server
1. Gå till server-mappen:

```bash
cd server
```

2. Installera beroenden:

```bash
npm install
```

3. Ställ in miljövariabler (exempel):

```
PORT=3001
DATABASE_URL=<din-databas-connection-string>
JWT_SECRET=<hemlig-nyckel>
```

4. Starta servern i utvecklingsläge:

```bash
npm run dev
```

Eller produktion:

```bash
npm start
```

Komma igång — client
1. Gå till client-mappen:

```bash
cd client
```

2. Installera beroenden:

```bash
npm install
```

3. Konfigurera miljövariabler om nödvändigt (t.ex. API_BASE_URL, NEXT_PUBLIC_WS_URL)

4. Starta utvecklingsservern:

```bash
npm run dev
```

Hur man använder appen
- Registrera ett konto via klientens register-sida.
- Skapa nytt dokument genom att välja "Add" i navigeringen.
- Dela dokumentets URL med andra användare för att samarbeta i realtid.

Realtidskommunikation
Servern använder websockets (socket.io eller motsvarande) för att synkronisera ändringar mellan klienter i samma dokument. När flera användare öppnar samma dokument skickas editerings-händelser mellan klienterna genom servern och uppdateras i realtid.

Mer teknisk information
- GraphQL: Endpoint finns under `server/graphql/` och resolver-filer i `server/graphql/resolvers` eller roten `graphql/` beroende på setup.
- Databas: Se `server/db/` och `db/` för schema och migrationsfiler.
- Middleware och autentisering: finns i `server/middleware` och `lib/auth.ts` i klienten.

Felsökning
- Kontrollera att både client och server använder korrekta miljövariabler och att servern är nåbar från klienten.
- För socket-problem, se serverns loggar och kontrollera att `NEXT_PUBLIC_WS_URL` pekar mot korrekt port/URL.

Bidrag och vidareutveckling
För större ändringar: skapa en feature-branch, skriv tydliga commit-meddelanden och öppna en pull request. Projektet använder konventioner listade i `client/commit-conventions.txt`.

Licens
Ange licens här (om tillämpligt).

Kontakt
För frågor eller hjälp, öppna issue i repo:t eller kontakta projektets författare.

