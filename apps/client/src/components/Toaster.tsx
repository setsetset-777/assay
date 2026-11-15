import { Toaster as SonnerToaster, toast as sonnerToast } from "sonner";
import CloseSvg from "@/assets/svgs/icons/close.svg?react";
import ErrorSvg from "@/assets/svgs/icons/error.svg?react";
import SuccessSvg from "@/assets/svgs/icons/success.svg?react";
import clsx from "clsx";

import "./Toaster.scss";

interface ToastProps {
  id: string | number;
  title: string;
  description?: string;
  type?: "critical" | "success" | "info";
}

export const Toaster = () => <SonnerToaster expand />;

export function toast(toast: Omit<ToastProps, "id">) {
  return sonnerToast.custom(
    (id) => (
      <Toast
        id={id}
        title={toast.title}
        description={toast.description}
        type={toast.type}
      />
    ),
    {
      duration: toast.type === "critical" ? 10_000 : 4000,
    },
  );
}

const Toast = (props: ToastProps) => {
  const { title, description, id, type = "info" } = props;

  return (
    <div className={clsx("toast", `toast--${type}`)}>
      <div className="toast__body">
        {type === "critical" && <ErrorSvg className="toast__icon" />}
        {type === "success" && <SuccessSvg className="toast__icon" />}
        <div className="toast__content">
          {title && <p className="toast__title">{title}</p>}
          {description && <p className="toast__description">{description}</p>}
        </div>
      </div>
      <button
        className="toast__close"
        onClick={() => {
          sonnerToast.dismiss(id);
        }}
      >
        <CloseSvg />
      </button>
    </div>
  );
};
