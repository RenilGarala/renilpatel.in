import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { ViewTransitions } from "next-view-transitions";
import { Toaster } from "sonner";
import { MainLayout } from "@/components/MainLayout";


const inter = Inter({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Renil Garala | Portfolio",
  description: "Personal Portfolio of Renil Garala",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning className={inter.className}>
        <head>
          <link rel="icon" href="/icon.png" />
        </head>
        <body className="relative bg-neutral-100 antialiased dark:bg-neutral-950">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Toaster position="top-center" />
            <MainLayout>{children}</MainLayout>
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
