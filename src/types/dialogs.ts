export interface FormDialogProps {
    title: string;
    open: boolean;
    onClose: (value: string) => void;
    children: React.ReactNode
}