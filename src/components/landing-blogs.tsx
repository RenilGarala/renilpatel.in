import { getBlogs } from "@/utils/mdx";
import { Link } from "next-view-transitions";
import React from "react";
import { SectionHeading } from "./section-heading";
import { MotionDiv } from "./motion-div";
export const LandingBlogs = async () => {
  const allBlogs = await getBlogs();

  return (
    <div className="border-b-neutral-200 border-b p-4  dark:border-b-neutral-800 ">
      <SectionHeading delay={0.4}> I love writing things down</SectionHeading>

      {allBlogs.slice(0, 3).map((blog, index) => (
        <MotionDiv
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          key={blog.slug}
        >
          <Link key={blog.slug} href={`/blog/${blog.slug}`}>
            <div className="group flex flex-col md:flex-row md:items-start justify-between rounded-xl p-5 gap-2 md:gap-0">
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-neutral-700 group-hover:underline dark:text-neutral-200">
                  {blog.title}
                </h2>
                <p className="mt-2 w-full md:w-[68%] text-sm text-neutral-500 md:text-base dark:text-neutral-400">
                  {blog.description}
                </p>
              </div>

              <div className="md:pl-4 text-sm whitespace-nowrap text-neutral-500 dark:text-neutral-400">
                {new Date(blog.date).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </div>
            </div>
          </Link>
        </MotionDiv>
      ))}
    </div>
  );
};
