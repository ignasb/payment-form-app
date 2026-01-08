export default function (iban: string) {
    return iban.replace(/(.{4})/g, '$1 ').trim();
}
