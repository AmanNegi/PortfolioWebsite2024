"use client";

import { CompanyLogo } from "@/components/company-logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { ArrowUpRightIcon, ChevronDownIcon } from "lucide-react";
import { ReactNode, useId, useState } from "react";

interface ResumeCardProps {
  logoUrl?: string;
  logoUrlDark?: string;
  icon?: ReactNode;
  title: string;
  subtitle: ReactNode;
  highlight?: string;
  roles?: readonly { title: string; period: string }[];
  href?: string;
  period: string;
  defaultExpanded?: boolean;
  panelClassName?: string;
  className?: string;
  children?: ReactNode;
}

export function ResumeCard({
  logoUrl,
  logoUrlDark,
  icon,
  title,
  subtitle,
  highlight,
  roles,
  href,
  period,
  defaultExpanded = false,
  panelClassName,
  className,
  children,
}: ResumeCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const panelId = useId();

  const summary = (
    <>
      {logoUrl ? (
        <CompanyLogo src={logoUrl} darkSrc={logoUrlDark} className="size-11" />
      ) : (
        <Avatar className="size-11">
          <AvatarFallback>{icon ?? title[0]}</AvatarFallback>
        </Avatar>
      )}
      <span className="min-w-0 flex-1">
        <span className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
          <span className="text-[15px] font-semibold leading-snug">
            {title}
          </span>
          <span className="shrink-0 text-[13px] text-muted-foreground">
            {period}
          </span>
        </span>
        {roles ? (
          roles.map((role) => (
            <span key={role.title} className="block text-[13px]">
              {role.title}{" "}
              <span className="whitespace-nowrap text-muted-foreground">
                <span className="hidden sm:inline">· </span>
                {role.period}
              </span>
            </span>
          ))
        ) : (
          <span className="block text-[13px]">{subtitle}</span>
        )}
        {highlight && (
          <span className="mt-1 block text-[13px] text-muted-foreground group-aria-expanded:hidden">
            {highlight}
          </span>
        )}
      </span>
    </>
  );

  if (!children) {
    return (
      <div className={cn("flex gap-4 px-4 py-3.5 sm:px-5", className)}>
        {summary}
      </div>
    );
  }

  return (
    <div className="transition-colors hover:bg-muted/40">
      <h3>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={() => setIsExpanded(!isExpanded)}
          className="group flex w-full gap-4 px-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-5"
        >
          {summary}
          <ChevronDownIcon
            aria-hidden
            className={cn(
              "mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-300",
              isExpanded && "rotate-180",
            )}
          />
        </button>
      </h3>
      <div
        id={panelId}
        className={cn(
          "grid transition-all duration-300 ease-out motion-reduce:transition-none",
          isExpanded ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "space-y-3 px-4 pb-5 text-sm leading-relaxed text-muted-foreground sm:pl-20 sm:pr-[52px]",
              panelClassName,
            )}
          >
            {children}
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 py-1 text-[13px] font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                View details<span className="sr-only"> about {title}</span>
                <ArrowUpRightIcon aria-hidden className="size-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
