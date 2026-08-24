/* eslint-disable max-lines */
import type { PaletteColorOptions } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    brand?: PaletteColor;
  }

  interface PaletteOptions {
    brand?: PaletteColorOptions;
  }
}

declare module "@mui/material/styles" {
  interface Palette {
    customColor?: PaletteColor;
  }
  interface PalettePrimary {
    [key: string]: string;
    main: string;
  }
  interface PaletteColor {
    [key: string]: string;
    main: string;
  }
  interface PaletteOptions {
    customColor?: PaletteColorOptions;
  }
  interface Theme {
    spacer?: Record<SpacerKeys, string>;
    weights?: Record<FontWeightsKeys, FontWeights>;
  }
  type SpacerKeys =
    | "xxxxx-large"
    | "xxxx-large"
    | "xxx-large"
    | "xx-large"
    | "x-large"
    | "large"
    | "medium"
    | "small";
  type FontWeights = 500 | 400 | 300;
  type FontWeightsKeys = "Medium" | "Regular" | "Small";
  interface ThemeOptions {
    spacer?: Record<SpacerKeys, string>;
    weights?: Record<FontWeightsKeys, FontWeights>;
  }
}

export const Theme = createTheme({
  spacing: (v: number) => 4 * v,
  spacer: {
    "xxxxx-large": "3.8rem",
    "xxxx-large": "3rem",
    "xxx-large": "2.5rem",
    "xx-large": "2rem",
    "x-large": "1.5rem",
    large: "1.25rem",
    medium: "1rem",
    small: "0.875rem",
  },
  weights: {
    Medium: 500,
    Regular: 400,
    Small: 300,
  },
  typography: {
    fontFamily: "'Open Sans Variable', sans-serif",
  },
  components: {
    MuiButtonBase: {
      defaultProps: {
        style: {
          borderRadius: "8px",
          fontWeight: 700,
          textTransform: "capitalize",
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            backgroundColor: "#F4F6F8",
            "& fieldset": { borderColor: "#DFE3E8" },

            "&:hover fieldset": {
              borderColor: "#DFE3E8",
            },

            "&.Mui-focused fieldset": {
              borderColor: "#465A72",
            },

            "& .MuiInputBase-input": {
              color: "#465A72",
            },

            "& .MuiInputBase-inputMultiline": {
              color: "#465A72",
            },
          },

          "& .MuiInputLabel-root": {
            color: "#818181ff",
            fontSize: 14,
            fontWeight: 500,
            transition: "all 200ms ease",
          },

          // 👇 color rojo cuando está enfocado
          "& .MuiInputLabel-root.Mui-focused": {
            color: "#465A72",
          },
        },
      },
    },

    MuiTypography: {
      styleOverrides: {
        h1: { fontSize: "64px", lineHeight: 1.25, fontWeight: 800 },
        h2: { fontSize: "48px", lineHeight: 1.33, fontWeight: 800 },
        h3: { fontSize: "35px", lineHeight: 1.5, fontWeight: 800 },
        h4: { fontSize: "24px", lineHeight: 1.5, fontWeight: 700 },
        h5: { fontSize: "19px", lineHeight: 1.47, fontWeight: 700 },
        h6: { fontSize: "18px", lineHeight: 1.56, fontWeight: 600 },
        subtitle1: {
          fontSize: "17px",
          fontWeight: 600,
        },
        subtitle2: {
          fontSize: "14px",
          fontWeight: 600,
        },
        body1: {
          fontSize: "15px",
          fontWeight: 400,
        },
        body2: {
          fontSize: "13px",
          fontWeight: 500,
        },
        caption: {
          fontSize: "12px",
          fontWeight: 400,
        },
        overline: {
          fontSize: "12px",
          fontWeight: 700,
        },
        button: {
          fontSize: "15px",
          fontWeight: 500,
        },
      },
    },
  },

  palette: {
    brand: {
      light: "rgba(255, 255, 255, 0.80)",
      main: "#a1a4a714",
    },

    primary: {
      "100": "#fff3ef",
      "200": "#F5C9B7",
      "300": "#F3BBA5",
      "400": "#EEA081",
      "500": "#EB936F",
      "600": "#E9855D",
      "700": "#E7774B",
      "800": "#E46A3A",
      "900": "#E25C28",
      main: "#F8D8CB",
    },
    success: {
      "100": "#E9FCD4",
      "200": "#C8FAD6",
      "300": "#5BE49B",
      "400": "#36C275",
      "500": "#00A76F",
      "600": "#008F5F",
      "700": "#007867",
      "800": "#005249",
      "900": "#003B37",
      main: "#00A76F",
    },

    secondary: {
      "100": "#637381",
      "200": "#556E8B",
      "300": "#4E647E",
      "400": "#465A72",
      "500": "#3E5065",
      "600": "#364659",
      "700": "#2F3C4C",
      "800": "#27323F",
      "900": "#1F2833",
      main: "#181a20",
    },

    info: {
      "100": "#D1ECF7",
      "200": "#A3D9EF",
      "300": "#75C7E7",
      "400": "#47B4DF",
      "500": "#1AA1D7",
      "600": "#0088BD",
      "700": "#006C9C",
      "800": "#005074",
      "900": "#00354C",
      main: "#006C9C",
    },

    warning: {
      "100": "#FFE2D8",
      "200": "#FFC0B0",
      "300": "#FF9D88",
      "400": "#FF7B60",
      "500": "#FF5630",
      "600": "#E64821",
      "700": "#BF3A19",
      "800": "#992D13",
      "900": "#731F0C",
      main: "#FF5630",
    },

    error: {
      "100": "#F8D4D2",
      "200": "#F1A9A5",
      "300": "#E97D77",
      "400": "#E2524A",
      "500": "#DA2620",
      "600": "#B71D18",
      "700": "#931814",
      "800": "#6F120F",
      "900": "#4B0C0A",
      main: "#B71D18",
    },
    customColor: {
      main: "#f7f7f7",
      light: "#f4f6f8",
      dark: "#e9ecee",
      contrastText: "#e4e4e4",
    },
    common: {
      white: "white",
      black: "black",
    },
    text: { disabled: "#919eab" },
    background: { paper: "#ffffff" },
  },

  breakpoints: {
    values: {
      xs: 0,
      sm: 750,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

export type CustomTheme = typeof Theme;
