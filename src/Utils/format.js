export function formatThousands(value, locale = "es-PE", currency = "PEN") {
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: 2
    }).format(value);
}