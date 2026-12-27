import { Toaster as Sonner } from "sonner";

export function Toaster(props) {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#102421",
          color: "#FFFDF8",
          border: "1px solid rgba(255,253,248,0.14)",
          borderRadius: "14px",
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: "0.87rem",
        },
      }}
      {...props}
    />
  );
}
