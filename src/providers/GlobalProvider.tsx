"use client";

import React, { useMemo, useState, createContext, useContext } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { GlobalStyles } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import { TenantProvider } from "@/context/TenantContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { SnackbarProvider } from "@/context/SnackbarContext";

const createRtlCache = () =>
  createCache({
    key: "mui-rtl",
    stylisPlugins: [prefixer, rtlPlugin],
  });

const createLtrCache = () =>
  createCache({
    key: "mui-ltr",
  });

function buildTheme(direction: "rtl" | "ltr", mode: "light" | "dark") {
  return createTheme({
    direction,
    palette: {
      mode: mode,
      primary: { main: mode === "dark" ? "#ffcc00" : "#000000" },
      secondary: { main: mode === "dark" ? "#27272a" : "#f1f1f1" },
      background: {
        default: mode === "dark" ? "#000000" : "#ffffff",
        paper: mode === "dark" ? "#0e0e0e" : "#ffffff",
      },

      text: {
        primary: "#666666",
        secondary: mode === "dark" ? "#ffffff" : "#000000",
      },
    },

    typography: {
      fontFamily: "zain, sans-serif",
    },

    components: {
      MuiAccordion: {
        styleOverrides: {
          root: {
            backgroundColor: "transparent",
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          size: "small",
        },
      },
      MuiInputBase: {
        defaultProps: {
          size: "small",
        },
      },
      MuiFormControl: {
        defaultProps: {
          margin: "dense",
          size: "small",
        },
      },
      MuiSelect: {
        defaultProps: {
          size: "small",
        },
      },
      MuiAutocomplete: {
        defaultProps: {
          size: "small",
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 1,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 50,
          },
        },
      },
    },
  });
}

const ThemeModeContext = createContext<{
  mode: "light" | "dark";
  toggleMode: () => void;
} | null>(null);

export const useThemeMode = () => {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) throw new Error("useThemeMode must be used inside GlobalProvider");
  return ctx;
};

export default function GlobalProvider({
  children,
  direction,
}: {
  children: React.ReactNode;
  direction: "ltr" | "rtl";
}) {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMode = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const theme = useMemo(() => buildTheme(direction, mode), [direction, mode]);

  const cache = useMemo(
    () => (direction === "rtl" ? createRtlCache() : createLtrCache()),
    [direction]
  );

  return (
    <AppRouterCacheProvider>
      <CacheProvider value={cache}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <LocaleProvider>
            <ThemeModeContext.Provider value={{ mode, toggleMode }}>
              <ThemeProvider theme={theme}>
                {mounted && (
                  <GlobalStyles
                    styles={{
                      body: {
                        margin: 0,
                        padding: 0,
                        backgroundColor: theme.palette.background.default,
                        color: theme.palette.text.primary,
                        transition:
                          "background-color 0.2s ease, color 0.2s ease",
                      },
                    }}
                  />
                )}
                <TenantProvider>
                  <SnackbarProvider>{children}</SnackbarProvider>
                </TenantProvider>
              </ThemeProvider>
            </ThemeModeContext.Provider>
          </LocaleProvider>
        </LocalizationProvider>
      </CacheProvider>
    </AppRouterCacheProvider>
  );
}
