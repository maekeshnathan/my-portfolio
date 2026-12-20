"use client";

import React, { useEffect } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { IconClose } from "./Icons";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-8 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title || t.modal.defaultAriaLabel}
    >
      <div
        className="relative w-full max-w-3xl max-h-[88vh] bg-white text-[#333333] shadow-2xl overflow-hidden flex flex-col animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.closeAriaLabel}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center border border-[#333333]/20 bg-white text-[#333333] hover:bg-[#333333] hover:text-white transition-colors cursor-pointer"
        >
          <IconClose className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-10 cavani-scroll">{children}</div>
      </div>
    </div>
  );
}
