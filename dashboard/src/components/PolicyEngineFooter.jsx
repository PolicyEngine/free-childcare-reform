const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// PolicyEngine site footer, rendered by the dashboard itself. Multizone
// rewrites proxy this app under policyengine.org/uk/free-childcare-reform
// but do not inject the parent site shell, so the footer links mirror the
// policyengine.org site footer.
const FOOTER_LINKS = [
  { label: "About us", href: "https://policyengine.org/uk/team" },
  { label: "Donate", href: "https://policyengine.org/uk/donate" },
  { label: "Developer tools", href: "https://policyengine.org/uk/dev-tools" },
  { label: "Privacy policy", href: "https://policyengine.org/uk/privacy" },
  {
    label: "Terms and conditions",
    href: "https://policyengine.org/uk/terms",
  },
];

export default function PolicyEngineFooter() {
  return (
    <footer
      className="relative z-[1] w-full"
      style={{
        background:
          "linear-gradient(to right, var(--pe-color-primary-800, #234E52), var(--pe-color-primary-600, #2C7A7B))",
      }}
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-6 py-8 md:px-8">
        <a
          href="https://policyengine.org/uk"
          aria-label="PolicyEngine UK home"
          className="w-fit"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE_PATH}/assets/logos/policyengine-white.svg`}
            alt="PolicyEngine"
            className="h-6 w-auto"
          />
        </a>
        <nav
          aria-label="PolicyEngine site footer"
          className="flex flex-wrap gap-x-6 gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14px] font-medium text-white no-underline transition-opacity hover:opacity-80"
            >
              {link.label}
            </a>
          ))}
        </nav>
        {/* The Nuffield Foundation's shorter acknowledgement, word for word (Guide
            for grant-holders, July 2025, section 3.4). */}
        <p className="m-0 max-w-3xl text-[13px] text-white">
          This project has been funded by the Nuffield Foundation, but the views expressed are those of
          the authors and not necessarily the Foundation. Visit{" "}
          <a href="https://www.nuffieldfoundation.org/" className="text-white underline">
            nuffieldfoundation.org
          </a>
        </p>
        <p className="m-0 text-[13px] text-white opacity-70">
          &copy; {new Date().getFullYear()} PolicyEngine
        </p>
      </div>
    </footer>
  );
}
