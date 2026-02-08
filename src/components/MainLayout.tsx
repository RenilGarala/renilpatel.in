"use client";
import React from "react";
import { NavbarComp } from "@/components/navbar";
import Footer from "@/components/navbar/footer";
import { Scale } from "@/components/scale";

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative isolate mx-auto flex w-[20rem] md:w-[56rem] justify-center gap-0 bg-white dark:bg-neutral-900">
      <Scale className="right-0" />
      <div>
        <div>
        <NavbarComp />
          {children}
          <Footer />
        </div>
      </div>
      <Scale className="left-0" />
    </div>
  );
};
