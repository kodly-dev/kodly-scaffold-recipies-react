import { RouterProvider } from "@tanstack/react-router";
import { Toaster } from "sonner";
import "@/index.css";
import { router } from "@/router";

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <RouterProvider router={router} />
    </>
  );
}
