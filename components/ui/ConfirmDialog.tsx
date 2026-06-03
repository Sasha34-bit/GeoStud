import { ReactNode } from "react";
import Button from "./Button";

interface ConfirmDialogProps {
  title: string;
  description?: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  footer?: ReactNode;
}

const ConfirmDialog = ({
  title,
  description,
  onConfirm,
  onCancel,
  confirmLabel = "Подтвердить",
  cancelLabel = "Отмена",
  footer,
}: ConfirmDialogProps) => (
  <div className="glass-panel rounded-2xl p-6">
    <div className="space-y-2 pb-4">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      {description && <p className="text-sm text-slate-300">{description}</p>}
    </div>
    <div className="flex items-center justify-end gap-3 pt-2">
      <Button variant="ghost" onClick={onCancel}>
        {cancelLabel}
      </Button>
      <Button onClick={onConfirm}>{confirmLabel}</Button>
    </div>
    {footer}
  </div>
);

export default ConfirmDialog;
