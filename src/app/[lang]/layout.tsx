import type { Metadata } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import { Cairo } from "next/font/google";
import { Zain } from "next/font/google";
import "@/app/globals.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { LocaleParams } from "@/types/globals";
import GlobalProvider from "@/providers/GlobalProvider";
import { CssBaseline } from "@mui/material";

const zain = Zain({
  weight: ["400", "700"],
  variable: "--font-zain",
});

export const metadata: Metadata = {
  title: "CEO",
  description: "Everything you need to manage your business.",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: LocaleParams;
}>) {
  const { lang } = await params;

  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={lang}
      dir={dir}
      className={`${zain.variable} antialiased`}
      suppressHydrationWarning={true}
    >
      <body suppressHydrationWarning={true}>
        {/* <div className="dashboard-bg -z-10 h-screen w-screen fixed top-0 left-0"></div> */}

        <GlobalProvider direction={dir}> {children}</GlobalProvider>
      </body>
    </html>
  );
}
