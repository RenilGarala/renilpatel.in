import { Container } from "@/components/container";
import { Heading } from "@/components/Heading";
import { LandingBlogs } from "@/components/landing-blogs";
import { Projects } from "@/components/projects";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SubHeading } from "@/components/SubHeading";
import { Testimonials } from "@/components/testimonials";
import { TextFlip } from "@/components/TextFlip";
import { projects } from "@/constants/project";


export default function Home() {

  return (
    <div className="flex min-h-screen w-full flex-col items-start justify-start bg-neutral-100 md:flex-row dark:bg-neutral-950">
       <SmoothScroll />
      <Container className="relative min-h-screen bg-white pb-10 dark:bg-neutral-900">
        <div className="pb-4 pt-20">
          <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0">
            <Heading>Renil Garala</Heading>
            <TextFlip />
          </div>
          <SubHeading className="">
            They call me Bugsy. Not because I write bugs... but because I live
            with them. I&apos;m a software engineer with a soft spot for pixels.
          </SubHeading>
        </div>
        <Projects projects={projects.slice(0, 3)} />
        <LandingBlogs />
        <Testimonials />
      </Container>
    </div>
  );
}
