"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/primitives/Button";
import { Input, Select, Textarea } from "@/components/primitives/FormField";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/data/company";
import { services } from "@/data/services";

interface FormValues {
  name: string;
  service: string;
  location: string;
  message: string;
}

interface FormErrors {
  name?: string;
  message?: string;
}

const serviceOptions = [
  ...services.map((s) => ({ value: s.title, label: s.title })),
  { value: "Lainnya / Konsultasi Umum", label: "Lainnya / Konsultasi Umum" },
];

export interface ConsultationFormProps {
  compact?: boolean;
}

export function ConsultationForm({ compact = false }: ConsultationFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    service: services[0].title,
    location: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [channel, setChannel] = useState<"whatsapp" | "email">("whatsapp");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [generatedUrl, setGeneratedUrl] = useState<string>("");

  function validate(data: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = "Masukkan nama Anda (minimal 2 karakter).";
    }
    if (data.message.trim().length < 10) {
      nextErrors.message =
        "Tuliskan ringkasan kebutuhan proyek (minimal 10 karakter) agar tim kami dapat merespons lebih tepat.";
    }
    return nextErrors;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    const composedMessage = [
      `Halo Triandi Kreasi Utama,`,
      `Nama: ${values.name.trim()}`,
      `Layanan: ${values.service}`,
      values.location.trim()
        ? `Lokasi proyek: ${values.location.trim()}`
        : null,
      `Kebutuhan: ${values.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    const targetUrl =
      channel === "whatsapp"
        ? buildWhatsAppUrl(composedMessage)
        : buildMailtoUrl(
            `Permintaan Konsultasi ${values.service} - ${values.name.trim()}`,
            composedMessage
          );

    setGeneratedUrl(targetUrl);

    window.setTimeout(() => {
      setStatus("success");
      if (channel === "whatsapp") {
        window.open(targetUrl, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = targetUrl;
      }
    }, 180);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-lg border border-line-subtle bg-surface-card p-5 shadow-sm transition-shadow duration-base hover:shadow-md sm:p-6"
    >
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "space-y-4"}>
        <Input
          id="consult-name"
          name="name"
          label="Nama Anda"
          placeholder="Contoh: Budi Santoso"
          required
          autoComplete="name"
          value={values.name}
          error={errors.name}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, name: e.target.value }));
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
        />

        <Select
          id="consult-service"
          name="service"
          label="Jenis Layanan"
          options={serviceOptions}
          value={values.service}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, service: e.target.value }))
          }
        />
      </div>

      <Input
        id="consult-location"
        name="location"
        label="Lokasi Proyek (Opsional)"
        placeholder="Contoh: Buahbatu, Bandung"
        value={values.location}
        onChange={(e) =>
          setValues((prev) => ({ ...prev, location: e.target.value }))
        }
      />

      <Textarea
        id="consult-message"
        name="message"
        label="Ringkasan Kebutuhan Proyek"
        placeholder="Ceritakan singkat rencana bangunan, renovasi, atau pekerjaan yang dibutuhkan."
        required
        rows={compact ? 3 : 4}
        value={values.message}
        error={errors.message}
        onChange={(e) => {
          setValues((prev) => ({ ...prev, message: e.target.value }));
          if (errors.message)
            setErrors((prev) => ({ ...prev, message: undefined }));
        }}
      />

      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-ink-primary">
          Kirim pesan melalui
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          {(
            [
              { id: "whatsapp", label: "WhatsApp (Cepat)" },
              { id: "email", label: "Email Resmi" },
            ] as const
          ).map((opt) => {
            const isActive = channel === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setChannel(opt.id)}
                aria-pressed={isActive}
                className={`relative min-h-[44px] overflow-hidden rounded-md border px-3 py-2 text-sm font-semibold transition-colors duration-fast ${
                  isActive
                    ? "border-brand-600 text-brand-800"
                    : "border-line-default bg-surface-card text-ink-secondary hover:border-brand-300 hover:bg-surface-subtle hover:text-brand-700"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="consult-channel-pill"
                    aria-hidden="true"
                    className="absolute inset-0 bg-brand-100"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <Button
        type="submit"
        size="lg"
        fullWidth
        isLoading={status === "submitting"}
      >
        {channel === "whatsapp"
          ? "Lanjutkan ke WhatsApp"
          : "Buka Draf Email"}
      </Button>

      <AnimatePresence mode="wait">
        {status === "error" && (
          <motion.div
            key="error"
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.22 } }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.14 } }}
            className="rounded-md border border-feedback-error-border bg-feedback-error-bg px-4 py-3 text-sm font-medium text-feedback-error-text"
          >
            Mohon lengkapi kolom yang ditandai sebelum mengirim pesan.
          </motion.div>
        )}

        {status === "success" && (
          <motion.div
            key="success"
            role="status"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.22 } }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.14 } }}
            className="rounded-md border border-feedback-success-border bg-feedback-success-bg px-4 py-3 text-sm text-feedback-success-text"
          >
            <p className="font-semibold">
              Draf pesan siap dikirim melalui{" "}
              {channel === "whatsapp" ? "WhatsApp" : "Email"}.
            </p>
            {generatedUrl && (
              <p className="mt-1">
                Jika jendela belum terbuka otomatis,{" "}
                <a
                  href={generatedUrl}
                  target={channel === "whatsapp" ? "_blank" : undefined}
                  rel={
                    channel === "whatsapp" ? "noopener noreferrer" : undefined
                  }
                  className="font-semibold underline underline-offset-2"
                >
                  klik di sini untuk membuka pesan
                </a>
                .
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
