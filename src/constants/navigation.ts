import {
  Briefcase,
  Compass,
  FolderKanban,
  GraduationCap,
  Home,
  Layers,
  Mail,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  id: string;
  labelKey: string;
  icon: LucideIcon;
  href: string;
};

export const navItems: NavItem[] = [
  { id: "home", labelKey: "nav.home", icon: Home, href: "/" },
  { id: "about", labelKey: "nav.about", icon: Compass, href: "/about" },
  {
    id: "projects",
    labelKey: "nav.projects",
    icon: FolderKanban,
    href: "/projects",
  },
  { id: "skills", labelKey: "nav.skills", icon: Layers, href: "/skills" },
  {
    id: "experience",
    labelKey: "nav.experience",
    icon: Briefcase,
    href: "/experience",
  },
  {
    id: "education",
    labelKey: "nav.education",
    icon: GraduationCap,
    href: "/education",
  },
  { id: "contact", labelKey: "nav.contact", icon: Mail, href: "/contact" },
];

export function isNavItemActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
