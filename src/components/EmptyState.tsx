import Image from "next/image";
import React from "react";

const EmptyState = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col gap-4 justify-center items-center text-center">
      <Image
        src={"/images/empty.svg"}
        alt="Empty"
        width={200}
        height={300}
        className="w-[350px] h-[350px]"
      />
      {children}
    </div>
  );
};

export default EmptyState;
