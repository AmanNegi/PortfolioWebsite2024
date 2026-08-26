import { IconProps, Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, LucideProps } from "lucide-react";
import { ReactNode } from "react";

interface IResumeData {
  name: string;
  initials: string;
  url: string;
  location: string;
  locationLink: string;
  description: string;
  summary: string;
  avatarUrl: string;
  skills: string[];
  navbar: {
    href: string;
    icon: React.ComponentType<LucideProps>;
    label: string;
  }[];
  contact: {
    email: string;
    tel: string;
    social: {
      [key: string]: {
        name: string;
        url: string;
        icon: React.ComponentType<LucideProps>;
        navbar: boolean;
      };
    };
  };
  work: {
    company: string;
    href: string;
    badges: string[];
    location: string;
    title: string;
    logoUrl: string;
    start: string;
    end: string;
    description: string;
  }[];
  education: {
    school: string;
    href: string;
    degree: string;
    logoUrl: string;
    start: string;
    end: string;
  }[];
  projects: {
    title: string;
    href: string;
    dates: string;
    active: boolean;
    description: string;
    technologies: string[];
    links: {
      type: string;
      href: string;
      icon: ReactNode;
    }[];
    image: string;
    video: string | undefined;
  }[];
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
  url: "https://amannegi.in",
  location: "Bengaluru, Karnataka, India",
  locationLink: "https://www.google.com/maps/place/bengaluru",
  description:
    "I build AI agents that do security work at Simbian. Product & UI engineering, LLM features, and open source since 2018. 💙",
  summary:
    "I started in open source. Rocket.Chat merged my first real contribution in 2023, Google Summer of Code took me on as a contributor in 2024, and by 2025 I was mentoring someone else’s GSoC project there. Somewhere in the middle I gave my first talk, on open source, at FOSS United in my hometown. \n\nThat path led to CRED, where I spent seven months as a web engineer. I automated brand ad creation and cut campaign turnaround by 90%, and shipped Growth and Rewards campaigns from design through A/B testing to rollout. \n\nNow I build AI agents that do security work at Simbian. I wired Nuclei, ZAP and a supply-chain scanning pipeline into our Pentest Agent, then built the LLM layer on top: a validation loop that filters scanner findings before they reach a human, on-demand retest, live reasoning traces, and verdict summaries. I also moved our highest-traffic pages onto React and cut page transitions from 2 seconds to under 300ms. \n\nPython, TypeScript, React and Go. Based in Bengaluru.",
  avatarUrl: "/me.jpeg",
  skills: [
    "ReactJS",
    "NextJS",
    "TypeScript",
    "JavaScript",
    "Flutter",
    "Django",
    "Go",
    "PostgreSQL",
    "ExpressJS",
    "TailwindCSS",
    // Languages
    "Dart",
    "Java",
    "C/C++",
    "Python",
    "SQL",
    // Tools
    "Vim",
    "Git",
    "GitHub",
    "Docker",
    "Postman",
    "Android Studio",
    "VS Code",
    "IntelliJ",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "in.amannegi@gmail.com",
    tel: "~",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/AmanNegi",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/aman-negi-in",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/asterjoules",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com/@asterjoules",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Simbian.ai",
      href: "https://simbian.ai",
      badges: [],
      location: 'Bangalore',
      title: "Software Engineer",
      logoUrl: '/simbian.jpeg',
      start: 'Aug 2025',
      end: 'Present',
      description: 'Integrated Nuclei, ZAP, and a supply-chain scanning pipeline into the Pentest Agent, then layered LLM features on top: a validation loop that filters scanner findings through the agent, on-demand retest, live reasoning traces, and verdict summaries. Also designed end-to-end workflows for the GRC Agent and migrated the highest-traffic pages (Auth, Integrations, Branding) from Django templates to React, cutting page-transition latency from ~2s to under 300ms.',
    },
    {
      company: "CRED",
      href: "https://cred.club",
      badges: [],
      location: "Bengaluru, India",
      title: "Web Intern",
      logoUrl: "/cred.jpeg",
      start: 'Feb 2025',
      end: 'Aug 2025',
      description: 'Joined the Growth & Rewards team and automated brand ad production into a template and JSON-contract system on CRED\'s internal platform, cutting turnaround from 1-2 weeks to ~2 days and taking engineering out of the loop entirely. Also shipped Growth & Rewards campaigns end-to-end, from design through A/B testing to rollout, owning copy, targeting, and instrumentation.',
    },
    {
      company: "Google Summer of Code 2025",
      href: "https://summerofcode.withgoogle.com/archive/2025/projects/GuuttcoV",
      badges: [],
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
      href: "https://bitscale.ai/",
      badges: [],
      location: "Remote",
      title: "Independent Contractor",
      logoUrl: '/bitscale.jpeg',
      start: 'Nov 2024',
      end: 'Feb 2025',
      description: 'Delivered full-stack features and UI pages for an AI-powered GTM platform spanning lead generation, enrichment, and outbound workflows, using Next.js, TypeScript and Go. Built an end-to-end LLM-powered formula generation feature that turns natural-language prompts into custom grid formulae, and refactored legacy code into a more maintainable architecture.',
    },
    {
      company: "Google Summer of Code 2024",
      href: "https://summerofcode.withgoogle.com/programs/2024/projects/41d12z0y",
      badges: [],
      location: "Remote",
      title: "GSoC'24 @Rocket.Chat",
      logoUrl: "/gsoc.png",
      start: "Jun 2024",
      end: "Aug 2024",
      description:
        "Built a Rocket.Chat app enabling direct GIF generation from chat using react and typescript. While working discovered a bug, fixed it and boosted frontend performance by reducing excessive API calls with debouncing, reducing multiple requests by 90%",
    },
    {
      company: "GitHub Education",
      badges: [],
      href: "https://github.com/AppFlowy-IO/AppFlowy/pulls?q=is%3Apr+is%3Aclosed+author%3Aamannegi",
      location: "Remote",
      title: "GitHub Octern @AppFlowy",
      logoUrl: "/appflowy.png",
      start: "June 2023",
      end: "Aug 2023",
      description:
        "Collaborated with the AppFlowy team and contributors to develop the Outline and Template feature. Worked on other minor bugs, improving overall application stability and performance through 14 merged PRs. Utilized Flutter and learned about BLoC architecture, Git and GitHub usage in large-scale projects, and industry-grade code abstraction and management techniques.",
    },
    {
      company: "iWeBron Technologies Private Limited",
      href: "https://www.linkedin.com/company/iwebron-technologies-private-limited",
      badges: [],
      location: "Remote",
      logoUrl: "/iwebron.jpeg",
      title: "Software Developer Intern",
      start: "July 2022",
      end: "Sep 2022",
      description:
        "Contributed to the development of 10+ entry-level web projects, mastering core concepts of React and Node. Automated testing and deployment processes using GitHub Actions (CI/CD), reducing manual efforts by 75%. Implemented Docker and containerization for enhanced project scalability and consistency.",
    },
    {
      company: "Fiverr",
      href: "https://www.fiverr.com",
      badges: [],
      location: "Remote",
      logoUrl: "/fiverr.png",
      title: "Flutter Developer",
      start: "Dec 2020",
      end: "Jul 2022",
      description:
        "Built Flutter applications of all kinds for clients worldwide. Served 20+ clients with a 5-star rating.",
    },
    {
      company: "Technofox Solutions",
      href: "https://www.linkedin.com/company/technofox-solutions/",
      badges: [],
      location: "Remote",
      logoUrl: "/technofox.png",
      title: "Flutter Developer",
      start: "Jun 2020",
      end: "Sep 2020",
      description:
        "Led a team of two interns. Oversaw the development of Flutter applications, fostering collaboration and honing leadership abilities. Gained hands-on experience in project management and contributed to the delivery of effective app solutions.",
    },
    {
      company: "Prescient Automation",
      href: "https://www.linkedin.com/company/prescient-automation/",
      badges: [],
      location: "Remote",
      logoUrl: "/prescient.jpeg",
      title: "Flutter Intern",
      start: "Apr 2020",
      end: "Sep 2020",
      description:
        "Worked closely with team lead, gaining insights into collaborative teamwork and honing Flutter skills. Gained solid foundation in both teamwork dynamics and Flutter application development methodologies.",
    },
    {
      company: "Freelancer.com",
      href: "https://www.freelancer.com",
      badges: [],
      location: "Remote",
      logoUrl: "/freelancer.png",
      title: "Android Developer",
      start: "Feb 2018",
      end: "Mar 2020",
      description:
        "Where it all started, at school age. Took on entry-level Android projects for clients across the globe, earning compensation for the work and learning the dynamics of freelancing in the tech industry.",
    },
  ],
  education: [
    {
      school: "Lovely Professional University",
      href: "",
      degree: "BTech Computer Science (Lateral Entry) - 8.8 CGPA",
      logoUrl: "/lpu.png", // Added empty string as placeholder
      start: "2023",
      end: "May 2026",
    },
    {
      school: "Uttaranchal University",
      href: "",
      degree: "Diploma in Computer Science - 9 CGPA",
      logoUrl: "/uu.jpg", // Added empty string as placeholder
      start: "2020",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "Apps.AI.GIF",
      href: "https://github.com/rocketchat/apps.ai.gif",
      description:
        "Developed an innovative Rocket.Chat application enabling AI-generated GIFs directly within the platform. Features include GIF generation from user prompts or queries, profanity filtering, and viewing past generations. The app integrates seamlessly with Rocket.Chat, utilizing webhooks for non-blocking experiences and leveraging LLMs for prompt generation and content filtering.",
      technologies: [
        "TypeScript",
        "Apps Engine",
        "LLM (Text-to-GIF)",
        "AI Integration",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/rocketchat/apps.ai.gif",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Documentation",
          href: "https://github.com/amannegi/google-summer-of-code-24",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Youtube",
          href: "https://youtu.be/yBfYn37eXyU?si=Uu5Y-jPOyRVu5hHl",
          icon: <Icons.youtube className="size-3" />,
        },
      ],
      image: "/projects/appsaigif_banner.png",
      video: "",
      active: true,
      dates: "",
    },
    {
      title: "FreshNest",
      href: "https://github.com/amannegi/freshnest",
      dates: "",
      active: true,
      description:
        "FreshNest is an open-source platform that connects local farmers with consumers. I played a key role in developing its full-stack application, reviewing and merging 39 community pull requests, and ensuring code quality. The platform uses state-of-the-art code standards and is well-maintained, making it a great resource for beginner Open Source developers to get started.",
      technologies: [
        "ReactJS",
        "Flutter",
        "MongoDB",
        "Firebase",
        "ExpressJS",
        "GitHub",
        "Hacktoberfest",
      ],
      links: [
        {
          type: "Website",
          href: "https://fresh-nest.netlify.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/amannegi/freshnest",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/freshnest_banner.png",
      video: undefined,
    },
    {
      title: "UI Kit",
      href: "https://github.com/amannegi/flutteruikit",
      dates: "",
      active: true,
      description:
        "Developed an application with 22 demo flows and 29 documented screens, that can be freely used by the community as templates. Documented codebase for easy implementation and integration. Showcases the use of popular as well as niche widgets available in Flutter. My most successful open source project, with 81 stars and 25 forks on GitHub.",
      technologies: ["81★ · 25 forks", "Flutter", "GitHub"],
      links: [
        {
          type: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.aster.flutter_30_days&pcampaignid=web_share",
          icon: <Icons.playStore className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/amannegi/flutteruikit",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/flutter_ui_kit_banner.png",
      video: undefined,
    },
    {
      title: "CoverCraft - Figma x Hashnode",
      href: "https://github.com/Nabhag8848/CoverCraft",
      description:
        "Developed a seamless integration between Figma and Hashnode, enabling direct updates of blog post banners from Figma. This innovative Figma plugin streamlines the workflow for content creators, allowing them to design and implement custom cover images efficiently.",
      technologies: [
        "TypeScript",
        "React",
        "GraphQL",
        "Figma Plugin",
        "Supabase",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Nabhag8848/CoverCraft",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Youtube",
          href: "https://youtu.be/8emDk72BMaI?si=jbrAVfdco3pwLKAI",
          icon: <Icons.youtube className="size-3" />,
        },
        {
          type: "Website",
          href: "https://cover-craft.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/cover_craft_banner.png",
      video: "",
      active: true,
      dates: "",
    },
    {
      title: "Copyable",
      href: "https://github.com/amannegi/copyable",
      dates: "",
      active: true,
      description:
        "A web and mobile application build using Flutter, that can be used to save some text and instantly get it when needed. This app is build for content creators, developers, designers and many more people who come across writing the same things again and again.",
      technologies: ["Flutter", "Firebase", "GitHub"],
      links: [
        {
          type: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.aster.copyable&pcampaignid=web_share",
          icon: <Icons.playStore className="size-3" />,
        },
        {
          type: "Website",
          href: "https://amannegi.github.io/copyable",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/amannegi/copyable",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "/projects/copyable_banner.png",
      video: undefined,
    },
    {
      title: "Mystic Melodies",
      href: "https://github.com/amannegi/mysticmelodies",
      dates: "",
      active: true,
      description:
        "Developed with [Nabhag](https://github.com/Nabhag8848) in an MLH Hackathon. A music streaming app for traditional Indian sounds. Won the Cultural Diversity Hack category at Hack Around the World 2 (MLH, Feb 2023).",
      technologies: [
        "Flutter",
        "NodeJS",
        "MongoDB",
        "TypeScript",
        "Category Winner (🏆)",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/amannegi/mysticmelodies",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Youtube",
          href: "https://youtu.be/j7Dslmie_4s?si=biVgNHiXbjLwYorD",
          icon: <Icons.youtube className="size-3" />,
        },
      ],
      image: "/projects/mystic_melodies_banner.png",
      video: undefined,
    },
    {
      title: "TrimTime",
      href: "",
      description:
        "Developed with Nabhag in an MLH Hackathon. A revolutionary barber app allowing users to register seats in advance, optimize schedules, and receive real-time updates. Includes personalized profiles, reviews, and loyalty programs to enhance transparency.",
      technologies: ["Flutter", "NodeJS", "MongoDB", "TypeScript"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Nabhag8848/TrimTime",
          icon: <Icons.github className="size-3" />,
        },

        {
          type: "Youtube",
          href: "https://youtu.be/UaXVTNSsLBE?si=HlL49PCteD2fFLbW",
          icon: <Icons.youtube className="size-3" />,
        },
      ],
      image: "/projects/trim_time_banner.png",
      video: undefined,
      active: true,
      dates: "",
    },
    {
      title: "Co-Ride",
      href: "",
      description:
        "An application that connects people traveling in the same direction, reducing single-occupancy vehicles, air pollution, fuel consumption, and carbon emissions. Won 2nd Overall at Hack-ccelerate (MLH, Feb 2023).",
      technologies: ["Flutter", "GoogleMaps", "Second Winner (🏆)"],
      links: [
        {
          type: "Source",
          href: "https://github.com/amannegi/coride",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Youtube",
          href: "https://youtu.be/GjIVa58AbSQ?si=JtxfZ5cDG4wd1uPN",
          icon: <Icons.youtube className="size-3" />,
        },
      ],
      image: "/projects/coride_banner.png",
      video: undefined,
      active: true,
      dates: "",
    },
    {
      title: "Local Vendor App",
      href: "",
      description:
        "A cost-effective solution for vendors to create their own apps. Admins manage items, provide chat support, and send push notifications. Users browse, order, book tables, and chat with support. Enhances choice and connects local businesses with customers. Won 3rd Overall at Hack-commerce (MLH, Jan 2023).",
      technologies: ["Flutter", "Firebase DB", "Firebase Storage", "Third Winner (🏆)"],
      links: [
        {
          type: "Source",
          href: "https://github.com/AmanNegi/LocalVendorApp",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Youtube",
          href: "https://youtu.be/cMz56Ee0rTQ?si=r69ukCWIAYVBb8op",
          icon: <Icons.youtube className="size-3" />,
        },
      ],
      image: "/projects/local_vendor_banner.png",
      video: undefined,
      active: true,
      dates: "",
    },
    {
      title: "Self Remedy",
      href: "",
      description:
        "An educational and collaborative app inspired by Wikipedia and open-source projects. Provides information about diseases, allowing users to learn and contribute. Won third place at HackFit 2, MLH Hackathon.",
      technologies: ["Flutter", "GitHub", "Third Winner (🏆)"],
      links: [
        {
          type: "Source",
          href: "https://github.com/AmanNegi/SelfRemedy",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Youtube",
          href: "https://youtu.be/RV37EaMr0FI?si=0yEwrwGccE4YxvoH",
          icon: <Icons.youtube className="size-3" />,
        },
      ],
      image: "/projects/self_remedy_banner.png",
      video: undefined,
      active: true,
      dates: "",
    },
  ],
  hackathons: [],
} as const;
