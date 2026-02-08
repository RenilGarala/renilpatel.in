"use client";
import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { IconCircleCheckFilled } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

type Data = {
  title: string;
  content: {
    title: string;
    description: string | React.ReactNode;
  }[];
};

export const Timeline = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });

  const data: Data[] = [
    {
      title: "2025",
      content: [
        {
          title: "Started MCA",
          description:
            "Currently pursuing Master of Computer Applications (MCA) — 1st Semester.",
        },
      ],
    },
    {
      title: "2025",
      content: [
        {
          title: "Completed BCA",
          description:
            "Graduated with a Bachelor of Computer Applications (BCA) in 2025.",
        },
      ],
    },
    {
      title: "2024",
      content: [
        {
          title: "Completed Data Structures & Algorithms Course",
          description:
            "Built strong problem-solving skills and completed Data Structures & Algorithms (DSA) in 2024.",
        },
        
      ],
    },
    {
      title: "2022",
      content: [
        {
          title: "Completed 12th (Commerce)",
          description:
            "Successfully completed my 12th grade in Commerce in 2022.",
        },
      ],
    },
    {
      title: "2020",
      content: [
        {
          title: "Completed 10th",
          description:
            "Finished 10th standard in 2020, beginning my academic growth journey.",
        },
      ],
    },
  ];

  return (
    <div ref={ref} className="flex flex-col pt-4">
      {data.map((year, index) => (
        <div key={year.title + index} className="pb-4">
          <motion.h2
            animate={{
              filter: isInView ? "blur(0px)" : "blur(10px)",
              opacity: isInView ? 1 : 0,
            }}
            transition={{
              duration: 0.5,
              ease: "easeInOut",
              delay: 0.1 * index,
            }}
            className="shadow-custom dark:shadow-custom-dark my-2 w-fit rounded-lg px-3 py-0.5 text-lg font-bold text-black dark:text-white"
          >
            {year.title}
          </motion.h2>

          {year.content.map((item, idx) => (
            <div key={item.title + idx} className="flex flex-col pl-4">
              <Step isInView={isInView} idx={idx}>
                <motion.h3
                  initial={{
                    opacity: isInView ? 1 : 0,
                    y: isInView ? 0 : 10,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                    delay: 0.2 * idx,
                  }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  className="text-lg font-bold text-neutral-700 dark:text-neutral-400"
                >
                  {item.title}
                </motion.h3>
              </Step>

              {item.description && (
                <motion.p
                  animate={{
                    opacity: isInView ? 1 : 0,
                    y: isInView ? 0 : 10,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                    delay: 0.3 * idx,
                  }}
                  className="pl-6 text-sm text-neutral-500"
                >
                  {item.description}
                </motion.p>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

const Step = ({
  className,
  children,
  isInView,
  idx,
}: {
  className?: string;
  children: React.ReactNode;
  isInView: boolean;
  idx: number;
}) => {
  return (
    <motion.div
      animate={{
        opacity: isInView ? 1 : 0,
        y: isInView ? 0 : 10,
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
        delay: 0.2 * idx,
      }}
      className={cn("flex items-start gap-2", className)}
    >
      <IconCircleCheckFilled className="my-auto h-4 w-4 text-neutral-500" />
      {children}
    </motion.div>
  );
};
