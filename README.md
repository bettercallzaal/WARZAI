# WARZ Bot - Crypto Warz AI Companion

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