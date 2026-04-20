import { normalizeText } from "./normalize.js";
export function searchEntries(entries, query, limit) {
    const trimmed = query.trim();
    if (!trimmed)
        return [];
    const normalizedQuery = normalizeText(trimmed);
    const results = [];
    for (const entry of entries) {
        let score = 0;
        let matchField = "gmina";
        // Gmina name match (highest priority)
        const gminaScore = computeFieldScore(entry.normalizedGmina, normalizedQuery);
        if (gminaScore > 0) {
            score = gminaScore;
            matchField = "gmina";
        }
        // Powiat match
        const powiatScore = computeFieldScore(entry.normalizedPowiat, normalizedQuery);
        if (powiatScore * 0.8 > score) {
            score = powiatScore * 0.8;
            matchField = "powiat";
        }
        // Województwo match
        const wojScore = computeFieldScore(entry.normalizedWojewodztwo, normalizedQuery);
        if (wojScore * 0.6 > score) {
            score = wojScore * 0.6;
            matchField = "wojewodztwo";
        }
        // Typ match
        const typScore = computeFieldScore(entry.normalizedTyp, normalizedQuery);
        if (typScore * 0.5 > score) {
            score = typScore * 0.5;
            matchField = "typ";
        }
        if (score > 0) {
            results.push({
                gmina: entry.gmina,
                powiat: entry.powiat,
                wojewodztwo: entry.wojewodztwo,
                typ: entry.typ,
                ludnosc: entry.ludnosc,
                score,
                matchField,
            });
        }
    }
    return results
        .sort((a, b) => b.score - a.score || b.ludnosc - a.ludnosc)
        .slice(0, limit);
}
function computeFieldScore(fieldValue, query) {
    if (fieldValue === query)
        return 1200;
    if (fieldValue.startsWith(query))
        return 800;
    if (fieldValue.includes(query))
        return 400;
    return 0;
}
