import clsx from "classnames";

interface NotificationProps {
  message: string;
  type?: "success" | "error" | "info";
}

const Notification = ({ message, type = "info" }: NotificationProps) => (
  <div
    className={clsx(
      "glass-panel rounded-xl px-4 py-3 text-sm",
      type === "success" && "border-emerald-400/40 text-emerald-100",
      type === "error" && "border-red-400/40 text-red-100",
      type === "info" && "border-blue-400/40 text-blue-50"
    )}
  >
    {message}
  </div>
);

export default Notification;
