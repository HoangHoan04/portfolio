"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AvatarImage } from "@/components/ui/image";
import { icons } from "@/constants/icons";
import { profile } from "@/constants/profile";
import { portfolioProjects } from "@/constants/projects-data";
import { useTranslation } from "@/contexts/locale-context";
import { cn, getAssetPath } from "@/lib/utils";

const socialLinks = [
  { label: "GitHub", href: profile.github, icon: icons.github, invert: true },
  { label: "LinkedIn", href: profile.linkedin, icon: icons.linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: icons.gmail },
];

function usePublicRepoCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/users/HoangHoan04", {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.public_repos === "number") setCount(data.public_repos);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return count;
}

function ProfileHeader() {
  const { t } = useTranslation();
  const repoCount = usePublicRepoCount();

  const stats = [
    { value: t("profile.yearsValue"), label: t("profile.yearsExp") },
    { value: portfolioProjects.length, label: t("profile.projects") },
    { value: repoCount ?? "–", label: t("profile.githubProjects") },
  ];

  return (
    <section className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-4 px-4 pb-4 md:gap-x-16 md:px-0 lg:gap-x-24">
      <div className="size-24 rounded-full bg-linear-to-tr from-yellow-400 via-red-500 to-purple-600 p-0.75 md:row-span-3 md:size-52">
        <div className="size-full rounded-full bg-background p-0.75">
          <AvatarImage
            src={profile.avatar}
            alt={t("about.personalInfo.fullNameValue")}
            width={200}
            height={200}
            priority
            containerClassName="size-full! rounded-full"
            className="rounded-full object-cover"
            fallback={profile.username[0]}
          />
        </div>
      </div>

      <dl className="flex justify-between gap-3 text-center md:order-2 md:col-start-2 md:justify-start md:gap-8 md:text-left">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-1 flex-col-reverse justify-end md:flex-none md:flex-row-reverse md:items-baseline md:gap-1.5"
          >
            <dt className="text-xs leading-tight text-secondary-text md:text-sm">
              {stat.label}
            </dt>
            <dd className="text-lg font-bold">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 md:order-1 md:col-span-1 md:col-start-2">
        <h1 className="text-xl font-bold tracking-tight md:text-2xl">
          {t("about.personalInfo.fullNameValue")}
        </h1>
        <Badge>{t("profile.jobTitle")}</Badge>
      </div>

      <div className="col-span-2 flex flex-col gap-4 md:order-3 md:col-span-1 md:col-start-2">
        <p className="text-sm leading-relaxed md:text-base">
          {t("profile.bio")}
        </p>
        <div className="flex flex-wrap gap-2.5">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-elevated-border bg-elevated px-3.5 text-sm font-semibold transition-colors hover:border-primary-accent/50"
            >
              <Image
                src={link.icon}
                alt=""
                width={16}
                height={16}
                className={cn("object-contain", link.invert && "dark:invert")}
              />
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="order-4 col-span-2 flex gap-3 md:pt-4">
        <Button
          asChild
          className="flex-1 bg-brand font-semibold text-white hover:opacity-90"
        >
          <a
            href={getAssetPath("/files/CV___Hoang_Hoan.pdf")}
            download="Hoang-Dinh-Hoan-CV.pdf"
          >
            {t("common.downloadCv")}
          </a>
        </Button>
        <Button
          asChild
          variant="outline"
          className="flex-1 border-elevated-border font-semibold"
        >
          <Link href="/contact">{t("common.contact")}</Link>
        </Button>
      </div>
    </section>
  );
}

export { ProfileHeader };
