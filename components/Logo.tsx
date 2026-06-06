import Image from "next/image";

type LogoProps = {
  className?: string;
  height?: number;
  variant?: "dark" | "light";
};

export default function Logo({
  className = "",
  height = 44,
  variant = "dark",
}: LogoProps) {
  const width = Math.round(height * (450 / 262));

  return (
    <a
      href="/#inicio"
      className={`inline-block shrink-0 select-none ${className}`}
      aria-label="FIMSE — Asesoría Patrimonial Independiente"
    >
      <Image
        src="/fimse-logo.png"
        alt="FIMSE — Asesoría Patrimonial Independiente, S de RL de CV"
        width={width}
        height={height}
        priority
        className={variant === "dark" ? "brightness-0" : ""}
        style={{ height, width: "auto" }}
      />
    </a>
  );
}
