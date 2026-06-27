import Image from "next/image";
import React from "react";
import * as motion from "motion/react-client";
import Link from "next/link";
import { Project, projects as defaultProjects } from "@/constants/project";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

export const Projects = ({
  projects = defaultProjects,
  className,
}: {
  projects: Project[];
  className?: string;
}) => {
  return (
    <div className={cn("py-10 border-y shadow-[0px_1px_6px_0px_var(--color-neutral-100)_inset,0px_-1px_4px_0px_var(--color-neutral-100)_inset] dark:shadow-[0px_1px_6px_0px_var(--color-neutral-950)_inset,0px_-1px_4px_0px_var(--color-neutral-950)_inset] border-neutral-200 dark:border-neutral-800 p-4", className)}>
      <SectionHeading delay={0.2} >I love building things</SectionHeading>
      <div className="grid grid-cols-1 gap-10 py-4 md:grid-cols-3">
        {projects.map((project: Project, idx: number) => (
          <Link
            key={idx}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <motion.div
              initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.1,
                ease: "easeInOut",
              }}
              className="h-auto md:h-72 w-full overflow-hidden rounded-xl transition-shadow"
            >
              <Image
                src={project.src}
                alt={project.title}
                height={300}
                width={300}
                priority
                className="h-40 md:h-44 w-full rounded-xl object-cover transition duration-200 group-hover:scale-[1.05]"
              />
              <div className="mt-4 md:mt-6 transition-all duration-300 ease-in group-hover:ml-3">
                <h2 className="font-bold tracking-tight text-neutral-600 dark:text-neutral-200">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                  {project.description}
                </p>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
};
