export type NavType = "zoom-in" | "zoom-out" | "right" | "left";

let _dir: NavType = "zoom-in";
export const setNavDir = (d: NavType) => { _dir = d; };
export const getNavDir = (): NavType => _dir;
