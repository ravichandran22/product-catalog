import { alpha, createTheme } from "@mui/material/styles";

const getModePalette = (mode) => {
  if (mode === "light") {
    return {
      background: {
        default: "#F4F7FB",
        paper: "rgba(255,255,255,0.78)",
      },
      text: {
        primary: "#0F172A",
        secondary: "#475569",
      },
      divider: "rgba(15, 23, 42, 0.08)",
    };
  }

  return {
    background: {
      default: "#0B1120",
      paper: "rgba(255,255,255,0.08)",
    },
    text: {
      primary: "#E5EEF8",
      secondary: "#94A3B8",
    },
    divider: "rgba(255,255,255,0.08)",
  };
};

export const createAppTheme = (mode = "dark") => {
  const paletteByMode = getModePalette(mode);

  return createTheme({
    palette: {
      mode,
      primary: { main: "#6366F1" },
      secondary: { main: "#06B6D4" },
      success: { main: "#10B981" },
      warning: { main: "#F59E0B" },
      error: { main: "#F43F5E" },
      background: paletteByMode.background,
      text: paletteByMode.text,
      divider: paletteByMode.divider,
    },
    shape: {
      borderRadius: 16,
    },
    typography: {
      fontFamily: '"Inter", sans-serif',
      h1: {
        fontSize: "clamp(2.8rem, 6vw, 5rem)",
        fontWeight: 800,
        letterSpacing: "-0.04em",
        lineHeight: 0.95,
      },
      h2: {
        fontSize: "clamp(2rem, 4vw, 3rem)",
        fontWeight: 800,
        letterSpacing: "-0.03em",
      },
      h3: {
        fontSize: "1.35rem",
        fontWeight: 700,
      },
      h4: {
        fontSize: "1.1rem",
        fontWeight: 700,
      },
      body1: {
        lineHeight: 1.75,
      },
      button: {
        fontWeight: 700,
        textTransform: "none",
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            background:
              mode === "light"
                ? "radial-gradient(circle at top left, rgba(99,102,241,0.16), transparent 30%), radial-gradient(circle at top right, rgba(6,182,212,0.12), transparent 24%), linear-gradient(180deg, #F8FBFF 0%, #EEF2FF 100%)"
                : "radial-gradient(circle at top left, rgba(99,102,241,0.22), transparent 32%), radial-gradient(circle at top right, rgba(6,182,212,0.15), transparent 26%), linear-gradient(180deg, #0B1120 0%, #111827 100%)",
            color: paletteByMode.text.primary,
          },
          "::selection": {
            backgroundColor: alpha("#6366F1", 0.28),
          },
          "::-webkit-scrollbar": {
            width: 10,
            height: 10,
          },
          "::-webkit-scrollbar-thumb": {
            backgroundColor: alpha("#6366F1", 0.45),
            borderRadius: 999,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            backdropFilter: "blur(18px)",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            border: `1px solid ${paletteByMode.divider}`,
            boxShadow:
              mode === "light"
                ? "0 24px 60px rgba(15, 23, 42, 0.08)"
                : "0 24px 60px rgba(2, 6, 23, 0.35)",
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 16,
            paddingInline: 18,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            fontWeight: 700,
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            background:
              mode === "light"
                ? "rgba(255,255,255,0.92)"
                : "rgba(11,17,32,0.94)",
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            background:
              mode === "light"
                ? "rgba(255,255,255,0.68)"
                : "rgba(11,17,32,0.55)",
            backdropFilter: "blur(18px)",
            borderBottom: `1px solid ${paletteByMode.divider}`,
            boxShadow: "none",
          },
        },
      },
    },
  });
};
