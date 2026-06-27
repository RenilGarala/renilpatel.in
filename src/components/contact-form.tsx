"use client";


import { toast } from "sonner";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { formSchema } from "@/lib/schemas";
import { send } from "@/lib/email";

export default function ContactForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      send(values);
      toast.success("Message sent successfully");
      form.reset();
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    }
  }

  return (
    <div className="mx-auto max-w-lg py-10">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex flex-col sm:flex-row w-full gap-4">
            <FormField
              control={form.control}
              name="firstname"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel className="text-sm font-medium tracking-tight text-neutral-600 dark:text-neutral-400">
                    First name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Thomas"
                      className="shadow-custom dark:shadow-custom-dark rounded-md border border-neutral-300 px-2 py-2 text-sm placeholder:text-neutral-400 dark:border-none dark:placeholder:text-neutral-600"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-red-400" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastname"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel className="text-sm font-medium tracking-tight text-neutral-600 dark:text-neutral-400">
                    Last name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Shelby"
                      className="shadow-custom dark:shadow-custom-dark rounded-md border border-neutral-300 px-2 py-2 text-sm placeholder:text-neutral-400 dark:border-none dark:placeholder:text-neutral-600"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-red-400" />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium tracking-tight text-neutral-600 dark:text-neutral-400">
                  Email Address
                </FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="thomas@peakyblinders.com"
                    className="shadow-custom dark:shadow-custom-dark rounded-md border border-neutral-300 px-2 py-2 text-sm placeholder:text-neutral-400 dark:border-none dark:placeholder:text-neutral-600"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs text-red-400" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium tracking-tight text-neutral-600 dark:text-neutral-400">
                  Message
                </FormLabel>
                <FormControl>
                  <Textarea
                    
                    placeholder="You're crazy good. never change"
                    className="shadow-custom resize-none dark:shadow-custom-dark rounded-md border border-neutral-300 px-2 py-1 text-sm placeholder:text-neutral-400 dark:border-none dark:placeholder:text-neutral-600"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs text-red-400" />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="w-full cursor-pointer rounded-md bg-neutral-800 px-4 py-2 font-semibold text-white transition-all duration-100 ease-in hover:bg-neutral-900 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-300"
          >
            {form.formState.isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
