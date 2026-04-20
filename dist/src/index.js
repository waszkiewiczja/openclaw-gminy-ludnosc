import { definePluginEntry, } from "openclaw/plugin-sdk/plugin-entry";
import { clampRequestedLimit, resolvePluginConfig } from "./config.js";
import { loadGminaEntries } from "./dataset.js";
import { buildSearchPayload, formatPayloadAsText } from "./format.js";
import { searchEntries } from "./search.js";
const toolParameters = {
    type: "object",
    additionalProperties: false,
    properties: {
        query: {
            type: "string",
            description: "Nazwa gminy, powiatu, województwa lub typ gminy (miejska, wiejska, miejsko-wiejska) do wyszukania.",
        },
        limit: {
            type: "integer",
            minimum: 1,
            maximum: 100,
            description: "Maksymalna liczba wyników do zwrócenia.",
        },
    },
    required: ["query"],
};
export default definePluginEntry({
    id: "gminy-ludnosc",
    name: "Ludność gmin Polski",
    description: "Search Polish municipality (gmina) population data by name, powiat, voivodeship, or type. Tool and /gminy command for OpenClaw.",
    register(api) {
        const config = resolvePluginConfig(api.pluginConfig);
        api.registerTool({
            name: "search_gmina_population",
            label: "Ludność gmin Polski",
            description: "Wyszukuje ludność gmin w Polsce po nazwie gminy, powiatu, województwa lub typie gminy.",
            parameters: toolParameters,
            async execute(_toolCallId, params) {
                const payload = await runSearch(params, config, api);
                return {
                    content: [
                        {
                            type: "text",
                            text: formatPayloadAsText(payload),
                        },
                    ],
                    details: payload,
                };
            },
        });
        api.registerCommand({
            name: "gminy",
            description: "Wyszukaj ludność gmin w Polsce po nazwie gminy, powiatu, województwa lub typie.",
            acceptsArgs: true,
            handler: async (ctx) => {
                const query = ctx.args?.trim() ?? "";
                if (!query) {
                    return {
                        text: "Użycie: /gminy <zapytanie>\nPrzykład: /gminy Kraków\nPrzykład: /gminy dolnośląskie\nPrzykład: /gminy gmina miejska\nPrzykład: /gminy bolesławiecki",
                    };
                }
                const payload = await runSearch({ query }, config, api);
                return { text: formatPayloadAsText(payload) };
            },
        });
        api.logger.info?.("[gminy-ludnosc] Registered search_gmina_population tool and /gminy command");
    },
});
async function runSearch(params, config, api) {
    const query = params.query?.trim() ?? "";
    if (!query) {
        throw new Error("query is required");
    }
    const limit = clampRequestedLimit(params.limit, config);
    const entries = await loadGminaEntries();
    const matches = searchEntries(entries, query, limit);
    api.logger.debug?.(`[gminy-ludnosc] Search query: ${query}; returned: ${matches.length}`);
    return buildSearchPayload(query, matches.map((m) => ({
        gmina: m.gmina,
        powiat: m.powiat,
        wojewodztwo: m.wojewodztwo,
        typ: m.typ,
        ludnosc: m.ludnosc,
        matchField: m.matchField,
    })));
}
