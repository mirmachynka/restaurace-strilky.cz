import { semantic, token, ui } from "#3vf4qlwszcip";

const white = token.color("white", "500");
const primary = token.color("primary", "500");
const secondary = token.color("secondary", "500");

export const button = {
  root: {
    background: "transparent",
    border: "1px solid transparent",
    color: semantic.textColor,
    fontFamily: ui.fontSans,
    fontWeight: "600",
    gap: "0.5rem",
    letterSpacing: "0",
    paddingBlock: "0",
    radius: "0.5rem",
    textTransform: "none",
    whiteSpace: "nowrap",
  },
  sizes: {
    lg: { fontSize: "1rem", height: "3rem", paddingInline: "1.75rem" },
    md: { fontSize: "0.875rem", height: "2.5rem", paddingInline: "1rem" },
    sm: { fontSize: "0.8rem", height: "2.25rem", paddingInline: "0.875rem" },
  },
  variants: {
    accent: {
      bg: secondary,
      border: secondary,
      color: white,
      state: {
        hover: { bg: token.colorMix(secondary, "90%", "white"), border: token.colorMix(secondary, "90%", "white"), color: white },
      },
    },
    chip: {
      bg: white,
      border: semantic.borderSurface1,
      borderWidth: "1px",
      color: semantic.textColor,
      state: {
        hover: { bg: semantic.surface2, border: semantic.borderSurface1, color: semantic.textColor },
      },
    },
    ghost: {
      bg: "transparent",
      border: "transparent",
      color: semantic.textColor,
      state: {
        hover: { bg: semantic.surface2, border: "transparent", color: semantic.textColor },
      },
    },
    highlight: {
      bg: primary,
      border: primary,
      color: white,
      state: {
        hover: { bg: token.colorMix(primary, "92%", "white"), border: token.colorMix(primary, "92%", "white"), color: white },
      },
    },
    outline: {
      bg: "transparent",
      border: token.colorMix(white, "24%", "transparent"),
      color: white,
      state: {
        hover: {
          bg: token.colorMix(white, "10%", "transparent"),
          border: token.colorMix(white, "38%", "transparent"),
          color: white,
        },
      },
    },
    white: {
      bg: white,
      border: white,
      color: primary,
      state: {
        hover: { bg: token.colorMix(white, "90%", primary), border: token.colorMix(white, "90%", primary), color: primary },
      },
    },
  },
};
