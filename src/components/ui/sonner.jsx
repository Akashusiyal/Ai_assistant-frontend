import { Toaster as Sonner } from "sonner";

export function Toaster(props) {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#0F172A",
          color: "#F8FAFC",
          border: "1px solid rgba(148,163,184,0.22)",
          borderRadius: "10px",
          fontFamily: '"IBM Plex Sans", "Segoe UI", system-ui, sans-serif',
          fontSize: "0.87rem",
        },
      }}
      {...props}
    />
  );
}
