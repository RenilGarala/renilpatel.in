"use client";

import { cn } from "@/lib/utils";
import React from "react";

export const Scale = ({className}: {className?: string}) => {
  return (
    <div className={cn("absolute top-0 h-full w-8 border-x border-x-(--pattern-fg) bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed", className)} />
  );
};
