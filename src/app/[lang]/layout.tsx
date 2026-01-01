import type { Metadata } from "next";
import { Zain } from "next/font/google";
import "@/app/globals.css";
import { LocaleParams } from "@/types/globals";
import GlobalProvider from "@/providers/GlobalProvider";
import NextTopLoader from "nextjs-toploader";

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

        <GlobalProvider direction={dir}>
          <NextTopLoader
            color="#ffcc00"
            initialPosition={0.08}
            crawlSpeed={200}
            height={3}
            crawl={true}
            showSpinner={true}
            easing="ease"
            speed={200}
            shadow="0 0 10px #ffcc00,0 0 5px #ffcc00"
            template='<div class="bar" role="bar"><div class="peg"></div></div> 
  <div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
            zIndex={1600}
            showAtBottom={false}
          />
          {children}
        </GlobalProvider>
      </body>
    </html>
  );
}
