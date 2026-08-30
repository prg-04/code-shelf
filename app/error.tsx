"use client";

import { Button } from "@/components/ui/button";

const ErrorBoundary = ({ reset }: { error: Error; reset: () => void }) => (
  <main className="flex min-h-screen flex-1 flex-col items-center justify-center gap-4 bg-dark-100 px-5 text-center">
    <h1 className="text-3xl font-bold text-light-100">Something went wrong</h1>
    <p className="max-w-md text-light-100">
      The page failed to load. Please try again.
    </p>
    <Button onClick={reset}>Try again</Button>
  </main>
);

export default ErrorBoundary;
