export function buildSearchPayload(query, matches) {
    return {
        query,
        returned: matches.length,
        matches,
    };
}
export function formatPayloadAsText(payload) {
    if (payload.matches.length === 0) {
        return `Brak wyników dla: ${payload.query}`;
    }
    const lines = [
        `Wyniki dla: ${payload.query}`,
        `Znalezione: ${payload.returned}`,
        "",
        ...payload.matches.map(formatMatch),
    ];
    return lines.join("\n");
}
function formatMatch(match, index) {
    const ludnoscFormatted = match.ludnosc.toLocaleString("pl-PL");
    return `${index + 1}. ${match.gmina} (${match.typ}) – ${ludnoscFormatted} mieszk. (pow. ${match.powiat}, woj. ${match.wojewodztwo.toLowerCase()})`;
}
