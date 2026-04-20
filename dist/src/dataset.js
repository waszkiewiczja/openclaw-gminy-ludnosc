import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { normalizeText } from "./normalize.js";
let entriesPromise = null;
export function loadGminaEntries() {
    if (!entriesPromise) {
        entriesPromise = readJsonFile("../gminy.json")
            .then((raw) => raw.map(toGminaEntry))
            .catch((error) => {
            entriesPromise = null;
            throw error;
        });
    }
    return entriesPromise;
}
async function readJsonFile(relativePath) {
    const filePath = fileURLToPath(new URL(relativePath, import.meta.url));
    const source = await readFile(filePath, "utf8");
    return JSON.parse(source);
}
function toGminaEntry(item) {
    return {
        gmina: item.g,
        powiat: item.p,
        wojewodztwo: item.w,
        typ: item.t,
        ludnosc: item.l,
        normalizedGmina: normalizeText(item.g),
        normalizedPowiat: normalizeText(item.p),
        normalizedWojewodztwo: normalizeText(item.w),
        normalizedTyp: normalizeText(item.t),
    };
}
