import {
    Action,
    IAgentRuntime,
    Memory,
    State,
    HandlerCallback,
    elizaLogger,
} from "@elizaos/core";

export const communityInfoAction: Action = {
    name: "GET_COMMUNITY_INFO",
    similes: [
        "COMMUNITY_INFO",
        "SOCIAL_LINKS",
        "DISCORD_LINK",
        "TELEGRAM_LINK",
        "TWITTER_LINK",
        "COMMUNITY_CHANNELS",
    ],
    description: "Provide Crypto Warz community information and social links",
    validate: async (runtime: IAgentRuntime, message: Memory) => {
        const text = message.content.text.toLowerCase();
        return (
            text.includes("community") ||
            text.includes("discord") ||
            text.includes("telegram") ||
            text.includes("twitter") ||
            text.includes("social") ||
            text.includes("links") ||
            text.includes("join") ||
            text.includes("connect")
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
            elizaLogger.log("Providing community information...");

            const response = `🎮 **Join the Crypto Warz Community!** 🎮

**Official Channels:**
🔗 **Discord:** discord.gg/4mddparqpz
• Main community hub
• Strategy discussions
• Tournament announcements
• Direct support

📱 **Telegram:**
• Global Chat: t.me/cryptowarzglobal
• Announcements: t.me/cryptowarzAnnouncements

🐦 **Twitter:** @cryptowarz_p2e
• Latest updates and news
• Community highlights
• Partnership announcements

🎯 **Game Portal:** cryptowarz.io
• Play the game directly
• Access your NFTs
• Track your earnings

**Community Benefits:**
✨ Strategy sharing and tips
🏆 Tournament participation
💰 Exclusive reward opportunities
🎮 Beta access to new features
🤝 Connect with fellow players
📈 Market insights and analysis

**Getting Started:**
1. Join our Discord for the best experience
2. Follow announcements channel for updates
3. Participate in daily discussions
4. Share your strategies and victories!

💡 *The Crypto Warz community is all about helping each other succeed in the play-to-earn revolution!*`;

            callback({
                text: response,
                content: {
                    text: response,
                    action: "GET_COMMUNITY_INFO",
                    source: "community_info_action",
                },
            });

            return true;
        } catch (error) {
            elizaLogger.error("Error providing community info:", error);
            
            callback({
                text: "join our community! discord: discord.gg/4mddparqpz, telegram: t.me/cryptowarzglobal, twitter: @cryptowarz_p2e. that's where all the action happens!",
                content: {
                    text: "Error providing community information",
                    action: "GET_COMMUNITY_INFO",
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
                    text: "where can I join the community?",
                },
            },
            {
                user: "{{agentName}}",
                content: {
                    text: "let me share all our community channels with you...",
                    action: "GET_COMMUNITY_INFO",
                },
            },
        ],
        [
            {
                user: "{{user1}}",
                content: {
                    text: "what's the discord link?",
                },
            },
            {
                user: "{{agentName}}",
                content: {
                    text: "here are all our social links and community info...",
                    action: "GET_COMMUNITY_INFO",
                },
            },
        ],
    ],
};
