"use client";

import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";
import Link from "next/link";
import React from "react";
import { Container } from "@/components/container";

export default function Footer() {
  return (
    <Container className="flex justify-between border-t border-t-neutral-200 bg-white px-3 py-3 dark:border-t-neutral-800 dark:bg-neutral-900">
      <p className="text-sm text-neutral-500">Built with love by Renil Garala</p>
      <div className="flex items-center justify-center gap-4">
        <Link href={"https://x.com/renilgarala"} target="_blank">
          <IconBrandX className="size-4 text-neutral-500 hover:text-neutral-700" />
        </Link>
        <Link href={"https://www.linkedin.com/in/renilgarala/"} target="_blank">
          <IconBrandLinkedin className="size-4 text-neutral-500 hover:text-neutral-700" />
        </Link>
        <Link href={"https://github.com/RenilGarala"} target="_blank">
          <IconBrandGithub className="size-4 text-neutral-500 hover:text-neutral-700" />
        </Link>
      </div>
    </Container>
  );
}
