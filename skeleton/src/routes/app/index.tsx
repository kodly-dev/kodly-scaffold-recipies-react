import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/app/")({
  component: AppIndex,
});

function AppIndex() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold mb-4">{t("app.welcome.title")}</h1>
        <p className="text-muted-foreground">{t("app.welcome.message")}</p>
      </div>
    </div>
  );
}
