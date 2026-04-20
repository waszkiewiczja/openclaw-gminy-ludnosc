export function normalizeText(value) {
    return value
        .replace(/\u00a0/g, " ")
        .replace(/[łŁ]/g, "l")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}
