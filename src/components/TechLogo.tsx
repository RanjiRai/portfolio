import { useState } from "react";
import { techStack, type Tech } from "../data/portfolio";
import javafxLogo from "../assets/icons/javafx.png";

const CDN = "https://cdn.jsdelivr.net/npm/devicon@latest/icons";

export type ResolvedTech = Tech & {
  src?: string;
  labelOnly?: boolean;
};

const extraTech: ResolvedTech[] = [
  { name: "Tkinter", icon: "tkinter", labelOnly: true },
  { name: "JavaFX", icon: "javafx", src: javafxLogo },
];

const techByName = new Map<string, ResolvedTech>([
  ...extraTech.map((tech) => [tech.name, tech] as const),
  ...techStack.flatMap((group) => group.items).map((tech) => [tech.name, tech] as const),
]);

export function findTech(name: string): ResolvedTech | undefined {
  return techByName.get(name);
}

export default function TechLogo({ tech, size = 40 }: { tech: ResolvedTech; size?: number }) {
  const [failed, setFailed] = useState(false);

  if (tech.labelOnly) {
    return (
      <span className="logo-text" aria-label={tech.name}>
        {tech.name}
      </span>
    );
  }

  if (failed) {
    return (
      <span className="logo-fallback" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden>
        {tech.name.replace(/[^A-Za-z#+]/g, "").slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={tech.src ?? `${CDN}/${tech.icon}/${tech.icon}-original.svg`}
      alt=""
      width={tech.src ? undefined : size}
      height={tech.src ? undefined : size}
      loading="lazy"
      decoding="async"
      className={[tech.mono ? "logo-mono" : "", tech.src ? "logo-local" : ""].filter(Boolean).join(" ") || undefined}
      onError={() => setFailed(true)}
    />
  );
}
