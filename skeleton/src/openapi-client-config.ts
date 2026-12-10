import type { CreateClientConfig } from "@/sdk/client.gen";

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseURL: import.meta.env.VITE_API_BASE_URL,
});
