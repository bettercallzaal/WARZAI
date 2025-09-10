import {
    Action,
    IAgentRuntime,
    Memory,
    State,
    HandlerCallback,
    elizaLogger,
} from "@elizaos/core";

const HELIUS_ENDPOINT = process.env.HELIUS_API_KEY
    ? `https://api.helius.xyz/v0/token/mint/9dF1hjocKpXc6dER8s25tVujmGQU8zoNNbfWq1FQpump/rich-list?api-key=${process.env.HELIUS_API_KEY}`
    : "";

export const warzTopHoldersAction: Action = {
    name: "GET_WARZ_HOLDERS",
    similes: ["WARZ_HOLDERS", "TOP_HOLDERS", "RICH_LIST"],
    description: "Fetch top 10 holders of $WARZ token on Solana via Helius API",
    validate: async (_rt: IAgentRuntime, message: Memory) => {
        const t = message.content.text.toLowerCase();
        return t.includes("holders") || t.includes("rich list") || t.includes("top wallets");
    },
    handler: async (
        _runtime: IAgentRuntime,
        _message: Memory,
        _state: State,
        _opts: any,
        callback: HandlerCallback,
    ) => {
        if (!HELIUS_ENDPOINT) {
            callback({
                text: "heluis api key missing. set HELIUS_API_KEY in env.",
            });
            return false;
        }
        try {
            const res = await fetch(HELIUS_ENDPOINT);
            if (!res.ok) throw new Error(`status ${res.status}`);
            const data = (await res.json()) as {
                owner: string;
                amount: string;
                pct: number;
            }[];
            const top = data.slice(0, 10);
            const lines = top.map((h, i) => `${i + 1}. ${h.owner.slice(0, 4)}…${h.owner.slice(-4)} ▸ ${(Number(h.amount) / 1e9).toFixed(1)} M ($${(h.pct * 100).toFixed(1)}%)`);
            const reply = `🏦 **top $WARZ holders**\n${lines.join("\n")}\n_on-chain via helius • not financial advice_`;
            callback({ text: reply });
            return true;
        } catch (e) {
            elizaLogger.error("error fetching holders", e);
            callback({ text: "couldn’t fetch holders right now." });
            return false;
        }
    },
    examples: [
        [
            { user: "{{user1}}", content: { text: "who holds the most warz?" } },
            { user: "{{agentName}}", content: { text: "fetching the top holders list...", action: "GET_WARZ_HOLDERS" } }
        ]
    ],
};
