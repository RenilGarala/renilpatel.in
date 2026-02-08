"use client"
import { cn } from "@/lib/utils";
import * as motion from "motion/react-client";

export const Heading = ({
  children,
  className
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <motion.h1
      initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className={cn(
        "text-2xl font-bold tracking-tighter ml-4 text-neutral-800 drop-shadow-lg md:text-4xl dark:text-neutral-100",
        className,
      )}
    >
      {children}
    </motion.h1>
  );
};
