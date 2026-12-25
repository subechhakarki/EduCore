import { createContext, useContext } from "react";

export const ToastContext = createContext(null);

// Use inside any component:
// const toast = useToast(); toast.success("Profile updated");
export function useToast() {
  return useContext(ToastContext);
}
