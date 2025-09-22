export type Account = {
    account_code: string;
    classification: string;
    name: string;
    activity: string;
    parent_id: number | null;
    show_in_expense_claims: boolean;
    bank_account_id: number | null;
    is_locked: boolean;
    lock_reason: string | null;
    is_system: boolean;
    is_payment_enabled: boolean;
};
