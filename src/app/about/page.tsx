import { Container } from "@/components/container";
import { Heading } from "@/components/Heading";
import { SectionHeading } from "@/components/section-heading";
import { SubHeading } from "@/components/SubHeading";
import { TextFlip } from "@/components/TextFlip";
import { Timeline } from "@/components/Timeline";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-start justify-start bg-neutral-100 dark:bg-neutral-950">
      <Container className="min-h-screen bg-white pb-10 dark:bg-neutral-900">
        <div className="border-neutral-200 border-b w-full pb-4 pt-20 dark:border-neutral-800">
          <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0">
            <Heading>About Me</Heading>
            <TextFlip />
          </div>
          <SubHeading>
            I&apos;m a passionate software engineer dedicated to crafting
            elegant solutions for complex problems. With expertise in full-stack
            development, I enjoy building user-centric applications that make a
            difference.
          </SubHeading>
        </div>
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800  shadow-[0px_1px_6px_0px_var(--color-neutral-100)_inset,0px_-1px_4px_0px_var(--color-neutral-100)_inset] dark:shadow-[0px_1px_6px_0px_var(--color-neutral-950)_inset,0px_-1px_4px_0px_var(--color-neutral-950)_inset]">
          <SectionHeading delay={0.4}>
            Here&apos;s a timeline of my life achievements
          </SectionHeading>

          <Timeline />
        </div>
      </Container>
    </div>
  );
}
