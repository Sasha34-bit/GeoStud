import { ReactNode } from "react";
import Button from "./Button";

interface InputDialogProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}

const InputDialog = ({ title, description, actions, children }: InputDialogProps) => (
  <div className="surface-card p-6 md:p-8">
    <div className="space-y-1 pb-4">
      <p className="panel-label">Настройка</p>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      {description && <p className="text-sm leading-7 text-[#d1d5db]">{description}</p>}
    </div>
    <div className="space-y-4">{children}</div>
    <div className="mt-6 flex justify-end gap-3">
      {actions ?? <Button>Сохранить</Button>}
    </div>
  </div>
);

export default InputDialog;
