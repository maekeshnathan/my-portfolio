"use client";

import React, { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { IconCheck, IconLocation, IconMail, IconPhone } from "./Icons";
import SectionTitle from "./SectionTitle";

export default function ContactSection() {
  const { t, content } = useLanguage();
  const profile = content.profile;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [hasError, setHasError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setHasError(true);
      return;
    }
    setHasError(false);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `${t.contact.mailSubjectPrefix} ${name || t.contact.mailVisitorFallback}`
  )}&body=${encodeURIComponent(
    `${t.contact.mailBodyNameLabel}: ${name}\n${t.contact.mailBodyEmailLabel}: ${email}\n\n${message}`
  )}`;

  return (
    <section className="py-12 sm:py-16 px-6 sm:px-12 lg:px-16">
      <SectionTitle title={t.contact.title} subtitle={t.contact.subtitle} />

      {/* Cavani 3-Card Contact Info Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-stretch mb-8">
        <div className="bg-white border border-black/[0.06] p-6 text-center flex flex-col items-center justify-center h-full">
          <div className="w-10 h-10 bg-[#F6FBFF] border border-black/[0.08] flex items-center justify-center text-[#333333] mb-3 shrink-0">
            <IconLocation className="w-4 h-4" />
          </div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-1">
            {t.contact.locationLabel}
          </h3>
          <p className="text-sm text-[#7D7789] leading-snug">{profile.location}</p>
        </div>

        <a
          href={`mailto:${profile.email}`}
          className="bg-white border border-black/[0.06] p-6 text-center flex flex-col items-center justify-center h-full hover:border-[#333333] transition-colors"
        >
          <div className="w-10 h-10 bg-[#F6FBFF] border border-black/[0.08] flex items-center justify-center text-[#333333] mb-3 shrink-0">
            <IconMail className="w-4 h-4" />
          </div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-1">
            {t.contact.emailLabel}
          </h3>
          <p className="text-sm text-[#7D7789] leading-snug break-all">
            {profile.email}
          </p>
        </a>

        <a
          href={`tel:${profile.phone}`}
          className="bg-white border border-black/[0.06] p-6 text-center flex flex-col items-center justify-center h-full hover:border-[#333333] transition-colors"
        >
          <div className="w-10 h-10 bg-[#F6FBFF] border border-black/[0.08] flex items-center justify-center text-[#333333] mb-3 shrink-0">
            <IconPhone className="w-4 h-4" />
          </div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-1">
            {t.contact.phoneLabel}
          </h3>
          <p className="text-sm text-[#7D7789] leading-snug">{profile.phone}</p>
        </a>
      </div>

      {/* Contact Form + Global Availability Card */}
      <div className="space-y-6">
        <div className="bg-white border border-black/[0.06] p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 space-y-4">
              <div className="w-12 h-12 bg-[#333333] text-white flex items-center justify-center">
                <IconCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#333333]">
                {t.contact.submittedTitle}
              </h3>
              <p className="text-sm text-[#7D7789] leading-relaxed">
                {t.contact.submittedThankYou}{" "}
                <span className="font-semibold text-[#333333]">{name}</span>
                {t.contact.submittedBodyAfterName}
                <a href={`mailto:${profile.email}`} className="underline text-[#333333]">
                  {profile.email}
                </a>
                .
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-block bg-[#333333] text-white border-2 border-[#333333] px-6 py-2.5 text-sm font-heading font-medium hover:bg-transparent hover:text-[#333333] transition-colors"
                >
                  {t.contact.openEmailClient}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="px-6 py-2.5 text-sm font-heading font-medium border border-black/20 text-[#333333] hover:bg-[#F6FBFF] transition-colors cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {hasError && (
                <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 px-3 py-2">
                  {t.contact.validationError}
                </p>
              )}

              <div>
                <label htmlFor="contact-name" className="sr-only">
                  {t.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder={t.contact.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F6FBFF] border border-black/[0.08] px-4 py-3.5 text-sm text-[#333333] placeholder:text-[#7D7789] focus:outline-none focus:border-[#333333] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  {t.contact.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder={t.contact.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F6FBFF] border border-black/[0.08] px-4 py-3.5 text-sm text-[#333333] placeholder:text-[#7D7789] focus:outline-none focus:border-[#333333] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder={t.contact.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#F6FBFF] border border-black/[0.08] px-4 py-3.5 text-sm text-[#333333] placeholder:text-[#7D7789] focus:outline-none focus:border-[#333333] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-[#333333] text-white border-2 border-[#333333] px-8 py-3.5 text-sm font-heading font-medium hover:bg-transparent hover:text-[#333333] transition-all duration-300 cursor-pointer"
              >
                {t.contact.sendButton}
              </button>
            </form>
          )}
        </div>

        <div className="bg-white border border-black/[0.06] p-6 sm:p-8 space-y-6">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-[#333333] text-white text-[11px] font-heading font-semibold uppercase tracking-[0.14em] whitespace-nowrap mb-3">
              {t.contact.mobilityBadge}
            </span>
            <h3 className="font-heading text-lg sm:text-xl font-semibold text-[#333333]">
              {t.contact.mobilityTitle}
            </h3>
            <p className="mt-2 text-sm text-[#7D7789] leading-relaxed">
              {t.contact.mobilityDescriptionBeforeVisa}
              <span className="font-semibold text-[#333333]">{profile.visaStatus}</span>.
            </p>
          </div>

          <div className="pt-5 border-t border-black/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#333333] mb-1">
                {t.contact.baseHubsLabel}
              </p>
              <p className="text-sm text-[#7D7789] leading-snug">
                {t.contact.baseHubsValue}
              </p>
            </div>
            <div>
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#333333] mb-1">
                {t.contact.languagesLabel}
              </p>
              <p className="text-sm text-[#7D7789] leading-snug">
                {t.contact.languagesValue}
              </p>
            </div>
            <div>
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#333333] mb-1">
                {t.contact.certificationsLabel}
              </p>
              <p className="text-sm text-[#7D7789] leading-snug">
                {t.contact.certificationsValue}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
