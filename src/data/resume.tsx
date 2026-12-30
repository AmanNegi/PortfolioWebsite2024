import { Icons } from "@/components/icons";
import { LucideProps } from "lucide-react";
import { ReactNode } from "react";

export interface IWork {
  company: string;
  href: string;
  location: string;
  title: string;
  roles?: { title: string; period: string }[];
  defaultExpanded?: boolean;
  highlight?: string;
  logoUrl: string;
  logoUrlDark?: string;
  start: string;
  end: string;
  description: string;
}

export interface IProject {
  title: string;
  kicker: string;
  href: string;
  featured?: boolean;
  description: string;
  technologies: string[];
  links: {
    type: string;
    href: string;
    icon: ReactNode;
  }[];
  image: string;
  hasImageBorder?: boolean;
}

interface IResumeData {
  name: string;
  initials: string;
  url: string;
  location: string;
  locationLink: string;
  description: string;
  status: string;
  avatarUrl: string;
  resumeUrl: string;
  skills: { group: string; items: string[] }[];
  contact: {
    email: string;
    tel: string;
    social: {
      [key: string]: {
        name: string;
        url: string;
        icon: React.ComponentType<LucideProps>;
        showInSidebar: boolean;
      };
    };
  };
  work: IWork[];
  earlierWork: IWork[];
  education: {
    school: string;
    href: string;
    degree: string;
    logoUrl: string;
    logoUrlDark?: string;
    start: string;
    end: string;
  }[];
  projects: IProject[];
  hackathons: {
    title: string;
    dates: string;
    location: string;
    description: string;
    image: string;
    mlh?: string;
    links: {
      title: string;
      icon: ReactNode;
      href: string;
    }[];
    win?: string;
  }[];
}

export const DATA: IResumeData = {
  name: "Aman Negi",
  initials: "AN",
  url: "https://www.amannegi.in",
  location: "Bengaluru, Karnataka, India",
  locationLink: "https://www.google.com/maps/place/bengaluru",
  description:
    "I build AI agents and the interfaces around them. Now building in stealth, previously at Simbian and CRED, and in open source since 2018.",
  status: "Building in stealth · Bengaluru",
  avatarUrl: "/me.jpeg",
  resumeUrl: "/aman-negi-resume.pdf",
  skills: [
    {
      group: "AI",
      items: ["AI Agents", "LLM Integration", "Strands Agents", "Langfuse", "Claude Code", "Codex"],
    },
    {
      group: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "Go", "SQL", "Java", "Dart", "C/C++"],
    },
    { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Flutter"] },
    { group: "Backend", items: ["Django", "Express", "Spring Boot", "PostgreSQL"] },
    { group: "Tools", items: ["Docker", "Git"] },
  ],
  contact: {
    email: "in.amannegi@gmail.com",
    tel: "~",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/AmanNegi",
        icon: Icons.github,

        showInSidebar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/aman-negi-in",
        icon: Icons.linkedin,

        showInSidebar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/asterjoules",
        icon: Icons.x,

        showInSidebar: true,
      },
      Youtube: {
        name: "YouTube",
        url: "https://www.youtube.com/@asterjoules",
        icon: Icons.youtube,
        showInSidebar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/amannegi.in",
        icon: Icons.instagram,
        showInSidebar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:in.amannegi@gmail.com",
        icon: Icons.email,

        showInSidebar: false,
      },
    },
  },

  work: [
    {
      company: "Stealth",
      href: "",
      location: "Bengaluru, India",
      title: "Builder",
      logoUrl: "",
      start: "Nov 2026",
      end: "Present",
      description: "",
    },
    {
      company: "Simbian.ai",
      highlight: "Built LLM features for the Pentest Agent and moved key pages to React.",
      href: "https://simbian.ai",
      location: 'Bangalore',
      title: "Software Engineer",
      roles: [
        { title: "Software Engineer", period: "Jun 2026 - Oct 2026" },
        { title: "SDE Intern", period: "Aug 2025 - May 2026" },
      ],
      defaultExpanded: true,
      logoUrl: '/simbian.jpeg',
      start: 'Aug 2025',
      end: 'Oct 2026',
      description: 'Integrated Nuclei, ZAP, and a supply-chain scanning pipeline into the Pentest Agent, then layered LLM features on top: a validation loop that filters scanner findings through the agent, on-demand retest, live reasoning traces, and verdict summaries. Also designed end-to-end workflows for the GRC Agent and migrated the highest-traffic pages (Auth, Integrations, Branding) from Django templates to React, cutting page-transition latency from ~2s to under 300ms.',
    },
    {
      company: "CRED",
      highlight: "Cut brand ad turnaround from 1-2 weeks to ~2 days.",
      href: "https://cred.club",
      location: "Bengaluru, India",
      title: "Software Engineer Intern",
      logoUrl: "/cred.jpeg",
      start: 'Feb 2025',
      end: 'Aug 2025',
      description: 'Joined the Growth & Rewards team and automated brand ad production into a template and JSON-contract system on CRED\'s internal platform, cutting turnaround from 1-2 weeks to ~2 days and taking engineering out of the loop entirely. Also shipped Growth & Rewards campaigns end-to-end, from design through A/B testing to rollout, owning copy, targeting, and instrumentation.',
    },
    {
      company: "Google Summer of Code 2025",
      highlight: "Co-mentored an LLM app that connects email with chat.",
      href: "https://summerofcode.withgoogle.com/archive/2025/projects/GuuttcoV",
      location: "Remote",
      title: "GSoC'25 Mentor @Rocket.Chat",
      logoUrl: "/gsoc.png",
      start: "May 2025",
      end: "Jul 2025",
      description:
        "Returned to GSoC as a mentor one year after contributing. Co-mentored 'Natural Language Bridge to Legacy Email', an LLM-powered Rocket.Chat app connecting email workflows with chat. Supported technical planning, code reviews, debugging, and milestone execution; the project passed its final evaluation with 9 merged PRs and 106 commits.",
    },
    {
      company: "BitScale.ai",
      highlight: "Built an LLM feature that turns plain English into grid formulas.",
      href: "https://bitscale.ai/",
      location: "Remote",
      title: "Independent Contractor",
      logoUrl: '/bitscale.jpeg',
      logoUrlDark: "/bitscale-dark.png",
      start: 'Nov 2024',
      end: 'Feb 2025',
      description: 'Delivered full-stack features and UI pages for an AI-powered GTM platform spanning lead generation, enrichment, and outbound workflows, using Next.js, TypeScript and Go. Built an end-to-end LLM-powered formula generation feature that turns natural-language prompts into custom grid formulae, and refactored legacy code into a more maintainable architecture.',
    },
    {
      company: "Google Summer of Code 2024",
      highlight: "Built AI GIF generation inside Rocket.Chat in 12 merged PRs.",
      href: "https://summerofcode.withgoogle.com/programs/2024/projects/41d12z0y",
      location: "Remote",
      title: "GSoC'24 @Rocket.Chat",
      logoUrl: "/gsoc.png",
      start: "Jun 2024",
      end: "Aug 2024",
      description:
        "Built Apps.AI.GIF, a Rocket.Chat app that generates AI GIFs inside chat, in 12 merged PRs. It suggests better prompts with an LLM, checks them for profanity, keeps a history of past GIFs, and uses webhooks so chat never blocks.",
    },
    {
      company: "GitHub Education",
      highlight: "Built the Outline block and Templates for AppFlowy.",
      href: "https://github.com/AppFlowy-IO/AppFlowy/pulls?q=is%3Apr+is%3Aclosed+author%3Aamannegi",
      location: "Remote",
      title: "GitHub Octernship @AppFlowy",
      logoUrl: "/appflowy.png",
      logoUrlDark: "/appflowy-dark.png",
      start: "Jun 2023",
      end: "Aug 2023",
      description:
        "Built the Outline block and Templates for AppFlowy, an open-source Notion alternative, in Flutter. Merged 14 PRs across 2023, including fixes for stability and performance.",
    },
  ],
  earlierWork: [
    {
      company: "iWeBron Technologies",
      href: "https://www.linkedin.com/company/iwebron-technologies-private-limited",
      location: "Remote",
      logoUrl: "/iwebron.jpeg",
      logoUrlDark: "/iwebron-dark.png",
      title: "Software Developer Intern",
      start: "Jul 2022",
      end: "Sep 2022",
      description:
        "Worked on 10+ web projects in React and Node. Set up automated tests and deploys with GitHub Actions, and packaged apps with Docker.",
    },
    {
      company: "Fiverr",
      href: "https://www.fiverr.com",
      location: "Remote",
      logoUrl: "/fiverr.png",
      title: "Flutter Developer",
      start: "Dec 2020",
      end: "Jul 2022",
      description:
        "Built Flutter apps for 20+ clients worldwide, with a 5-star rating.",
    },
    {
      company: "Technofox Solutions",
      href: "https://www.linkedin.com/company/technofox-solutions/",
      location: "Remote",
      logoUrl: "/technofox.png",
      logoUrlDark: "/technofox-dark.png",
      title: "Flutter Developer",
      start: "Jun 2020",
      end: "Sep 2020",
      description:
        "Built Flutter apps for clients and led a team of two interns.",
    },
    {
      company: "Prescient Automation",
      href: "https://www.linkedin.com/company/prescient-automation/",
      location: "Remote",
      logoUrl: "/prescient.jpeg",
      logoUrlDark: "/prescient-dark.png",
      title: "Flutter Intern",
      start: "Apr 2020",
      end: "Sep 2020",
      description:
        "My first team job. Built Flutter apps alongside the team lead.",
    },
    {
      company: "Freelancer.com",
      href: "https://www.freelancer.com",
      location: "Remote",
      logoUrl: "/freelancer.png",
      title: "Android Developer",
      start: "Feb 2018",
      end: "Mar 2020",
      description:
        "Where it all started, while I was still at school. Small paid Android projects for clients around the world.",
    },
  ],
  education: [
    {
      school: "Lovely Professional University",
      href: "",
      degree: "BTech Computer Science (Lateral Entry) - 8.8 CGPA",
      logoUrl: "/lpu.png",
      logoUrlDark: "/lpu-dark.png",
      start: "2023",
      end: "May 2026",
    },
    {
      school: "Uttaranchal University",
      href: "",
      degree: "Diploma in Computer Science - 9 CGPA",
      logoUrl: "/uu.jpg",
      logoUrlDark: "/uu-dark.png",
      start: "2020",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "NammaSatya",
      kicker: "Hackathon winner · 2026",
      href: "https://devpost.com/software/nammasatya",
      featured: true,
      description:
        "A fact-checking agent for Bengaluru civic rumours. Paste a viral WhatsApp claim and get a verdict with sources. Built with [Ankit Kiran](https://github.com/Aankirz), it won the Misinformation Layer wildcard prize at Hacknight Bengaluru.",
      technologies: ["Python", "Next.js", "Claude", "Elasticsearch"],
      links: [
        {
          type: "Devpost",
          href: "https://devpost.com/software/nammasatya",
          icon: <Icons.globe className="size-3.5" />,
        },
        {
          type: "Source",
          href: "https://github.com/Aankirz/NammaSatya",
          icon: <Icons.github className="size-3.5" />,
        },
        {
          type: "Demo",
          href: "https://youtu.be/bs4gGsvaTa0",
          icon: <Icons.youtube className="size-3.5" />,
        },
      ],
      image: "/projects/nammasatya_banner.png",
      hasImageBorder: true,
    },
    {
      title: "Apps.AI.GIF",
      kicker: "Google Summer of Code · 2024",
      href: "https://github.com/rocketchat/apps.ai.gif",
      featured: true,
      description:
        "Generates AI GIFs inside Rocket.Chat from a short prompt. An LLM suggests better prompts and filters profanity, and webhooks keep the chat responsive.",
      technologies: ["TypeScript", "Apps Engine", "LLM"],
      links: [
        {
          type: "Source",
          href: "https://github.com/rocketchat/apps.ai.gif",
          icon: <Icons.github className="size-3.5" />,
        },
        {
          type: "Docs",
          href: "https://github.com/amannegi/google-summer-of-code-24",
          icon: <Icons.globe className="size-3.5" />,
        },
        {
          type: "Demo",
          href: "https://youtu.be/yBfYn37eXyU?si=Uu5Y-jPOyRVu5hHl",
          icon: <Icons.youtube className="size-3.5" />,
        },
      ],
      image: "/projects/appsaigif_banner.png",
    },
    {
      title: "CoverCraft",
      kicker: "Figma plugin",
      href: "https://github.com/Nabhag8848/CoverCraft",
      description:
        "Updates Hashnode blog covers straight from Figma, with no export or upload. Built with [Nabhag Motivaras](https://github.com/Nabhag8848).",
      technologies: ["TypeScript", "React", "GraphQL"],
      links: [
        {
          type: "Website",
          href: "https://cover-craft.vercel.app/",
          icon: <Icons.globe className="size-3.5" />,
        },
        {
          type: "Source",
          href: "https://github.com/Nabhag8848/CoverCraft",
          icon: <Icons.github className="size-3.5" />,
        },
        {
          type: "Demo",
          href: "https://youtu.be/8emDk72BMaI?si=jbrAVfdco3pwLKAI",
          icon: <Icons.youtube className="size-3.5" />,
        },
      ],
      image: "/projects/cover_craft_banner.png",
    },
    {
      title: "FreshNest",
      kicker: "Open source · 39 community PRs merged",
      href: "https://github.com/amannegi/freshnest",
      description:
        "A marketplace where local farmers sell directly to buyers, and a friendly first project for new open source contributors.",
      technologies: ["React", "Flutter", "MongoDB"],
      links: [
        {
          type: "Website",
          href: "https://fresh-nest.netlify.app",
          icon: <Icons.globe className="size-3.5" />,
        },
        {
          type: "Source",
          href: "https://github.com/amannegi/freshnest",
          icon: <Icons.github className="size-3.5" />,
        },
      ],
      image: "/projects/freshnest_banner.png",
    },
    {
      title: "Flutter UI Kit",
      kicker: "Open source · 81 stars",
      href: "https://github.com/amannegi/flutteruikit",
      description:
        "29 documented Flutter screens that anyone can use as templates. More than 1,000 downloads on the Play Store.",
      technologies: ["Flutter", "Dart"],
      links: [
        {
          type: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.aster.flutter_30_days&pcampaignid=web_share",
          icon: <Icons.playStore className="size-3.5" />,
        },
        {
          type: "Source",
          href: "https://github.com/amannegi/flutteruikit",
          icon: <Icons.github className="size-3.5" />,
        },
      ],
      image: "/projects/flutter_ui_kit_banner.png",
    },
    {
      title: "Co-Ride",
      kicker: "2nd place, Hack-ccelerate · 2023",
      href: "https://github.com/amannegi/coride",
      description:
        "Connects people who travel the same way, so fewer cars carry only one person.",
      technologies: ["Flutter", "Google Maps"],
      links: [
        {
          type: "Source",
          href: "https://github.com/amannegi/coride",
          icon: <Icons.github className="size-3.5" />,
        },
        {
          type: "Demo",
          href: "https://youtu.be/GjIVa58AbSQ?si=JtxfZ5cDG4wd1uPN",
          icon: <Icons.youtube className="size-3.5" />,
        },
      ],
      image: "/projects/coride_banner.png",
    },
  ],
  hackathons: [],
} as const;
