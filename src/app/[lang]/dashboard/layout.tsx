import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";

const Dashboardlayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LocaleParams;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <div className="flex flex-col ">
      {/* Navbar*/}
      <Navbar dict={dict} />

      {/* Sidebar + Main Content */}
      <div className="flex flex-1 ">
        <Sidebar dict={dict} lang={lang} />

        <main className="flex-1 flex flex-col gap-5 p-5 m-5 relative">
          <div className="absolute -z-50 top-0 left-0 w-full h-full rounded-3xl"></div>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Dashboardlayout;
