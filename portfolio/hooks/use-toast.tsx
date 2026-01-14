// hooks/use-toast.ts
"use client";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const toastVariants = cva(
  "fixed bottom-4 right-4 z-50 rounded-md border p-4 shadow-lg transition-all",
  {
    variants: {
      variant: {
        default: "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white",
        destructive: "bg-red-500 text-white border-red-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface ToastProps extends VariantProps<typeof toastVariants> {
  title: string;
  description?: string;
}

export function useToast() {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  const toast = ({ title, description, variant }: ToastProps) => {
    setToasts((prev) => [...prev, { title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.slice(1));
    }, 3000);
  };

  const ToastComponent = () => (
    <>
      {toasts.map((t, index) => (
        <div
          key={index}
          className={cn(toastVariants({ variant: t.variant }))}
        >
          <h4 className="font-semibold">{t.title}</h4>
          {t.description && <p className="text-sm mt-1">{t.description}</p>}
        </div>
      ))}
    </>
  );

  return { toast, ToastComponent };
}