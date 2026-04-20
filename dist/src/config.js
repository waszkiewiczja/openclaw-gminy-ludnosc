const DEFAULT_CONFIG = {
    defaultLimit: 10,
    maxLimit: 30,
};
export function resolvePluginConfig(value) {
    if (!value || typeof value !== "object") {
        return DEFAULT_CONFIG;
    }
    const candidate = value;
    const defaultLimit = normalizeLimit(candidate.defaultLimit, DEFAULT_CONFIG.defaultLimit);
    const maxLimit = normalizeLimit(candidate.maxLimit, DEFAULT_CONFIG.maxLimit);
    return {
        defaultLimit: Math.min(defaultLimit, maxLimit),
        maxLimit,
    };
}
export function clampRequestedLimit(limit, config) {
    const normalized = normalizeLimit(limit, config.defaultLimit);
    return Math.max(1, Math.min(normalized, config.maxLimit));
}
function normalizeLimit(value, fallback) {
    if (typeof value === "number" && Number.isInteger(value) && value > 0) {
        return value;
    }
    return fallback;
}
