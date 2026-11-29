"use client";

import { Inter_Tight } from "next/font/google";

import { AlertCircleIcon } from "@/components/ui/icon";

import "./globals.css";

const inter = Inter_Tight({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-inter-tight",
});

export default function GlobalError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html className={`${inter.className} ${inter.variable}`} lang="en">
      <body className="font-sans antialiased">
        <div className="flex min-h-screen flex-col items-center justify-center px-5 py-10 text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-[#fff1e8] p-5">
              <AlertCircleIcon className="h-12 w-12 text-foreground" />
            </div>
          </div>
          <h1 className="mb-2 text-2xl lg:text-3xl">Something went wrong</h1>
          <p className="mb-8 max-w-md text-muted-foreground">
            An unexpected error occurred. Please try again.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex h-12 items-center justify-center rounded-full border border-primary-hover bg-linear-to-b from-primary from-65% to-[#ffae78] px-6 text-base font-medium text-white shadow-lg ring-1 ring-white/25 ring-inset hover:shadow-xl"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
