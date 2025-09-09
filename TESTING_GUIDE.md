# WARZ Bot Discord Testing Guide

## 🎯 Testing Plan Overview

This guide provides step-by-step instructions for testing the WARZ Bot on Discord.

## Phase 1: Discord Setup & Configuration

### Step 1: Create Discord Bot Application

1. **Go to Discord Developer Portal**
   - Visit: https://discord.com/developers/applications
   - Click "New Application"
   - Name: "WARZ Bot Test" (or your preferred name)

2. **Configure Bot Settings**
   - Navigate to "Bot" section in left sidebar
   - Click "Add Bot" if not already created
   - **IMPORTANT**: Copy these values for your .env file:
     - Application ID (from "General Information" tab)
     - Bot Token (from "Bot" tab - click "Reset Token" if needed)

3. **Set Bot Permissions**
   - In "Bot" section, enable:
     - ✅ Send Messages
     - ✅ Send Messages in Threads
     - ✅ Embed Links
     - ✅ Attach Files
     - ✅ Read Message History
     - ✅ Use Slash Commands
     - ✅ Add Reactions

### Step 2: Create Test Discord Server

1. **Create Private Server**
   - Create a new Discord server for testing
   - Name it "WARZ Bot Testing" or similar

2. **Set up Test Channels**
   ```
   📁 WARZ BOT TESTING
   ├── 🤖 bot-general      # General bot interaction
   ├── 💰 token-commands    # WARZ token info testing
   ├── 🎮 strategy-help     # Game strategy testing
   ├── 🌐 community-info    # Community links testing
   └── 🔧 bot-logs         # Bot status and errors
   ```

3. **Invite Bot to Server**
   - In Discord Developer Portal, go to "OAuth2" > "URL Generator"
   - Select scopes: `bot` and `applications.commands`
   - Select permissions (same as above)
   - Copy generated URL and open in browser
   - Select your test server and authorize

### Step 3: Configure Environment Variables

Create your `.env` file from the template:

```bash
cp .env.example .env
```

**Required Configuration:**
```env
# Discord Bot Configuration (REQUIRED)
DISCORD_APPLICATION_ID=your_application_id_here
DISCORD_API_TOKEN=your_bot_token_here

# AI Model Provider (REQUIRED - choose one)
OPENAI_API_KEY=sk-your_openai_key_here
# OR
OPENROUTER_API_KEY=sk-or-your_openrouter_key_here
# OR
ANTHROPIC_API_KEY=sk-ant-your_anthropic_key_here

# Optional: Other providers
GROQ_API_KEY=gsk_your_groq_key_here
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_key_here
```

## Phase 2: Bot Testing

### Step 4: Start the Bot

1. **Build the project:**
   ```bash
   pnpm build
   ```

2. **Start the bot:**
   ```bash
   pnpm start
   ```

3. **Verify startup:**
   - Check console for "Started WARZ Bot as [agent-id]"
   - Bot should appear online in Discord server
   - No error messages in console

### Step 5: Test Basic Functionality

**Test in `#bot-general` channel:**

1. **Basic Greeting:**
   ```
   @WARZ Bot hello
   ```
   Expected: Friendly greeting with WARZ/gaming context

2. **General Chat:**
   ```
   Hey WARZ Bot, how are you?
   ```
   Expected: Response showing bot personality

### Step 6: Test WARZ Token Action

**Test in `#token-commands` channel:**

1. **Token Price Query:**
   ```
   @WARZ Bot what's the WARZ token price?
   ```
   Expected: Token info with price, market cap, volume, contract address

2. **Token Stats:**
   ```
   show me WARZ token stats
   ```
   Expected: Comprehensive token information

3. **Market Info:**
   ```
   WARZ market cap
   ```
   Expected: Market data and trading information

### Step 7: Test Game Strategy Action

**Test in `#strategy-help` channel:**

1. **Beginner Strategy:**
   ```
   @WARZ Bot what's the best tower defense strategy for beginners?
   ```
   Expected: Beginner-friendly strategy guide

2. **Advanced Strategy:**
   ```
   how do I beat King Kether?
   ```
   Expected: Advanced boss battle strategy

3. **Tower Types:**
   ```
   tell me about tower types and upgrades
   ```
   Expected: Detailed tower information

4. **General Strategy:**
   ```
   tower placement tips
   ```
   Expected: General strategy advice

### Step 8: Test Community Information Action

**Test in `#community-info` channel:**

1. **Community Links:**
   ```
   @WARZ Bot where can I join the community?
   ```
   Expected: All social links and community channels

2. **Discord Link:**
   ```
   what's the discord link?
   ```
   Expected: Discord invite and community info

3. **Social Media:**
   ```
   social media links
   ```
   Expected: Twitter, Telegram, Discord links

### Step 9: Verify Bot Personality

**Test personality consistency:**

1. **Gaming Knowledge:**
   ```
   tell me about Crypto Warz
   ```
   Expected: Knowledgeable response about the game

2. **BSC/DeFi Context:**
   ```
   explain play-to-earn gaming
   ```
   Expected: Understanding of GameFi concepts

3. **Community Focus:**
   ```
   how can I help the community?
   ```
   Expected: Community-oriented response

## Phase 3: Testing Checklist

### ✅ Functionality Tests

- [ ] Bot comes online in Discord
- [ ] Responds to @mentions
- [ ] Responds to direct messages
- [ ] WARZ token info action works
- [ ] Game strategy action works
- [ ] Community info action works
- [ ] Maintains character personality
- [ ] Handles unknown queries gracefully

### ✅ Response Quality Tests

- [ ] Responses are relevant and helpful
- [ ] Gaming/WARZ context is maintained
- [ ] Links and formatting work correctly
- [ ] Response time is reasonable (<5 seconds)
- [ ] No error messages in responses

### ✅ Edge Case Tests

- [ ] Handles typos in commands
- [ ] Responds appropriately to off-topic queries
- [ ] Doesn't break with special characters
- [ ] Works in different channels
- [ ] Handles multiple users simultaneously

## Troubleshooting

### Common Issues:

1. **Bot doesn't come online:**
   - Check Discord token and application ID
   - Verify bot permissions in server
   - Check console for error messages

2. **Bot doesn't respond:**
   - Ensure bot has "Send Messages" permission
   - Check if bot can see the channel
   - Verify @mention or DM format

3. **Actions don't trigger:**
   - Check console logs for action validation
   - Try different phrasings
   - Ensure actions are properly registered

4. **Node.js version error:**
   - Upgrade to Node.js v22+ for full compatibility
   - Use `nvm use 22` if you have nvm installed

### Debug Commands:

```bash
# Check bot logs
pnpm start | tee bot.log

# Run in dry-run mode (if Node v22+)
pnpm start --dry-run

# Build and check for errors
pnpm build
```

## Success Criteria

The bot test is successful when:
- ✅ Bot connects to Discord and stays online
- ✅ All three custom actions work correctly
- ✅ Bot maintains WARZ/gaming personality
- ✅ Responses are helpful and accurate
- ✅ No critical errors in console
- ✅ Bot handles various query formats

Ready for production deployment! 🚀
