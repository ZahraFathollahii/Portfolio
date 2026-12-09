import type enProjects from "@/locales/en/projects.json";

export type XRayContent = typeof enProjects.ganotic.xray;
export type ArchitectureNodeId =
  "storefront" | "admin" | "ui" | "types" | "api" | "tests";

/** Verified in ../Ganotic. This intentionally depicts a front-end subset, not deployment topology. */
export const architectureNodes: readonly {
  id: ArchitectureNodeId;
  source: string;
}[] = [
  { id: "storefront", source: "apps/storefront/package.json" },
  { id: "admin", source: "apps/admin/package.json" },
  { id: "ui", source: "packages/ui/package.json" },
  { id: "types", source: "packages/types/package.json" },
  { id: "api", source: "apps/storefront/src/shared/lib/browser-api.ts" },
  { id: "tests", source: "apps/storefront/e2e/cart-first-paint.spec.ts" },
];

export const architectureEdges: readonly (readonly [
  ArchitectureNodeId,
  ArchitectureNodeId,
])[] = [
  ["storefront", "ui"],
  ["storefront", "types"],
  ["admin", "ui"],
  ["admin", "types"],
  ["storefront", "api"],
  ["tests", "storefront"],
  ["tests", "admin"],
  ["tests", "ui"],
];

/** Sources for the signed-in quantity workflow, in presentation order. */
export const cartFlowSources = [
  "features/cart/components/cart-view.tsx",
  "features/cart/use-cart.ts · useCartMutations",
  "shared/lib/browser-api.ts",
  "apps/api/src/modules/cart/cart.controller.ts",
  "features/cart/use-cart.ts · onSuccess",
  "features/cart/components/cart-view.tsx · onError",
] as const;
