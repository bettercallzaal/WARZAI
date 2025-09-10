# WaveWarZ AI Bot

Official AI companion for **WaveWarZ** – the first live-traded music-battle arena on Solana. Powered by the ElizaOS framework and OpenAI models, the bot educates traders & artists, surfaces on-chain data, and keeps the community safe while grooving.

![WaveWarZ banner](./docs/banner.png)

---

## 🚀 Quick Start

### 1. Prerequisites

* **Node.js 22+**    (`nvm install 22 && nvm use 22`)
* pnpm `>=9`
* A Discord server where you have permission to add bots

### 2. Clone & Install
```bash
pnpm i
```

### 3. Environment Variables
Create a `.env` from the template and fill the required fields:
```bash
cp .env.example .env
```
Required minimum:
```env
DISCORD_APPLICATION_ID=xxxxxxxxxxxxxxxxxxxx
DISCORD_API_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
HELIUS_API_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx   # on-chain data
```
> Tip: keep your API keys secret – **never** commit `.env`.

### 4. Discord Bot Setup
1. Create an application at <https://discord.com/developers/applications>
2. Under **Bot** → **Reset Token** → copy token into `.env`
3. Enable **MESSAGE CONTENT** & **SERVER MEMBERS** privileged intents
4. Invite the bot:
   ```text
   https://discord.com/api/oauth2/authorize?client_id=<APP_ID>&permissions=2048&scope=bot%20applications.commands
   ```

### 5. Run locally
```bash
pnpm start --characters characters/warz-ai.character.json
```
When the bot is alive you’ll see:
```
INFO: WARZ AI (…) – Initialized AgentRuntime …
```
Type `exit` in the terminal to quit the interactive chat shell.

---

## 🤖 Character
All personality, lore, and command metadata now live in **`characters/warz-ai.character.json`** (version 2.0.0). This file merges every previous variant (DJ Wavy, WARZ AI v1/v2, etc.) so **only one character file is required**.

Key highlights:
* System prompt tuned for WaveWarZ music-battle context
* Discord embeds & slash commands for `/rules`, `/wallet prep`, `/risk`, `/dao vote`, and more
* Actions: holders lookup, battle strategy, community info, live chart links
* Safety rails: no private-key requests, no profit promises

---

## 📜 Command Reference (Discord)
| Slash Command | Description |
|---------------|-------------|
| `/rules`              | 60-sec overview of WaveWarZ battle rules |
| `/wallet prep`        | Phantom install & SOL funding checklist |
| `/warz chart`         | Opens verified Pump.fun / Dexscreener URL |
| `/warz holders`       | Largest accounts via Helius API |
| `/risk`               | 60-sec risk checklist |
| `/artist onboard`     | Steps for artists to submit tracks |
| `/strategy`           | Battle strategy guide |
| `/docs`               | Official docs & links |

The bot also responds to plain-language questions like "how do battles work?" or "is this gambling?".

---

## 🛠 Scripts
| Script | Purpose |
|--------|---------|
| `pnpm start` | Compile TS & run with default character (`src/character.ts`) |
| `pnpm start --characters <file>` | Run with a specific character file |
| `pnpm dev` | Hot-reload dev mode (requires ts-node) |
| `pnpm build` | Generate ESM bundle via tsup |
| `pnpm clean` | Remove build artefacts |

---

## 🏗 Project Structure
```
characters/             # Bot personalities (keep only warz-ai.character.json)
├── warz-ai.character.json
src/
├── actions/            # Custom function calls (token info, strategy, …)
├── cache/              # Simple LRU cache backed by DB
├── chat/               # CLI chat interface
├── clients/            # Discord / Telegram / etc. wrappers
└── index.ts            # Bootstrap – loads character & starts runtime
```

To create a new action:
1. Add `src/actions/myCoolThing.ts`
2. Export it from `src/actions/index.ts`
3. Append it to `actions:` array in the character file

---

## 🐳 Docker
```bash
docker compose up      # builds + starts in one command
```
Target architectures: `linux/amd64` & `linux/arm64` (M-series Macs) – see `docker-compose.yaml`.

---

## 🚀 Deployment
1. Provision a VPS or use Fly.io / Railway / Render
2. Set the same environment variables in the dashboard/secrets store
3. `pnpm build && node dist/index.js --characters characters/warz-ai.character.json`
4. Configure a process manager (pm2, systemd, etc.) to restart on crash

---

## 🩺 Troubleshooting
| Symptom | Fix |
|---------|-----|
| `Promise.withResolvers is not a function` | Using Node < 22. Run `nvm use 22` |
| `TokenInvalid` error | Double-check `DISCORD_API_TOKEN` in `.env` and that the bot is invited |
| Port 3000 already in use | Set `SERVER_PORT` in `.env` or free the port |

---

## 🤝 Contributing
PRs are welcome! Please open an issue first if you plan a large change.

1. Fork → feature branch → commit with **conventional-commits** style
2. `pnpm test` (TODO) must pass
3. Create pull request – CI will lint & build

---

## 📜 License
MIT © 2025 WaveWarZ contributors

---

> Built with 💜 by the WaveWarZ community using the ElizaOS framework.

An ElizaOS-powered AI bot for the Crypto Warz gaming ecosystem, providing tower defense strategies, WARZ token information, and community engagement.

## 🎮 Features

- **Token Information**: Real-time WARZ token price, market cap, and trading data
- **Game Strategy**: Tower defense tips, strategies, and gameplay guides
- **Community Integration**: Discord bot with social links and community info
- **Multi-Platform Support**: Discord integration with Farcaster support planned

## 🚀 Quick Start

### Prerequisites
- Node.js v22+ (recommended)
- pnpm package manager

### Installation

1. **Clone and install dependencies**
```bash
pnpm install
```

2. **Set up environment variables**
```bash
cp .env.example .env
```

3. **Configure your .env file with required credentials**

### Required Environment Variables

```env
# Discord Bot Configuration
DISCORD_APPLICATION_ID=your_discord_application_id
DISCORD_API_TOKEN=your_discord_bot_token

# AI Model Provider (OpenAI recommended)
OPENAI_API_KEY=your_openai_api_key

# Optional: Farcaster Integration (for future use)
FARCASTER_NEYNAR_API_KEY=your_neynar_api_key
FARCASTER_NEYNAR_SIGNER_UUID=your_signer_uuid
FARCASTER_FID=your_farcaster_id

# Optional: Other AI Providers
OPENROUTER_API_KEY=your_openrouter_key
ANTHROPIC_API_KEY=your_anthropic_key
```

### Discord Bot Setup

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application and bot
3. Copy the Application ID and Bot Token to your .env file
4. Invite the bot to your server with appropriate permissions

4. **Build and start the bot**
```bash
pnpm build
pnpm start
```

## 🎯 Bot Commands & Features

The WARZ Bot responds to various commands and queries:

### Token Information
- "What's the WARZ token price?"
- "Show me WARZ token stats"
- "WARZ market cap"

### Game Strategy
- "What's the best tower defense strategy?"
- "How do I beat King Kether?"
- "Tower placement tips"
- "Beginner game guide"

### Community Information
- "Where can I join the community?"
- "Discord link"
- "Social media links"

## 🔧 Development

### Project Structure
```
src/
├── actions/           # Custom bot actions
│   ├── warzTokenInfo.ts    # Token price and stats
│   ├── gameStrategy.ts     # Tower defense strategies
│   ├── communityInfo.ts    # Community links and info
│   └── index.ts           # Actions export
├── character.ts       # Bot personality and configuration
└── index.ts          # Main entry point
```

### Adding New Actions
1. Create a new action file in `src/actions/`
2. Export it from `src/actions/index.ts`
3. Add it to the character's actions array in `src/character.ts`

## 🚀 Deployment

### Local Development
```bash
pnpm dev
```

### Production Build
```bash
pnpm build
pnpm start
```

## 🐳 Docker Support

### Build and run Docker Compose (For x86_64 architecture)

#### Edit the docker-compose.yaml file with your environment variables

```yaml
services:
    eliza:
        environment:
            - DISCORD_APPLICATION_ID=your_discord_app_id
            - DISCORD_API_TOKEN=your_discord_token
            - OPENAI_API_KEY=your_openai_key
```

#### Run the image

```bash
docker compose up
```

### Build the image with Mac M-Series or aarch64

```bash
docker buildx build --platform linux/amd64 -t warz-bot:v1 --load .
```

## 🎮 About Crypto Warz

**Crypto Warz** is a play-to-earn tower defense game built on Binance Smart Chain featuring:

- **WARZ Token**: BEP20 token for in-game currency and rewards
- **NFT Integration**: Collectible towers and game assets
- **Tower Defense Gameplay**: Strategic battles against King Kether
- **Play-to-Earn**: Earn WARZ tokens through gameplay
- **Community Driven**: Active Discord and social media presence

### Game Links
- **Play Game**: [cryptowarz.io](https://cryptowarz.io)
- **Discord**: [discord.gg/4mddparqpz](https://discord.gg/4mddparqpz)
- **Twitter**: [@cryptowarz_p2e](https://twitter.com/cryptowarz_p2e)
- **Telegram**: [t.me/cryptowarzglobal](https://t.me/cryptowarzglobal)

### WARZ Token Details
- **Contract**: `0x82be242bdf3a5c8da8fe3c1fa303c1d8d0e7bb7f`
- **Network**: Binance Smart Chain (BSC)
- **DEX**: PancakeSwap V2
- **Use Cases**: In-game currency, staking rewards, governance

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

---

*Built with ❤️ using ElizaOS framework for the Crypto Warz community*