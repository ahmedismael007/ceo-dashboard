import { i18n } from "../../../i18n-config";

export function getLocaleFromPath(pathname?: string): string {
    const path = pathname ?? (typeof window !== "undefined" ? window.location.pathname : "");

    if (!path) return i18n.defaultLocale;

    const parts = path.split("/");
    const firstPart = parts[1];

    if (i18n.locales.includes(firstPart)) {
        return firstPart;
    }

    return i18n.defaultLocale;
}
