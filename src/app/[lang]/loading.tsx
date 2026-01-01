"use client";
import React from "react";
import { Hourglass } from "react-loader-spinner";

export default function page() {
  return (
    <div
      className="bg-black w-full h-screen text-white flex flex-col justify-center items-center gap-5"
      dir="ltr"
    >
      <Hourglass
        visible={true}
        height="80"
        width="80"
        ariaLabel="hourglass-loading"
        wrapperStyle={{}}
        wrapperClass=""
        colors={["#ffcc00", "#ffdd00"]}
      />
    </div>
  );
}
