"use client";

import { ContainerTextFlip } from "@/components/ui/container-text-flip";

export const TextFlip = () =>  {
  return (
    <ContainerTextFlip
    className="my-auto ml-4 sm:ml-3"
      words={["Software Engineer", "Full-Stack Engineer", "Frontend Engineer", "Gen AI Developer",]}
    />
  );
}
