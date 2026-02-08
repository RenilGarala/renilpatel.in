import Image from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";
import { SectionHeading } from "./section-heading";

type Testimonial = {
  quote: string;
  name: string;
  avatar: string;
};

export const Testimonials = () => {
  const data: Testimonial[] = [
    {
      quote:
        "Checked your github and live version out! It was amazing, loved the aesthetic of it and how clean it was ! Love this!",
      name: "Sonali Srivastava",
      avatar: "/images/avatar_1.webp",
    },
    {
      quote:
        "Congrats Renil! 🎉, Thanks For Helping Developers Community ",
      name: "Sujal Patel",
      avatar: "/images/avatar_1.webp",
    },
    {
      quote:
        "Renil, This is a great initiative and I wish you the best for all your upcoming opportunities. Well done and keep shining.",
      name: "Meghna Garala",
      avatar: "/images/avatar_1.webp",
    },
    {
      quote:
        "Keep up the great work on the authentication flow and the problem section your dedication to enhancing skills through regular practice is commendable! ",
      name: "Kashif Mehmood",
      avatar: "/images/avatar_1.webp",
    },
    {
      quote:
        "Excellent work Renil keep working",
      name: "Keyur Garala | CEO",
      avatar: "/images/avatar_1.webp",
    }
  ];

  return (
    <div className="py-5 p-4 -mb-10 shadow-[0px_1px_6px_0px_var(--color-neutral-100)_inset,0px_-1px_4px_0px_var(--color-neutral-100)_inset] dark:shadow-[0px_1px_6px_0px_var(--color-neutral-950)_inset,0px_-1px_4px_0px_var(--color-neutral-950)_inset]">
      <SectionHeading delay={0.8}>
       Peaople love my work
      </SectionHeading>
      <div className="flex [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <Marquee speed={50} pauseOnHover>
          <div className="flex gap-10 py-4 pr-10">
            {data.map((testimonial, idx) => (
              <TestimonialCard key={`testimonial-${idx}`} {...testimonial} />
            ))}
          </div>
        </Marquee>
      </div>
    </div>
  );
};

const TestimonialCard = ({ quote, name, avatar }: Testimonial) => {
  return (
    <div className="shadow-custom dark:shadow-custom-dark flex h-40 w-full max-w-65 flex-col justify-between rounded-xl p-4 hover:shadow-md transition-all duration-300">
      <p className="text-sm text-neutral-700 dark:text-neutral-300">{quote}</p>
      <div className="flex items-center gap-4">
        <Image
          src={avatar}
          alt={name}
          width={40}
          height={40}
          className="size-4 rounded-full"
        />
        <p className="text-sm text-neutral-500 dark:text-neutral-500">{name}</p>
      </div>
    </div>
  );
};
