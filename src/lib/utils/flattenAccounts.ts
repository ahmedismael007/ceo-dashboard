export interface Account {
    id: string;
    name: {
        ar: string;
        en: string;
        [key: string]: string;
    };
    account_code?: string;
    children?: Account[];
}

export interface FlattenedAccount {
    id: string;
    name: string;
}

export const flattenAccounts = (
    accounts: Account[],
    lang: string = "ar",
    depth = 0
): FlattenedAccount[] => {
    return accounts.flatMap((account) => {
        let nameObj: { [key: string]: string } = { ar: "", en: "" };

        if (account.name) {
            try {
                nameObj = typeof account.name === "string" ? JSON.parse(account.name) : account.name;
            } catch (e) {
                console.warn(`Failed to parse account name for id ${account.id}`, e);
            }
        }

        return [
            {
                id: account.id,
                name: `${"— ".repeat(depth)} ${account.account_code ?? ""} - ${nameObj[lang] ?? nameObj["ar"] ?? ""}`,
            },
            ...(account.children ? flattenAccounts(account.children, lang, depth + 1) : []),
        ];
    });
};


