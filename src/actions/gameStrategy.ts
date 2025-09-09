import {
    Action,
    IAgentRuntime,
    Memory,
    State,
    HandlerCallback,
    elizaLogger,
} from "@elizaos/core";

export const gameStrategyAction: Action = {
    name: "GET_GAME_STRATEGY",
    similes: [
        "TOWER_DEFENSE_STRATEGY",
        "GAME_STRATEGY",
        "CRYPTO_WARZ_STRATEGY",
        "TOWER_PLACEMENT",
        "GAME_TIPS",
        "STRATEGY_GUIDE",
    ],
    description: "Provide tower defense strategies and gameplay tips for Crypto Warz",
    validate: async (runtime: IAgentRuntime, message: Memory) => {
        const text = message.content.text.toLowerCase();
        return (
            (text.includes("strategy") ||
                text.includes("tips") ||
                text.includes("guide") ||
                text.includes("help") ||
                text.includes("tower") ||
                text.includes("defense") ||
                text.includes("placement") ||
                text.includes("build") ||
                text.includes("upgrade")) &&
            (text.includes("game") ||
                text.includes("crypto") ||
                text.includes("warz") ||
                text.includes("tower") ||
                text.includes("defense"))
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
            elizaLogger.log("Providing game strategy advice...");

            const text = message.content.text.toLowerCase();
            let response = "";

            if (text.includes("beginner") || text.includes("new") || text.includes("start")) {
                response = `🎮 **Beginner's Tower Defense Strategy** 🎮

**Essential Starting Tips:**
🏗️ **Tower Placement:**
• Place archer towers at choke points first
• Upgrade existing towers before building new ones
• Leave space for upgrades - towers get bigger!

⚔️ **Early Game (Waves 1-10):**
• Start with 2-3 archer towers
• Upgrade to fire towers for splash damage
• Focus on one upgrade path initially

🧊 **Mid Game (Waves 11-25):**
• Add ice towers for crowd control
• Mix damage types (fire + ice combo)
• Start building toward King Kether defense

💎 **Resource Management:**
• Prioritize tower upgrades over quantity
• Save resources for emergency situations
• Reinvest earnings into better positions

🎯 **Pro Tip:** The "funnel and burn" strategy works best - create chokepoints with ice towers, then burn enemies with upgraded fire towers!`;

            } else if (text.includes("advanced") || text.includes("pro") || text.includes("expert")) {
                response = `🎮 **Advanced Tower Defense Strategies** 🎮

**Meta Strategies:**
🔥 **The Phoenix Formation:**
• Central fire tower cluster with ice tower perimeter
• Maximizes splash damage overlap
• Effective against swarm waves

⚡ **Lightning Network:**
• Chain lightning towers for maximum coverage
• Best for high-health single targets
• Requires precise timing upgrades

🛡️ **King Kether Defense:**
• Ultimate boss requires specialized setup
• Combine all tower types in layered defense
• Save ultimate abilities for final phase

📊 **Economic Optimization:**
• Calculate DPS per gold spent
• Timing upgrades with wave difficulty spikes
• Balance immediate needs vs long-term power

🎯 **Advanced Tips:**
• Study enemy spawn patterns
• Pre-position for known difficult waves
• Use terrain advantages for natural funneling

💰 **Earning Optimization:**
• Higher waves = better WARZ rewards
• Perfect clears give bonus multipliers
• Participate in tournaments for max earnings`;

            } else if (text.includes("tower") && text.includes("type")) {
                response = `🎮 **Tower Types & Upgrade Paths** 🎮

🏹 **Archer Tower:**
• Base damage dealer
• Upgrades: Ranger → Sniper → Master Archer
• Best for: Single target, long range

🔥 **Fire Tower:**
• Splash damage specialist
• Upgrades: Flame → Inferno → Phoenix
• Best for: Groups, area denial

🧊 **Ice Tower:**
• Crowd control master
• Upgrades: Frost → Blizzard → Absolute Zero
• Best for: Slowing, support

⚡ **Lightning Tower:**
• Chain damage dealer
• Upgrades: Spark → Storm → Thunder God
• Best for: Multiple targets, high damage

🛡️ **Support Towers:**
• Boost other towers' effectiveness
• Various utility functions
• Essential for advanced strategies

💡 **Synergy Tips:**
• Ice + Fire = Maximum damage uptime
• Lightning + Archer = Perfect chain combos
• Support towers multiply effectiveness`;

            } else {
                response = `🎮 **General Crypto Warz Strategy** 🎮

**Core Principles:**
🎯 **Positioning is Everything:**
• Study the map before placing towers
• Identify natural chokepoints
• Plan for tower upgrade space

⚔️ **Damage Type Balance:**
• Mix physical and magical damage
• Counter enemy resistances
• Adapt to wave compositions

💰 **Resource Management:**
• Upgrade existing towers first
• Build only when necessary
• Save for emergency situations

🏆 **Earning WARZ Tokens:**
• Complete daily challenges
• Participate in tournaments
• Perfect wave clears for bonuses
• Stake tokens for additional rewards

🎮 **Want specific advice?** Ask about:
• Beginner strategies
• Advanced tactics
• Tower types and upgrades
• King Kether boss fight
• Tournament preparation`;
            }

            callback({
                text: response,
                content: {
                    text: response,
                    action: "GET_GAME_STRATEGY",
                    source: "game_strategy_action",
                },
            });

            return true;
        } catch (error) {
            elizaLogger.error("Error providing game strategy:", error);
            
            callback({
                text: "having trouble accessing my strategy database right now, but here's a quick tip: start with archer towers at choke points, upgrade before building new ones, and always save resources for the tough waves!",
                content: {
                    text: "Error providing game strategy",
                    action: "GET_GAME_STRATEGY",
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
                    text: "what's the best tower defense strategy for beginners?",
                },
            },
            {
                user: "{{agentName}}",
                content: {
                    text: "let me share some beginner-friendly tower defense strategies...",
                    action: "GET_GAME_STRATEGY",
                },
            },
        ],
        [
            {
                user: "{{user1}}",
                content: {
                    text: "how do I beat King Kether?",
                },
            },
            {
                user: "{{agentName}}",
                content: {
                    text: "king kether is tough! here's the advanced strategy you need...",
                    action: "GET_GAME_STRATEGY",
                },
            },
        ],
    ],
};
