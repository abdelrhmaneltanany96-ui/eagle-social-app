import { heroui } from "@heroui/react";

export default heroui({
  defaultTheme: "light",

  themes: {
    light: {
      colors: {
        background: "#F8F8FC",
        foreground: "#09090B",

        primary: {
          DEFAULT: "#09090B",
          foreground: "#FFFFFF",
        },

        secondary: {
          DEFAULT: "#7C3AED",
          foreground: "#FFFFFF",
        },

        content1: "#FFFFFF",
        content2: "#F4F4F5",
        content3: "#E4E4E7",

        divider: "#E4E4E7",
        focus: "#7C3AED",
      },
    },

    dark: {
      colors: {
        background: "#09070F",
        foreground: "#FAFAFA",

        primary: {
          DEFAULT: "#FFFFFF",
          foreground: "#09090B",
        },

        secondary: {
          DEFAULT: "#7C3AED",
          foreground: "#FFFFFF",
        },

        content1: "#110E1B",
        content2: "#1C182B",
        content3: "#292438",

        divider: "#292438",
        focus: "#7C3AED",
      },
    },
  },

  layout: {
    radius: {
      small: "8px",
      medium: "12px",
      large: "24px",
    },
  },
});