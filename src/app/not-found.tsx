import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div id="main" className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-medium">404</h1>
      <p className="text-muted-foreground">We couldn&apos;t find what you were looking for.</p>
      <Link href="/">
        <Button>Go Home</Button>
      </Link>
    </div>
  );
}
