"use client";

import * as motion from "motion/react-client";
import { cn } from "@/lib/utils";

export const SectionHeading = ({
  children,
  delay = 0,
  className,
}: {
  children: string;
  delay?: number;
  className?: string;
}) => {
  return (
    <div>
      <h2
        className={cn(
          "relative inline-block max-w-lg rounded-sm p-1 text-sm font-semibold text-neutral-900 md:text-sm dark:text-neutral-300",
          className,
        )}
      >
        <Background />
        {children.split(" ").map((word, index) => (
          <motion.span
            initial={{ opacity: 0, filter: "blur(10px)", y: 5 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{
              duration: 0.5,
              ease: "easeInOut",
              delay: delay + index * 0.05,
            }}
            viewport={{ once: true }}
            key={word + index}
          >
            {word}&nbsp;
          </motion.span>
        ))}
      </h2>
    </div>
  );
};

const Background = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeInOut", delay: 1 }}
      className="absolute inset-0 h-full w-full scale-[1.04] bg-neutral-100 dark:bg-neutral-800"
    >
      <div className="absolute -top-px -left-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700"></div>
      <div className="absolute -top-px -right-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700"></div>
      <div className="absolute -bottom-px -left-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700"></div>
      <div className="absolute -right-px -bottom-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700"></div>
    </motion.div>
  );
};
