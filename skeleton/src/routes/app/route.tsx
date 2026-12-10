import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppLayout } from "@/modules/app/layouts/app-layout";

// This app has no sign-in. When an approved plan adds sign-in, guard this route
// here with beforeLoad. Read the app-auth skill first.
export const Route = createFileRoute("/app")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}
