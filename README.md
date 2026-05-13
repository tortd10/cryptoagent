# CryptoAgent

Autonomous AI trading agents powered by Claude + Coinbase.

## Stack
- **Astro 4** – static-first, file-based routing
- **Tailwind CSS 3** – utility-first with custom design tokens
- **Vanilla JS** – `<script>` tags for interactivity (no framework)
- **Anthropic SDK** – Claude agents via API
- **Coinbase OAuth** – wallet auth + trade execution

## Design System
Industrial-futuristic terminal aesthetic.

| Token | Value | Use |
|-------|-------|-----|
| `--void` | `#080a0c` | Page background |
| `--pit` | `#0d1014` | Sidebar, inputs |
| `--shaft` | `#13181e` | Cards, panels |
| `--acid` | `#00ff88` | Primary action, up |
| `--ember` | `#ffaa00` | Warning, highlight |
| `--flux` | `#00d4ff` | Data, AI |
| `--fault` | `#ff4455` | Error, down |

Fonts: **Bebas Neue** (headings) · **DM Sans** (body) · **JetBrains Mono** (numbers, code)

## Project Structure
```
src/
  layouts/
    Layout.astro       ← Base shell (sidebar + topbar)
  pages/
    index.astro        ← Landing + auth (Fase 2)
    dashboard.astro    ← Main dashboard (Fase 3)
    agents.astro       ← Agent management (Fase 4)
    demo.astro         ← Demo mode (Fase 4)
    settings.astro     ← Settings (Fase 4)
    auth/
      callback.astro   ← Coinbase OAuth callback (Fase 2)
  components/
    CoinbaseBtn.astro  ← OAuth connect button (Fase 2)
    ...
  styles/
    global.css         ← Design system, component layer
```

## localStorage Session Schema
```json
{
  "ca_session": {
    "address":     "0xabc...123",
    "handle":      "satoshi.eth",
    "network":     "base",
    "accessToken": "...",
    "expiresAt":   1234567890
  }
}
```

## Setup
```bash
npm install
npm run dev
```
