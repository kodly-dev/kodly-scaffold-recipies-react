import { PageLayout } from "@/components/layout/page-layout";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageLayout mainClassName="container mx-auto p-8">{children}</PageLayout>
  );
}
