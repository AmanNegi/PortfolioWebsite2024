import { ModeToggle } from "@/components/mode-toggle";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { SectionNav } from "@/components/section-nav";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { BriefcaseIcon, FileTextIcon, MailIcon } from "lucide-react";
import Image from "next/image";

const PANEL = "divide-y overflow-hidden rounded-2xl border";

const SECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

const EMAIL_HREF = `mailto:${DATA.contact.email}`;

function CompanyLogo({ src, className }: { src: string; className: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={72}
      height={72}
      className={cn("rounded-full border bg-white object-contain", className)}
    />
  );
}

export default function Page() {
  const sidebarLinks = Object.values(DATA.contact.social).filter(
    (social) => social.showInSidebar,
  );

  return (
    <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-10 sm:px-8 lg:grid-cols-[330px_minmax(0,1fr)] lg:gap-0 lg:py-0">
      <aside className="lg:border-r lg:pr-9">
        <div className="flex flex-col gap-5 lg:sticky lg:top-0 lg:min-h-screen lg:py-9">
          <Image
            src={DATA.avatarUrl}
            alt={DATA.name}
            width={208}
            height={208}
            priority
            className="size-[104px] rounded-full border object-cover"
          />
          <h1 className="text-[46px] font-bold leading-none tracking-tighter">
            {DATA.name}
          </h1>
          <p className="text-[15px] leading-relaxed">{DATA.description}</p>
          <p className="flex items-center gap-2 text-[13px] font-medium">
            <span aria-hidden className="size-2 rounded-full bg-green-600" />
            {DATA.status}
          </p>
          <div className="flex gap-2">
            <a href={EMAIL_HREF} className={buttonVariants()}>
              <MailIcon aria-hidden className="mr-2 size-4" />
              Email me
            </a>
            <a
              href={DATA.resumeUrl}
              target="_blank"
              rel="noopener"
              className={buttonVariants({ variant: "outline" })}
            >
              <FileTextIcon aria-hidden className="mr-2 size-4" />
              Resume
            </a>
          </div>
          <div className="hidden border-t pt-5 lg:block [@media(max-height:680px)]:!hidden">
            <SectionNav sections={SECTIONS} />
          </div>
          <div className="flex items-center gap-4 text-sm lg:mt-auto">
            {sidebarLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener"
                className="py-1.5 underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                {social.name}
              </a>
            ))}
            <ModeToggle />
          </div>
        </div>
      </aside>

      <main className="min-w-0 space-y-12 lg:py-9 lg:pl-9">
        <section id="experience" className="scroll-mt-9">
          <h2 className="mb-4 text-xl font-bold tracking-tight">Experience</h2>
          <div className={PANEL}>
            {DATA.work.map((work) => (
              <ResumeCard
                key={work.company}
                logoUrl={work.logoUrl}
                title={work.company}
                subtitle={work.title}
                highlight={work.highlight}
                roles={work.roles}
                href={work.href}
                period={`${work.start} - ${work.end}`}
                defaultExpanded={work.defaultExpanded}
                className={work.description ? undefined : "sm:pr-[52px]"}
              >
                {work.description && <p>{work.description}</p>}
              </ResumeCard>
            ))}
            <ResumeCard
              title="Earlier freelance and internships"
              icon={
                <BriefcaseIcon
                  aria-hidden
                  className="size-[18px] text-muted-foreground"
                />
              }
              subtitle={
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {DATA.earlierWork.length} roles in Flutter, Android and web
                  <span className="flex -space-x-1.5 transition-opacity group-aria-expanded:opacity-0">
                    {DATA.earlierWork.map((work) => (
                      <CompanyLogo
                        key={work.company}
                        src={work.logoUrl}
                        className="size-5"
                      />
                    ))}
                  </span>
                </span>
              }
              period="2018 - 2022"
              panelClassName="pl-4 sm:pl-5"
            >
              <ol className="pt-2">
                {DATA.earlierWork.map((work) => (
                  <li
                    key={work.company}
                    className="group/item relative flex gap-4 pb-6 last:pb-0"
                  >
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-[22px] top-0 w-px bg-border group-last/item:hidden"
                    />
                    <span className="relative flex w-11 shrink-0 justify-center">
                      <CompanyLogo src={work.logoUrl} className="size-9" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                        <h4 className="font-semibold leading-snug text-foreground">
                          {work.company}
                        </h4>
                        <span className="shrink-0 text-[13px]">
                          {work.start} - {work.end}
                        </span>
                      </div>
                      <p className="text-[13px] text-foreground">
                        {work.title}
                      </p>
                      <p className="mt-1">{work.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </ResumeCard>
          </div>
        </section>

        <section id="projects" className="scroll-mt-9">
          <h2 className="mb-4 text-xl font-bold tracking-tight">Projects</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {DATA.projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-9">
          <h2 className="mb-4 text-xl font-bold tracking-tight">Skills</h2>
          <dl className={PANEL}>
            {DATA.skills.map(({ group, items }) => (
              <div
                key={group}
                className="grid gap-x-4 gap-y-2 px-4 py-3.5 sm:grid-cols-[110px_1fr] sm:items-baseline sm:px-5"
              >
                <dt className="text-[13px] text-muted-foreground">{group}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border bg-muted/40 px-2 py-0.5 text-[13px] font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education" className="scroll-mt-9">
          <h2 className="mb-4 text-xl font-bold tracking-tight">Education</h2>
          <div className={PANEL}>
            {DATA.education.map((education) => (
              <ResumeCard
                key={education.school}
                logoUrl={education.logoUrl}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
              />
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-9">
          <h2 className="mb-4 text-xl font-bold tracking-tight">Contact</h2>
          <p className="rounded-2xl border px-4 py-4 text-[15px] text-muted-foreground sm:px-5">
            Email me at{" "}
            <a
              href={EMAIL_HREF}
              className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              {DATA.contact.email}
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
