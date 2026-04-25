import Link from "next/link";

export { SiteHeader } from "@/components/site-header";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 bg-muted/30 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="text-sm font-semibold tracking-tight text-foreground">Tenthproject</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Where founders meet capital—roadshows, diligence, and AI workflow advisory. Based in Hong Kong.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Platform</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/projects" className="transition-colors hover:text-primary">
                Browse projects
              </Link>
            </li>
            <li>
              <Link href="/projects/new" className="transition-colors hover:text-primary">
                List a project
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="transition-colors hover:text-primary">
                Dashboard
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Programs</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/consulting" className="transition-colors hover:text-primary">
                AI & automation advisory
              </Link>
            </li>
            <li>
              <Link href="/events" className="transition-colors hover:text-primary">
                Webinars
              </Link>
            </li>
            <li>
              <Link href="/courses" className="transition-colors hover:text-primary">
                Courses
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/contact" className="transition-colors hover:text-primary">
                Get in touch
              </Link>
            </li>
            <li>
              <Link href="/investors" className="transition-colors hover:text-primary">
                Investor network
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl px-4 text-center text-xs text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} Tenthproject · Hong Kong · Shares Supabase with the DeskerHK app.
      </p>
    </footer>
  );
}
