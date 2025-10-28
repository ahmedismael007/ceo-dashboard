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
    <div className="flex flex-col w-full max-w-full overflow-hidden">
      {/* Sidebar + Main Content */}
      <div className="flex flex-1 w-full max-w-full ">
        <Sidebar dict={dict} lang={lang} />

        <main className="flex-1 flex flex-col gap-5 relative w-full max-w-full overflow-x-auto px-5">
          {/* Navbar*/}
          <Navbar dict={dict} />

          {children}
        </main>
      </div>
    </div>
  );
};

export default Dashboardlayout;
