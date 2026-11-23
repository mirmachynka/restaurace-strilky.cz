import { semantic, token } from "#3vf4qlwszcip";

const border = token.border(semantic.borderSurface1);

export const shell = {
  header: {
    actionsGap: "0.5rem",
    brand: {
      color: semantic.textColor,
      fontFamily: "var(--tbf-font-family-display, \"Playfair Display\", Georgia, serif)",
      fontSize: "1.125rem",
      fontWeight: "700",
    },
    gap: "1rem",
    barPx: "clamp(1rem, 3vw, 1.5rem)",
    maxWidth: "69rem",
    menu: {
      background: token.color("white", "500"),
      border,
      footer: { border },
      link: { color: semantic.textColor, fontWeight: "500", py: "0.625rem" },
    },
    navGap: "1.75rem",
    root: {
      backdropFilter: "blur(12px)",
      background: token.colorMix(token.color("white", "500"), "85%", "transparent"),
      border,
    },
  },
};
