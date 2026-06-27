"use client";
import React from "react";
import { NavbarComp } from "@/components/navbar";
import Footer from "@/components/navbar/footer";
import { Scale } from "@/components/scale";

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative isolate mx-auto flex w-full max-w-[56rem] px-8 lg:px-0 justify-center gap-0 bg-white dark:bg-neutral-900">
      <Scale className="right-0" />
      <div className="w-full flex justify-center">
        <div className="w-full max-w-[52rem]">
        <NavbarComp />
          {children}
          <Footer />
        </div>
      </div>
      <Scale className="left-0" />
    </div>
  );
};
