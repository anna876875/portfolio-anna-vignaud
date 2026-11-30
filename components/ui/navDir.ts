let _dir: "right" | "left" = "right";
export const setNavDir = (d: "right" | "left") => { _dir = d; };
export const getNavDir = () => _dir;
