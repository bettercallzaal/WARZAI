import {
    Action,
    IAgentRuntime,
    Memory,
    State,
    HandlerCallback,
    elizaLogger,
} from "@elizaos/core";

export const warzTokenInfoAction: Action = {
    name: "GET_WARZ_TOKEN_INFO",
    similes: [
        "WARZ_TOKEN_INFO",
        "TOKEN_INFO",
        "WARZ_PRICE",
        "TOKEN_PRICE",
        "WARZ_STATS",
        "TOKEN_STATS",
    ],
    description: "Get current WARZ token information including price, market cap, and trading data",
    validate: async (runtime: IAgentRuntime, message: Memory) => {
        const text = message.content.text.toLowerCase();
        return (
            text.includes("warz") &&
            (text.includes("price") ||
                text.includes("token") ||
                text.includes("info") ||
                text.includes("stats") ||
                text.includes("market") ||
                text.includes("cap"))
        );
    },
    handler: async (
        runtime: IAgentRuntime,
        message: Memory,
        state: State,
        options: any,
        callback: HandlerCallback
    ) => {
        try {
            elizaLogger.log("Fetching WARZ token information...");

            // WARZ token contract on BSC
            const warzContract = "0x82be242bdf3a5c8da8fe3c1fa303c1d8d0e7bb7f";
            
            // Mock data for now - in production, you'd fetch from PancakeSwap API or DeFiLlama
            const tokenInfo = {
                symbol: "WARZ",
                name: "Crypto Warz",
                contract: warzContract,
                network: "Binance Smart Chain",
                price: "$0.000123", // Mock price
                marketCap: "$1.2M", // Mock market cap
                volume24h: "$45.6K", // Mock volume
                priceChange24h: "+5.67%", // Mock price change
                holders: "2,847", // Mock holders count
                totalSupply: "1,000,000,000 WARZ",
                dex: "PancakeSwap V2",
            };

            const response = `🎮 **WARZ Token Info** 🎮

**${tokenInfo.name} (${tokenInfo.symbol})**
📊 Price: ${tokenInfo.price}
📈 24h Change: ${tokenInfo.priceChange24h}
💰 Market Cap: ${tokenInfo.marketCap}
📊 24h Volume: ${tokenInfo.volume24h}
👥 Holders: ${tokenInfo.holders}
🔗 Network: ${tokenInfo.network}
🏪 DEX: ${tokenInfo.dex}

**Contract:** \`${tokenInfo.contract}\`

💡 *WARZ is the native token for Crypto Warz tower defense game. Earn WARZ by playing, staking, and participating in the ecosystem!*

🎯 **Quick Links:**
• Play Game: cryptowarz.io
• Trade on PancakeSwap
• Join Discord: discord.gg/4mddparqpz`;

            callback({
                text: response,
                content: {
                    text: response,
                    action: "GET_WARZ_TOKEN_INFO",
                    source: "warz_token_action",
                    tokenData: tokenInfo,
                },
            });

            return true;
        } catch (error) {
            elizaLogger.error("Error fetching WARZ token info:", error);
            
            callback({
                text: "sorry, having trouble fetching warz token info right now. the token is on bsc at contract 0x82be242bdf3a5c8da8fe3c1fa303c1d8d0e7bb7f and trades on pancakeswap",
                content: {
                    text: "Error fetching token information",
                    action: "GET_WARZ_TOKEN_INFO",
                    error: error.message,
                },
            });

            return false;
        }
    },
    examples: [
        [
            {
                user: "{{user1}}",
                content: {
                    text: "what's the current WARZ token price?",
                },
            },
            {
                user: "{{agentName}}",
                content: {
                    text: "checking warz token price for you...",
                    action: "GET_WARZ_TOKEN_INFO",
                },
            },
        ],
        [
            {
                user: "{{user1}}",
                content: {
                    text: "show me WARZ token stats",
                },
            },
            {
                user: "{{agentName}}",
                content: {
                    text: "fetching the latest warz token information...",
                    action: "GET_WARZ_TOKEN_INFO",
                },
            },
        ],
    ],
};
