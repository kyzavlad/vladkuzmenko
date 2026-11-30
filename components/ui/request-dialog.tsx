"use client";

import { useId, useState, type ReactElement } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LeadDeliveryError } from "@/components/ui/lead-delivery-error";
import { Loader2, CheckCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { createLeadSubmitter } from "@/lib/site";
import { track } from "@/lib/analytics";
import { useI18n } from "@/components/i18n-provider";

export type RequestField = {
  id: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  placeholder?: string;
  options?: string[];
  required?: boolean;
  defaultValue?: string;
};

interface RequestDialogProps {
  intent: string;
  title: string;
  description?: string;
  submitLabel?: string;
  successTitle?: string;
  successMessage?: string;
  /** Sent as a hidden field for attribution (which button opened the form). */
  buttonLabel?: string;
  /** Override the field set entirely (advanced). Otherwise the universal set is used. */
  fields?: RequestField[];
  /** Universal-form toggles (ignored when `fields` is provided). */
  showBuildType?: boolean;
  /** Compact universal form: name + optional email + required Telegram/phone + message only
   *  (hides company & website). Opt-in; default behavior is unchanged. */
  compact?: boolean;
  /** Compact portfolio requests can use a valid email in place of Telegram or phone. */
  allowEmailOnly?: boolean;
  /** Index into the localized build-options list to pre-select. */
  presetBuildIndex?: number;
  helpLabel?: string;
  helpPlaceholder?: string;
  helpRequired?: boolean;
  /** Extra hidden context sent with the lead (e.g. product, project, offer). */
  context?: Record<string, string | number>;
  children: ReactElement;
  className?: string;
}

export function RequestDialog({
  intent,
  title,
  description,
  submitLabel,
  successTitle,
  successMessage,
  buttonLabel,
  fields,
  showBuildType = true,
  compact = false,
  allowEmailOnly = false,
  presetBuildIndex,
  helpLabel,
  helpPlaceholder,
  helpRequired = true,
  context,
  children,
  className,
}: RequestDialogProps) {
  const { lang, t } = useI18n();
  const f = t.form;
  const formId = useId();
  const flexibleContact = compact && allowEmailOnly && !fields;

  const effectiveFields: RequestField[] =
    fields ??
    (() => {
      const list: RequestField[] = [
        { id: "name", label: f.name, required: true, placeholder: f.namePh },
        { id: "email", label: f.email, type: "email", required: !compact, placeholder: f.emailPh },
        { id: "phone", label: f.phone, type: "tel", required: compact && !flexibleContact, placeholder: f.phonePh },
      ];
      // Compact mode: contact + description only (no company/website).
      if (!compact) {
        list.push({ id: "company", label: f.company, placeholder: f.companyPh });
        list.push({ id: "website", label: f.website, placeholder: f.websitePh });
      }
      if (showBuildType) {
        list.push({
          id: "buildType",
          label: f.buildTypeLabel,
          type: "select",
          options: f.buildOptions,
          defaultValue:
            presetBuildIndex != null ? f.buildOptions[presetBuildIndex] : undefined,
        });
      }
      list.push({
        id: "message",
        label: helpLabel ?? f.helpLabel,
        type: "textarea",
        required: helpRequired,
        placeholder: helpPlaceholder ?? f.helpPh,
      });
      return list;
    })();

  const seed = () => {
    const o: Record<string, string> = {};
    effectiveFields.forEach((field) => {
      if (field.defaultValue) o[field.id] = field.defaultValue;
    });
    return o;
  };

  const [open, setOpen] = useState(false);
  const [sendLead] = useState(createLeadSubmitter);
  const [data, setData] = useState<Record<string, string>>(seed);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<"validation" | "delivery" | null>(null);

  const set = (id: string, v: string) => setData((p) => ({ ...p, [id]: v }));
  const requiredFieldsFilled = effectiveFields.every(
    (field) => !field.required || (data[field.id] && data[field.id].trim() !== "")
  );
  const hasContact = Boolean(data.phone?.trim()) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email?.trim() ?? "");
  const valid = requiredFieldsFilled && (!flexibleContact || hasContact);

  const reset = () => {
    setData(seed());
    setSubmitting(false);
    setDone(false);
    setError(null);
  };

  const onOpenChange = (o: boolean) => {
    setOpen(o);
    if (o) track("form_open", { intent, ...(buttonLabel ? { buttonLabel } : {}) });
    if (!o) setTimeout(reset, 300);
  };

  const submit = async () => {
    if (submitting) return;
    if (!valid) {
      setError("validation");
      return;
    }
    setSubmitting(true);
    setError(null);
    const ok = await sendLead({
      intent,
      language: lang,
      ...(buttonLabel ? { buttonLabel } : {}),
      ...(context || {}),
      ...data,
    });
    setSubmitting(false);
    if (ok) {
      setDone(true);
      track("form_submit", { intent, ...(buttonLabel ? { buttonLabel } : {}) });
    } else setError("delivery");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <div className={cn("cursor-pointer", className)}>
        <DialogTrigger asChild>{children}</DialogTrigger>
      </div>

      <DialogContent className="bg-black text-white border-amber-400/20 p-0 max-w-[560px] max-h-[90vh] overflow-y-auto">
        {done ? (
          <div className="p-8 text-center">
            <DialogHeader>
              <DialogTitle className="sr-only">{successTitle ?? f.successTitle}</DialogTitle>
            </DialogHeader>
            <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/15 text-amber-400">
              <CheckCircle className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{successTitle ?? f.successTitle}</h3>
            <p className="text-gray-400">{successMessage ?? f.successMsg}</p>
            <Button className="mt-6 premium-button" onClick={() => onOpenChange(false)}>
              {f.close}
            </Button>
          </div>
        ) : (
          <div className="p-8">
            <DialogHeader>
              <DialogTitle className="text-xl">{title}</DialogTitle>
            </DialogHeader>
            {description && <p className="text-sm text-gray-400 mt-2">{description}</p>}

            <div className="space-y-4 mt-6">
              {flexibleContact && <p className="text-sm text-gray-400">{f.contactEither}</p>}
              {effectiveFields.map((field) => (
                <div key={field.id} className="space-y-1.5">
                  <label htmlFor={`${formId}-${field.id}`} className="text-sm font-medium text-gray-200">
                    {field.label}
                    {field.required && <span className="text-amber-400 ml-1">*</span>}
                  </label>
                  {field.type === "textarea" ? (
                    <Textarea
                      id={`${formId}-${field.id}`}
                      value={data[field.id] || ""}
                      placeholder={field.placeholder}
                      onChange={(e) => set(field.id, e.target.value)}
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    />
                  ) : field.type === "select" ? (
                    <select
                      id={`${formId}-${field.id}`}
                      value={data[field.id] || ""}
                      onChange={(e) => set(field.id, e.target.value)}
                      className="w-full rounded-md bg-white/5 border border-white/10 px-3 py-2 text-sm text-white"
                    >
                      <option value="" className="bg-black">
                        {f.select}
                      </option>
                      {field.options?.map((o) => (
                        <option key={o} value={o} className="bg-black">
                          {o}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      id={`${formId}-${field.id}`}
                      type={field.type || "text"}
                      value={data[field.id] || ""}
                      placeholder={field.placeholder}
                      onChange={(e) => set(field.id, e.target.value)}
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    />
                  )}
                </div>
              ))}

              {error === "delivery" && (
                <LeadDeliveryError fields={effectiveFields.map(({ id, label }) => ({ label, value: data[id] }))} />
              )}
              {error === "validation" && <p role="alert" className="text-sm text-red-400">{f.errorRequired}</p>}

              <Button
                onClick={submit}
                disabled={submitting || !valid}
                className="w-full premium-button h-11 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {f.sending}
                  </>
                ) : (
                  <>
                    {submitLabel ?? f.submit}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
              <p className="text-[11px] text-gray-500 text-center">{f.noSpam}</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
