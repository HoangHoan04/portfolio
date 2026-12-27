import {
  LayoutDashboard,
  MailOpen,
  Store,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

export type PortfolioProject = {
  id: string;
  titleKey: string;
  descKey: string;
  technologies: string[];
  github: { labelKey: string; url: string }[];
  demo: string | null;
  gradient: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "americano",
    titleKey: "projectsPage.list.americano.name",
    descKey: "projectsPage.list.americano.desc",
    technologies: ["React", "NestJS", "PostgreSQL"],
    github: [],
    demo: null,
    gradient: "from-amber-500 via-orange-600 to-red-600",
  },
  {
    id: "djoy",
    titleKey: "projectsPage.list.djoy.name",
    descKey: "projectsPage.list.djoy.desc",
    technologies: ["React", "NestJS", "PostgreSQL"],
    github: [],
    demo: null,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "pms",
    titleKey: "projectsPage.list.pms.name",
    descKey: "projectsPage.list.pms.desc",
    technologies: ["React", "Angular", "NestJS", "PostgreSQL"],
    github: [],
    demo: null,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: "smarthrm",
    titleKey: "projectsPage.list.hrm.name",
    descKey: "projectsPage.list.hrm.desc",
    technologies: [
      "ASP.NET Core",
      "Angular",
      "React Native",
      "PostgreSQL",
    ],
    github: [
      {
        labelKey: "common.api",
        url: "https://github.com/HoangHoan04/HrmApi.git",
      },
      {
        labelKey: "common.admin",
        url: "https://github.com/HoangHoan04/HrmAdmin.git",
      },
      {
        labelKey: "common.mobile",
        url: "https://github.com/HoangHoan04/HrmMobile.git",
      },
    ],
    demo: null,
    gradient: "from-sky-400 to-indigo-600",
  },
  {
    id: "wio",
    titleKey: "projectsPage.list.wedding.name",
    descKey: "projectsPage.list.wedding.desc",
    technologies: ["Next.js", "NestJS", "PostgreSQL", "TypeScript"],
    github: [
      {
        labelKey: "common.api",
        url: "https://github.com/HoangHoan04/wio-api.git",
      },
      {
        labelKey: "common.admin",
        url: "https://github.com/HoangHoan04/wio-admin.git",
      },
      {
        labelKey: "common.customer",
        url: "https://github.com/HoangHoan04/wio-customer.git",
      },
    ],
    demo: null,
    gradient: "from-violet-500 to-purple-600",
  },
];

/** What each product is about, by project id. */
export const projectIcons: Record<string, LucideIcon> = {
  americano: Store,
  djoy: Trophy,
  pms: LayoutDashboard,
  smarthrm: Users,
  wio: MailOpen,
};
