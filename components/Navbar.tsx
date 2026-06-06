"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, X } from "lucide-react";
import Logo from "./Logo";

const NAV_LINKS = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Servicios", href: "/servicios" },
  { label: "Análisis", href: "/analisis" },
  { label: "Normatividad", href: "/normatividad" },
  { label: "Consultas y Aclaraciones", href: "/contacto" },
  { label: "Centro Evaluador", href: "/centro-evaluador" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    const base = href.split("#")[0] || "/";
    if (base === "/") return pathname === "/";
    return pathname === base || pathname.startsWith(`${base}/`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-line bg-base/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[108px] max-w-editorial items-center justify-between gap-6 px-6 lg:px-8">
          <Logo height={76} />

          <ul className="hidden items-center gap-6 xl:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative whitespace-nowrap text-[15px] font-medium transition-colors duration-300 ${
                      active ? "text-indigo" : "text-ink/70 hover:text-indigo"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-indigo" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden shrink-0 items-center xl:flex">
            <a
              href="/acceso"
              className="whitespace-nowrap rounded-full bg-ink px-6 py-2.5 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-indigo"
            >
              Acceso a su Cuenta
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full transition-colors hover:bg-surface xl:hidden"
            aria-label="Abrir menú"
          >
            <span className="block h-[2px] w-6 rounded-full bg-ink transition-transform duration-300 group-hover:translate-y-[1px]" />
            <span className="block h-[2px] w-6 rounded-full bg-ink transition-transform duration-300 group-hover:-translate-y-[1px]" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-ink/20 backdrop-blur-sm xl:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[70] flex h-full w-full flex-col overflow-y-auto bg-base xl:hidden"
            >
              <div className="flex items-center justify-between px-6 py-5 sm:px-8">
                <Logo height={46} />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-surface"
                  aria-label="Cerrar menú"
                >
                  <X className="h-5 w-5" strokeWidth={1.6} />
                </button>
              </div>

              <nav className="mt-4 flex flex-col px-6 sm:px-8">
                {NAV_LINKS.map((link, i) => {
                  const active = isActive(link.href);
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.06, duration: 0.45 }}
                      className={`group flex items-center justify-between border-b border-line py-5 transition-colors ${
                        active ? "text-indigo" : "text-ink hover:text-indigo"
                      }`}
                    >
                      <span className="flex items-center gap-3 text-[20px] font-medium tracking-tight">
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo" />
                        )}
                        {link.label}
                      </span>
                      <ArrowUpRight
                        className={`h-5 w-5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo ${
                          active ? "text-indigo" : "text-muted"
                        }`}
                        strokeWidth={1.6}
                      />
                    </motion.a>
                  );
                })}
              </nav>

              <div className="px-6 pt-8 sm:px-8">
                <a
                  href="/acceso"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-[15px] font-medium text-white transition-colors hover:bg-indigo"
                >
                  Acceso a su Cuenta
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </a>
              </div>

              <div className="mt-auto bg-surface px-6 py-8 sm:px-8">
                <p className="label text-muted">Contacto</p>
                <a
                  href="tel:8003751921"
                  className="mt-4 flex items-center gap-3 text-ink transition-colors hover:text-indigo"
                >
                  <Phone className="h-4 w-4 text-indigo" strokeWidth={1.6} />
                  <span className="text-[16px] font-medium">800 375 1921</span>
                </a>
                <a
                  href="mailto:contacto@fimse.com"
                  className="mt-3 flex items-center gap-3 text-ink transition-colors hover:text-indigo"
                >
                  <Mail className="h-4 w-4 text-indigo" strokeWidth={1.6} />
                  <span className="text-[16px] font-medium">
                    contacto@fimse.com
                  </span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
