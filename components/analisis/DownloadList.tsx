import { Download, FileText } from "lucide-react";
import { Reveal } from "@/components/SmoothScroll";
import type { Boletin } from "@/lib/analisis";

const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

function parseTitle(name: string): { title: string; note?: string } {
  const match = name.match(/(\d{2})(\d{2})(\d{4})/);
  if (!match) return { title: name.replace(/\.pdf$/i, "") };
  const [, dd, mm, yyyy] = match;
  const monthIndex = parseInt(mm, 10) - 1;
  const mes = MESES[monthIndex] ?? mm;
  const title = `${parseInt(dd, 10)} de ${mes} de ${yyyy}`;
  const isEleccion = /elecciones/i.test(name);
  return { title, note: isEleccion ? "Boletín Elecciones" : undefined };
}

export default function DownloadList({
  items,
  prefix = "Boletín",
}: {
  items: Boletin[];
  prefix?: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((item, i) => {
        const parsed = parseTitle(item.name);
        const heading = item.title ?? `${prefix} · ${parsed.title}`;
        const note = item.title ? undefined : parsed.note;
        return (
          <Reveal key={item.href} delay={(i % 2) * 0.05}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-base p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo/30 hover:shadow-card"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lav transition-colors duration-300 group-hover:bg-indigo">
                <FileText
                  className="h-5 w-5 text-indigo transition-colors duration-300 group-hover:text-white"
                  strokeWidth={1.6}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-[15px] font-medium leading-snug text-ink">
                  {heading}
                  {note && (
                    <span className="rounded-full bg-indigo/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo">
                      {note}
                    </span>
                  )}
                </p>
                {item.desc && (
                  <p className="mt-1.5 line-clamp-3 text-[12px] font-light leading-relaxed text-muted">
                    {item.desc}
                  </p>
                )}
                <p className="mt-1 text-[12px] text-muted">PDF · {item.size}</p>
              </div>
              <Download
                className="mt-0.5 h-5 w-5 shrink-0 text-muted transition-colors duration-300 group-hover:text-indigo"
                strokeWidth={1.6}
              />
            </a>
          </Reveal>
        );
      })}
    </div>
  );
}
