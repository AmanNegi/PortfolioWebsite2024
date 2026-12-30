import type { IProject } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Markdown from "react-markdown";

export function ProjectCard({ project }: { project: IProject }) {
  const { title, kicker, href, featured, description, technologies, links } =
    project;

  return (
    <article
      className={cn(
        "group relative flex flex-col gap-4 rounded-2xl border p-4 transition-colors hover:bg-muted/40",
        featured &&
          "sm:col-span-2 sm:grid sm:grid-cols-[1.1fr_1fr] sm:items-center sm:gap-6",
      )}
    >
      <div
        className={cn(
          "overflow-hidden rounded-xl",
          project.hasImageBorder && "border",
        )}
      >
        <Image
          src={project.image}
          alt=""
          width={760}
          height={428}
          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      </div>
      <div className="flex flex-1 flex-col items-start">
        <p className="text-xs font-medium text-muted-foreground">{kicker}</p>
        <h3
          className={cn(
            "mt-1 font-semibold leading-tight tracking-tight",
            featured ? "text-[22px]" : "text-[17px]",
          )}
        >
          <a
            href={href}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1 rounded-sm after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {title}
            <ArrowUpRightIcon
              aria-hidden
              className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </h3>
        <Markdown
          className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground"
          components={{
            a: ({ href, children }) => (
              <a
                href={href}
                target="_blank"
                rel="noopener"
                className="relative z-10 text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                {children}
              </a>
            ),
          }}
        >
          {description}
        </Markdown>
        <p className="mt-3 text-xs font-medium">{technologies.join(" · ")}</p>
        <div className="relative z-10 mt-2 flex flex-wrap gap-x-4">
          {links.map((link) => (
            <a
              key={link.type}
              href={link.href}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 py-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.icon}
              {link.type}
              <span className="sr-only"> for {title}</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
