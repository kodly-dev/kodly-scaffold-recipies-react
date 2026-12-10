import { LandingPageLayout } from "@/modules/landing/layouts/landing-page-layout";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_landing")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <LandingPageLayout>
      <Outlet />
    </LandingPageLayout>
  );
}
