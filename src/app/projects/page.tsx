import { Container } from "@/components/container";
import { Heading } from "@/components/Heading";
import { Projects } from "@/components/projects";
import { SubHeading } from "@/components/SubHeading";
import { projects } from "@/constants/project";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-start justify-start gap-4 bg-neutral-100 dark:bg-neutral-950">
      <Container className="min-h-screen bg-white pt-20 pb-10 dark:bg-neutral-900">
       <div className="pb-4 shadow-sm" >
         <Heading>Projects</Heading>
        <SubHeading
        >
          I&apos;m a passionate software engineer dedicated to crafting elegant
          solutions for complex problems. With expertise in full-stack
          development, I enjoy building user-centric applications that make a
          difference.
        </SubHeading>
       </div>
        <Projects projects={projects} className="shadow-none" />
      </Container>
    </div>
  );
}
