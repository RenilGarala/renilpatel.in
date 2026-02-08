"use client"
import { cn } from "@/lib/utils";
import * as motion from "motion/react-client";

export const SubHeading = ({
  children,
  className,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <motion.p
      initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className={cn(
        "text-secondary max-w-lg pt-4 text-sm md:text-base ml-4",
        className,
      )}
    >
      {children}
    </motion.p>
  );
};
