"use client";

import emailjs from "@emailjs/browser";
import {
  CheckCircle,
  Clock,
  EnvelopeSimple,
  GithubLogo,
  Globe,
  LinkedinLogo,
  MapPin,
  PaperPlaneTilt,
  ShareNetwork,
  WarningCircle,
} from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";

import HeaderPageChild from "@/components/pages/page-header-child";
import { SectionCard } from "@/components/pages/section-card";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { Input } from "@/components/ui/input";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { EMAILJS_CONFIG } from "@/config/emailjs.config";
import { profile } from "@/constants/profile";
import { useTranslation } from "@/contexts/locale-context";
import { sendTelegramNotification } from "@/lib/telegram";
import { cn } from "@/lib/utils";

const emptyForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  projectType: "",
};

type ContactForm = typeof emptyForm;

async function sendEmail(form: ContactForm) {
  const { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY, TO_EMAIL } = EMAILJS_CONFIG;
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) return false;

  const res = await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: form.name,
      from_email: form.email,
      subject: form.subject,
      message: form.message,
      project_type: form.projectType || "Not specified",
      to_email: TO_EMAIL,
    },
    PUBLIC_KEY,
  );
  return res.status === 200;
}

async function saveToApi(form: ContactForm) {
  // The static export on GitHub Pages has no API routes.
  if (process.env.NEXT_PUBLIC_EXPORT === "true") return false;

  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  return res.ok;
}

/** Tries every channel. True only when at least one of them confirmed the message. */
async function deliverMessage(form: ContactForm) {
  const results = await Promise.allSettled([
    sendTelegramNotification(form),
    sendEmail(form),
    saveToApi(form),
  ]);
  return results.some((r) => r.status === "fulfilled" && r.value);
}

export default function ContactPage() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setFailed(false);

    const delivered = await deliverMessage(formData);

    setIsSubmitting(false);
    if (delivered) setSubmitted(true);
    else setFailed(true);
  }

  const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
    formData.subject || "Liên hệ công việc từ Portfolio",
  )}&body=${encodeURIComponent(
    `Họ và tên: ${formData.name}\nEmail: ${formData.email}\nLoại dự án: ${
      formData.projectType || "Chưa chọn"
    }\n\nNội dung:\n${formData.message}`,
  )}`;

  const contactInfo = [
    {
      icon: EnvelopeSimple,
      title: t("contactPage.info.email"),
      value: profile.email,
      link: `mailto:${profile.email}`,
      gradient: "from-blue-500/20 to-cyan-500/20 text-sky-500",
    },
    {
      icon: GithubLogo,
      title: t("contactPage.info.github"),
      value: "github.com/HoangHoan04",
      link: profile.github,
      gradient: "from-zinc-600/20 to-zinc-400/20 text-foreground",
    },
    {
      icon: LinkedinLogo,
      title: t("contactPage.info.linkedin"),
      value: "linkedin.com/in/hoanghoan04",
      link: profile.linkedin,
      gradient: "from-blue-600/20 to-blue-400/20 text-blue-500",
    },
    {
      icon: MapPin,
      title: t("contactPage.info.location"),
      value: `${t("contactPage.locationSection.city")}, ${t("contactPage.locationSection.country")}`,
      link: "#",
      gradient: "from-rose-500/20 to-pink-500/20 text-rose-400",
    },
  ];

  const projectTypeOptions = [
    { value: "erp", label: t("contactPage.form.projectOptions.erp") },
    { value: "webApp", label: t("contactPage.form.projectOptions.webApp") },
    {
      value: "mobileApp",
      label: t("contactPage.form.projectOptions.mobileApp"),
    },
    {
      value: "backendApi",
      label: t("contactPage.form.projectOptions.backendApi"),
    },
    {
      value: "fullstack",
      label: t("contactPage.form.projectOptions.fullstack"),
    },
    {
      value: "consultation",
      label: t("contactPage.form.projectOptions.consultation"),
    },
    { value: "other", label: t("contactPage.form.projectOptions.other") },
  ];

  return (
    <div className="px-4 md:px-6">
      <HeaderPageChild
        text={t("contactPage.title")}
        subtitle={t("contactPage.subtitle")}
      />
      <div className="h-full">
        <SpotlightCard className="h-full flex flex-col justify-between">
          <div>
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-foreground">
                <PaperPlaneTilt
                  className="size-5 text-primary-accent"
                  weight="duotone"
                />
                {t("contactPage.sendMessage")}
              </h2>
            </div>

            {failed && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 backdrop-blur-sm">
                <WarningCircle className="mt-0.5 size-5 shrink-0 text-red-600 dark:text-red-400" />
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-red-600 dark:text-red-400">
                    {t("contactPage.error.title")}
                  </h4>
                  <p className="mt-0.5 text-xs text-secondary-text">{t("contactPage.error.message")}</p>
                  <a
                    href={mailtoUrl}
                    className="mt-2 inline-block rounded-lg bg-red-500/20 px-3 py-1.5 text-xs font-bold text-red-700 dark:text-red-300 hover:bg-red-500/30"
                  >
                    {t("contactPage.error.openMail")}
                  </a>
                </div>
              </div>
            )}

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center justify-center">
                <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-linear-to-tr from-yellow-400 via-red-500 to-purple-600 p-0.5">
                  <div className="flex size-full items-center justify-center rounded-full bg-background">
                    <CheckCircle
                      className="size-8 text-emerald-400"
                      weight="fill"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                  {t("contactPage.success.title")}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-secondary-text">
                  {t("contactPage.success.message")}
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData(emptyForm);
                    }}
                    className="w-full sm:w-1/2 h-11 inline-flex items-center justify-center gap-2 rounded-xl border border-elevated-border bg-elevated/80 px-5 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-200 hover:bg-elevated hover:border-primary-accent/40 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xs"
                  >
                    <PaperPlaneTilt className="size-4" weight="bold" />
                    <span>{t("contactPage.success.sendAnother")}</span>
                  </button>

                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(
                      formData.subject || "Liên hệ công việc",
                    )}`}
                    className="w-full sm:w-1/2 h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:opacity-95 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <EnvelopeSimple className="size-4" weight="bold" />
                    <span>{t("contactPage.success.openMail")}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-secondary-text">
                      {t("contactPage.form.name")}
                    </label>
                    <Input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder={
                        t("contactPage.form.namePlaceholder") as string
                      }
                      className="border-elevated-border bg-elevated/40 text-sm text-foreground placeholder:text-secondary-text focus-visible:ring-primary-accent/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-secondary-text">
                      {t("contactPage.form.email")}
                    </label>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder={
                        t("contactPage.form.emailPlaceholder") as string
                      }
                      className="border-elevated-border bg-elevated/40 text-sm text-foreground placeholder:text-secondary-text focus-visible:ring-primary-accent/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <span
                      className="text-sm font-semibold text-secondary-text"
                    >
                      {t("contactPage.form.projectType")}
                    </span>
                    <Combobox
                      options={projectTypeOptions}
                      value={formData.projectType}
                      onChange={(val) =>
                        setFormData((prev) => ({ ...prev, projectType: val }))
                      }
                      placeholder={
                        t("contactPage.form.projectPlaceholder") as string
                      }
                      searchPlaceholder={t("contactPage.form.projectSearch")}
                      emptyText={t("contactPage.form.projectEmpty")}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-semibold text-secondary-text">
                      {t("contactPage.form.subject")}
                    </label>
                    <Input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder={
                        t("contactPage.form.subjectPlaceholder") as string
                      }
                      className="border-elevated-border bg-elevated/40 text-sm text-foreground placeholder:text-secondary-text focus-visible:ring-primary-accent/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-semibold text-secondary-text"
                  >
                    {t("contactPage.form.message")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder={
                      t("contactPage.form.messagePlaceholder") as string
                    }
                    className="w-full resize-none rounded-lg border border-elevated-border bg-elevated/40 px-3 py-2 text-sm text-foreground placeholder:text-secondary-text focus:outline-none focus:ring-2 focus:ring-primary-accent/30"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand font-bold text-white shadow-lg py-5 hover:opacity-90 transition-all cursor-pointer border-none"
                >
                  {isSubmitting
                    ? t("contactPage.form.sending")
                    : t("contactPage.form.send")}
                </Button>
              </form>
            )}
          </div>
        </SpotlightCard>
      </div>
      <div className="my-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <SpotlightCard delay={0.04} className="h-full">
          <h3 className="mb-5 flex items-center gap-2 font-bold tracking-tight text-foreground">
            <ShareNetwork className="size-5 text-primary-accent" weight="duotone" />
            {t("contactPage.info.title")}
          </h3>
          <div className="space-y-2.5">
            {contactInfo.map((info) => (
              <Link
                key={info.title as string}
                href={info.link}
                target={info.link.startsWith("http") ? "_blank" : undefined}
                className="group flex items-center gap-3.5 rounded-xl border border-elevated-border bg-elevated/20 p-3.5 transition-all hover:border-primary-accent/30 hover:bg-elevated/50"
              >
                <div
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br border border-white/5 shadow-inner",
                    info.gradient,
                  )}
                >
                  <info.icon className="size-5" weight="duotone" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wide text-secondary-text group-hover:text-primary-accent transition-colors">
                    {info.title}
                  </p>
                  <p className="truncate text-sm font-medium text-foreground mt-0.5">
                    {info.value}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard
          delay={0.08}
          className="h-full flex flex-col justify-between"
        >
          <div>
            <h3 className="mb-4 flex items-center gap-2 font-bold tracking-tight text-foreground">
              <Clock className="size-5 text-primary-accent" weight="duotone" />
              {t("contactPage.availability.title")}
            </h3>
            <dl className="space-y-2.5 text-xs font-medium">
              <div className="flex justify-between border-b border-elevated-border pb-2">
                <dt className="text-secondary-text">
                  {t("contactPage.availability.days")}
                </dt>
                <dd className="text-foreground tabular-nums">8:00 - 17:30</dd>
              </div>
              <div className="flex justify-between border-b border-elevated-border pb-2">
                <dt className="text-secondary-text">
                  {t("contactPage.availability.sat")}
                </dt>
                <dd className="text-foreground">{t("contactPage.availability.flexible")}</dd>
              </div>
              <div className="flex justify-between pb-1">
                <dt className="text-secondary-text">
                  {t("contactPage.availability.sun")}
                </dt>
                <dd className="text-secondary-text">
                  {t("contactPage.availability.off")}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-elevated-border pt-4">
            <span className="size-2 animate-pulse rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              {t("contactPage.availability.status")}
            </span>
          </div>
        </SpotlightCard>
      </div>

      <SectionCard className="relative overflow-hidden border border-elevated-border bg-elevated/40 py-10 text-center shadow-xl">
        <h2 className="relative z-10 mb-3 text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">
          {t("contactPage.locationSection.title")}
        </h2>
        <p className="relative z-10 mx-auto mb-8 max-w-xl text-sm leading-relaxed text-secondary-text">
          {t("contactPage.locationSection.desc")}
        </p>

        <div className="relative z-10 flex flex-wrap justify-center gap-12 sm:gap-16">
          <div className="group">
            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl border border-elevated-border bg-elevated/60 text-primary-accent shadow-inner group-hover:border-primary-accent/40 transition-colors">
              <MapPin className="size-5" weight="duotone" />
            </div>
            <p className="text-sm font-bold text-foreground">
              {t("contactPage.locationSection.city")}
            </p>
            <p className="text-xs font-semibold text-secondary-text mt-0.5">
              {t("contactPage.locationSection.country")}
            </p>
          </div>
          <div className="group">
            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl border border-elevated-border bg-elevated/60 text-cyan-400 shadow-inner group-hover:border-cyan-500/20 transition-colors">
              <Globe className="size-5" weight="duotone" />
            </div>
            <p className="text-sm font-bold text-foreground">{t("contactPage.locationSection.remote")}</p>
            <p className="text-xs font-semibold text-secondary-text mt-0.5">
              {t("contactPage.locationSection.worldwide")}
            </p>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
