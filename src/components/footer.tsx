import Link from "next/link";
import { Logo } from "@/components/logo";
import { LogoutButton } from "@/components/logout-button";
import { getCurrentUser } from "@/lib/session";

const linkClass =
  "inline-block py-1 text-foreground/80 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";
const headingClass = "mb-3 text-xs font-medium text-muted-foreground";

export async function Footer() {
  const user = await getCurrentUser();
  return (
    <footer className="mt-12 rounded-t-xl border-t border-border bg-card">
      <div className="container-app py-10 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="max-w-xs space-y-3">
            <Logo />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Create FIFA-style group stages, run knockout brackets, and crown a champion — no
              spreadsheets needed.
            </p>
          </div>
          <div className="flex gap-12 sm:gap-16">
            <div>
              <p className={headingClass}>Tournaments</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/tournaments" className={linkClass}>
                    Find a Tournament
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className={linkClass}>
                    Create a Tournament
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className={linkClass}>
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className={headingClass}>About</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className={linkClass}>
                    About Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className={headingClass}>Account</p>
              <ul className="space-y-2 text-sm">
                {user ? (
                  <>
                    <li>
                      <Link href="/dashboard/settings" className={linkClass}>
                        Settings
                      </Link>
                    </li>
                    <li>
                      <LogoutButton
                        className="h-auto justify-start gap-1.5 p-0 text-sm font-normal text-foreground/80 hover:bg-transparent hover:text-primary"
                        labelClassName=""
                      />
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link href="/login" className={linkClass}>
                        Log In
                      </Link>
                    </li>
                    <li>
                      <Link href="/signup" className={linkClass}>
                        Sign Up
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} eFootball Hub. All rights reserved.</p>
          <p>Group stages, fixtures and brackets for eFootball tournaments</p>
        </div>
      </div>
    </footer>
  );
}
