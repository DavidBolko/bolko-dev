import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

import { useLanguage } from "../languageContext";
import { translations } from "../translations";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  const links = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-2xl">
      <nav className="px-4">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#home"
            className="text-2xl font-semibold tracking-tight transition-colors hover:text-primary"
          >
            bolko<span className="text-primary">.dev</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}

            <div className="flex items-center rounded-md border border-border p-1 text-xs">
              <button
                onClick={() => setLanguage("sk")}
                className={`rounded px-2 py-1 transition ${
                  language === "sk"
                    ? "bg-primary text-white"
                    : "text-muted hover:text-foreground"
                }`}
              >
                SK
              </button>

              <button
                onClick={() => setLanguage("en")}
                className={`rounded px-2 py-1 transition ${
                  language === "en"
                    ? "bg-primary text-white"
                    : "text-muted hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex size-9 items-center justify-center rounded-md text-muted transition hover:bg-surface-hover hover:text-foreground md:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>

        {open && (
          <div className="border-t border-border py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-sm text-muted transition hover:bg-surface hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-2 flex gap-2 border-t border-border px-3 pt-3">
                <button
                  onClick={() => {
                    setLanguage("sk");
                    setOpen(false);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs ${
                    language === "sk"
                      ? "bg-primary text-white"
                      : "border border-border text-muted"
                  }`}
                >
                  SK
                </button>

                <button
                  onClick={() => {
                    setLanguage("en");
                    setOpen(false);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs ${
                    language === "en"
                      ? "bg-primary text-white"
                      : "border border-border text-muted"
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
