import { defaultDarkTheme } from "react-admin";
import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface StatusColorEntry {
    main: string;
    light: string;
    dark: string;
    contrastText: string;
  }
  interface StatusPalette {
    pending: StatusColorEntry;
    sent: StatusColorEntry;
    readyToUpload: StatusColorEntry;
    inProgress: StatusColorEntry;
    internalReview: StatusColorEntry;
    internalRejected: StatusColorEntry;
    completed: StatusColorEntry;
    inClientReview: StatusColorEntry;
    clientRejected: StatusColorEntry;
    approved: StatusColorEntry;
  }
  interface Palette {
    status: StatusPalette;
  }
  interface PaletteOptions {
    status?: Partial<{
      [K in keyof StatusPalette]?: Partial<StatusColorEntry>;
    }>;
  }
}

export const adminTheme = createTheme({
  ...defaultDarkTheme,
  palette: {
    ...defaultDarkTheme.palette,
    status: {
      pending: {
        main: "#78849E",
        light: "#9BA4B5",
        dark: "#5A6478",
        contrastText: "#FFFFFF",
      },
      sent: {
        main: "#42A5F5",
        light: "#64B5F6",
        dark: "#1E88E5",
        contrastText: "#FFFFFF",
      },
      readyToUpload: {
        main: "#26C6DA",
        light: "#4DD0E1",
        dark: "#00ACC1",
        contrastText: "rgba(0,0,0,0.87)",
      },
      inProgress: {
        main: "#FFA726",
        light: "#FFB74D",
        dark: "#FB8C00",
        contrastText: "rgba(0,0,0,0.87)",
      },
      internalReview: {
        main: "#AB47BC",
        light: "#BA68C8",
        dark: "#8E24AA",
        contrastText: "#FFFFFF",
      },
      internalRejected: {
        main: "#FF7043",
        light: "#FF8A65",
        dark: "#E64A19",
        contrastText: "rgba(0,0,0,0.87)",
      },
      completed: {
        main: "#26A69A",
        light: "#4DB6AC",
        dark: "#00897B",
        contrastText: "#FFFFFF",
      },
      inClientReview: {
        main: "#7E57C2",
        light: "#9575CD",
        dark: "#5E35B1",
        contrastText: "#FFFFFF",
      },
      clientRejected: {
        main: "#EF5350",
        light: "#E57373",
        dark: "#C62828",
        contrastText: "#FFFFFF",
      },
      approved: {
        main: "#66BB6A",
        light: "#81C784",
        dark: "#43A047",
        contrastText: "rgba(0,0,0,0.87)",
      },
    },
  },
});
