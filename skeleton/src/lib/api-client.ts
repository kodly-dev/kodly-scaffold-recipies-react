import { client } from "@/sdk/client.gen";
import type { SupportedLanguages } from "@/lib/i18n";

const ACCEPT_LANGUAGE_HEADER = "accept-language";

/** Sends the selected language with every API request. */
export const setLocaleInClient = (locale: SupportedLanguages) => {
  client.setConfig({
    headers: {
      [ACCEPT_LANGUAGE_HEADER]: locale,
    },
  });
};
