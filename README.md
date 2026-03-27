# lernio-bot

Discord Bot für das Lerngruppen-Rollensystem von Lernio.

## Setup

```bash
npm install
cp .env.example .env
```

Trage in `.env` deinen Bot-Token, die Client-ID sowie alle Rollen-IDs ein.

## Slash Commands deployen

```bash
npm run deploy-commands
```

Mit gesetzter `DISCORD_GUILD_ID` werden Commands sofort auf dem Server registriert (gut zum Testen). Ohne `DISCORD_GUILD_ID` werden sie global registriert (bis zu 1h Verzögerung).

## Bot starten

```bash
# Direkt mit ts-node (Development)
npm run dev

# Oder gebaut (Production)
npm run build
npm start
```

## Neue Lerngruppe hinzufügen

1. Rolle-ID in `.env` eintragen, z.B. `ROLE_SPORT=123456789`
2. In `src/config/groups.config.ts` einen neuen Eintrag ins `LERN_GROUPS`-Array:

```ts
{
  id: "sport",
  label: "Sport",
  description: "Training, Ernährung, Theorie",
  emoji: "🏋️",
  roleId: process.env.ROLE_SPORT ?? "",
},
```

Fertig – kein weiterer Code nötig.

## Struktur

```
src/
├── commands/         Slash Command Definitionen
├── handlers/         Interaction Handler (Select Menus etc.)
├── services/         Business-Logik (Rollen-Sync)
├── config/           Gruppen- & Bot-Konfiguration
└── utils/            Logger, Cooldown
```

## Bot-Berechtigungen

Der Bot benötigt auf dem Server:
- `Manage Roles`
- Die Bot-Rolle muss **über** allen Lerngruppen-Rollen stehen
