import { createRouter } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";

export const router = createRouter({
  basepath: import.meta.env.BASE_URL,
  routeTree,
});
