import ContactForm from "@/components/contact-form";
import { Container } from "@/components/container";
import { Heading } from "@/components/Heading";
import { Meeting } from "@/components/meeting";
import { SubHeading } from "@/components/SubHeading";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col w-[52rem] items-start justify-start gap-4 bg-neutral-100 dark:bg-neutral-950 -mb-10">
      <Container className="min-h-screen bg-white md:pt-20 md:pb-10 dark:bg-neutral-900">
        <div className="border-neutral-200 border-b pb-4 shadow-sm dark:border-neutral-800">
          <div className="mt-3 flex items-center">
          <Heading>Contact Me</Heading>
        </div>
        <SubHeading>
          I&apos;m open to freelancing and jobs offers. Reach out to me to
          inquire more about my work.
        </SubHeading>
        </div>
        <div className="border-neutral-200 border-b pb-4  shadow-[0px_1px_6px_0px_var(--color-neutral-100)_inset,0px_-1px_4px_0px_var(--color-neutral-100)_inset] dark:shadow-[0px_1px_6px_0px_var(--color-neutral-950)_inset,0px_-1px_4px_0px_var(--color-neutral-950)_inset] dark:border-neutral-800">
          <ContactForm />
        </div>
        <div className="dark:bg-[#0f0f0f] bg-[#eeeff2]">
          <Meeting />
        </div>
      </Container>
    </div>
  );
}
