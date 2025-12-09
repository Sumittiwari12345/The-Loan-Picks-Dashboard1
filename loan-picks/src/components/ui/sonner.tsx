import { Toaster as SonnerToaster } from "sonner";

export const Toaster = () => (
  <SonnerToaster
    position="top-right"
    closeButton
    toastOptions={{ className: "bg-card border shadow-md" }}
  />
);
