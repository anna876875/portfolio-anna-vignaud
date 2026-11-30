export type NavType = "zoom-in" | "zoom-out" | "right" | "left";

let _dir: NavType = "zoom-in";

export const setNavDir = (d: NavType) => {
  _dir = d;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<NavType>("pf-nav", { detail: d }));
  }
};

export const getNavDir = (): NavType => _dir;
