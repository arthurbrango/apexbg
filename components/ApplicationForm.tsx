"use client";

import { useRef, useState } from "react";
import { applicationHelpOptions, applicationInvestmentOptions } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  country: string;
  currentOccupation: string;
  professionalBackground: string;
  previousBusinessOwnership: string;
  salesExperience: string;
  preferredBusinessType: string;
  investment: string;
  launchTimeframe: string;
  hoursPerWeek: string;
  mainReason: string;
  referralSource: string;
  consent: boolean;
  companyWebsite: string;
};

const steps = [
  { title: "About you", description: "Start with the details we need to know who you are.", fields: ["fullName", "email", "phone", "city", "state", "country"] },
  { title: "Your experience", description: "Help us understand the professional judgment and business exposure you bring.", fields: ["currentOccupation", "professionalBackground", "previousBusinessOwnership", "salesExperience"] },
  { title: "Your fit", description: "Define the operating profile and investment path you are prepared to consider.", fields: ["preferredBusinessType", "investment", "launchTimeframe", "hoursPerWeek"] },
  { title: "Your intent", description: "Tell us why ownership matters now and where you want the most support.", fields: ["mainReason", "referralSource", "consent"] },
] as const;

const initialData: FormData = {
  fullName: "", email: "", phone: "", city: "", state: "", country: "",
  currentOccupation: "", professionalBackground: "", previousBusinessOwnership: "", salesExperience: "",
  preferredBusinessType: "", investment: "", launchTimeframe: "", hoursPerWeek: "",
  mainReason: "", referralSource: "", consent: false, companyWebsite: "",
};

type ApplicationFormProps = { initialProfile?: string; initialTier?: string };

export function ApplicationForm({ initialProfile = "", initialTier = "" }: ApplicationFormProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>({ ...initialData, preferredBusinessType: initialProfile, investment: initialTier });
  const [helpWith, setHelpWith] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error" | "success">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const started = useRef(false);
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

  function markStarted() {
    if (!started.current) {
      started.current = true;
      trackEvent("application_started", { entry_step: step + 1 });
    }
  }

  function updateField(name: keyof FormData, value: string | boolean) {
    setData((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function validateCurrentStep() {
    const nextErrors: Record<string, string> = {};
    for (const field of steps[step].fields) {
      const value = data[field as keyof FormData];
      if (typeof value === "boolean" ? !value : !value.trim()) nextErrors[field] = "This field is required.";
    }
    if (step === 0 && data.email && !/^\S+@\S+\.\S+$/.test(data.email)) nextErrors.email = "Enter a valid email address.";
    if (step === 3 && helpWith.length === 0) nextErrors.helpWith = "Choose at least one area of support.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return false;
    }
    return true;
  }

  function nextStep() {
    if (!validateCurrentStep()) return;
    trackEvent("application_step_completed", { step: step + 1, step_name: steps[step].title });
    setStep((current) => Math.min(current + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submitApplication(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateCurrentStep()) return;
    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, helpWith }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Your application could not be delivered. Please try again later.");
      setStatus("success");
      trackEvent("application_step_completed", { step: 4, step_name: steps[3].title });
      trackEvent("application_submitted", { investment: data.investment, timeframe: data.launchTimeframe });
    } catch (error) {
      setStatus("error");
      setStatusMessage(error instanceof Error ? error.message : "Your application could not be delivered. Please try again later.");
    }
  }

  if (status === "success") {
    return (
      <div className="success-panel" role="status">
        <p className="eyebrow">APPLICATION DELIVERED</p>
        <h2>Thank You,<br />{data.fullName.split(" ")[0]}.</h2>
        <p>Your qualification application was delivered successfully. The next step is a fit review before the team reaches out using the contact information you provided.</p>
        {bookingUrl ? <a className="button" href={bookingUrl} onClick={() => trackEvent("call_booking_click", { location: "application_success" })}>Book a Conversation <span aria-hidden="true">&#8599;</span></a> : null}
      </div>
    );
  }

  const inputProps = (name: keyof FormData) => ({
    id: name,
    name,
    value: typeof data[name] === "string" ? data[name] as string : "",
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => updateField(name, event.target.value),
  });

  return (
    <form noValidate onSubmit={submitApplication} onFocus={markStarted}>
      <div className="form-progress" aria-label={`Application step ${step + 1} of ${steps.length}`}>
        <span>Step {step + 1} of {steps.length}</span><span>{steps[step].title}</span>
        <div><i style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
      </div>
      <div className="form-step-heading"><h2>{steps[step].title}</h2><p>{steps[step].description}</p></div>

      {step === 0 ? <div className="field-grid">
        <Field label="Full name" required error={errors.fullName}><input autoComplete="name" {...inputProps("fullName")} /></Field>
        <Field label="Email" required error={errors.email}><input type="email" autoComplete="email" {...inputProps("email")} /></Field>
        <Field label="Phone" required error={errors.phone}><input type="tel" autoComplete="tel" {...inputProps("phone")} /></Field>
        <Field label="City" required error={errors.city}><input autoComplete="address-level2" {...inputProps("city")} /></Field>
        <Field label="State / region" required error={errors.state}><input autoComplete="address-level1" {...inputProps("state")} /></Field>
        <Field label="Country" required error={errors.country}><input autoComplete="country-name" {...inputProps("country")} /></Field>
      </div> : null}

      {step === 1 ? <div className="field-grid">
        <Field label="Current occupation" required error={errors.currentOccupation}><input autoComplete="organization-title" {...inputProps("currentOccupation")} /></Field>
        <Field label="Previous business ownership" required error={errors.previousBusinessOwnership}><select {...inputProps("previousBusinessOwnership")}><option value="">Select one</option><option>No previous ownership</option><option>Owned a business previously</option><option>Currently own a business</option><option>Side business / freelance experience</option></select></Field>
        <Field wide label="Professional background" required error={errors.professionalBackground}><textarea rows={5} placeholder="Summarize your experience, industry, responsibilities, and transferable strengths." {...inputProps("professionalBackground")} /></Field>
        <Field wide label="Sales experience" required error={errors.salesExperience}><select {...inputProps("salesExperience")}><option value="">Select one</option><option>No formal sales experience</option><option>Some client or relationship experience</option><option>Regular B2B sales experience</option><option>Advanced sales leadership experience</option></select></Field>
      </div> : null}

      {step === 2 ? <div className="field-grid">
        <Field wide label="Preferred business type, if known" required error={errors.preferredBusinessType}><textarea rows={3} placeholder="Share a model, industry, or working profile-or write `open to guidance'." {...inputProps("preferredBusinessType")} /></Field>
        <div className="field field--wide"><span className="choice-label">Available investment <span aria-hidden="true">*</span></span><div className="radio-grid">{applicationInvestmentOptions.map((option) => <div className="radio-card" key={option}><input id={`investment-${option}`} type="radio" name="investment" value={option} checked={data.investment === option} onChange={() => updateField("investment", option)} /><label htmlFor={`investment-${option}`}>{option}</label></div>)}</div>{errors.investment ? <p className="field-error" id="investment-error">{errors.investment}</p> : null}</div>
        <Field label="Desired launch timeframe" required error={errors.launchTimeframe}><select {...inputProps("launchTimeframe")}><option value="">Select one</option><option>Within 3 months</option><option>3-6 months</option><option>6-12 months</option><option>Exploring for later</option></select></Field>
        <Field label="Hours available per week" required error={errors.hoursPerWeek}><select {...inputProps("hoursPerWeek")}><option value="">Select one</option><option>5-10 hours</option><option>10-20 hours</option><option>20-30 hours</option><option>30+ hours</option></select></Field>
      </div> : null}

      {step === 3 ? <div className="field-grid">
        <Field wide label="Main reason for pursuing ownership" required error={errors.mainReason}><textarea rows={5} placeholder="What is changing, and what do you want ownership to make possible?" {...inputProps("mainReason")} /></Field>
        <div className="field field--wide"><span className="choice-label">What do you want Background Startup to help with? <span aria-hidden="true">*</span></span><div className="checkbox-grid">{applicationHelpOptions.map((option) => <div className="check-card" key={option}><input id={`help-${option}`} type="checkbox" checked={helpWith.includes(option)} onChange={() => { setHelpWith((current) => current.includes(option) ? current.filter((item) => item !== option) : [...current, option]); setErrors((current) => ({ ...current, helpWith: "" })); }} /><label htmlFor={`help-${option}`}>{option}</label></div>)}</div>{errors.helpWith ? <p className="field-error" id="helpWith-error">{errors.helpWith}</p> : null}</div>
        <Field wide label="How did you hear about us?" required error={errors.referralSource}><input {...inputProps("referralSource")} /></Field>
        <div className="field field--wide"><label className="consent-field"><input type="checkbox" checked={data.consent} onChange={(event) => updateField("consent", event.target.checked)} aria-invalid={Boolean(errors.consent)} /><span>I consent to Background Startup using the information I submit to evaluate my application and contact me about this request. <span aria-hidden="true">*</span></span></label>{errors.consent ? <p className="field-error" id="consent-error">{errors.consent}</p> : null}</div>
      </div> : null}

      <div className="honeypot" aria-hidden="true"><label htmlFor="companyWebsite">Company website</label><input id="companyWebsite" name="companyWebsite" value={data.companyWebsite} onChange={(event) => updateField("companyWebsite", event.target.value)} tabIndex={-1} autoComplete="off" /></div>

      {status === "error" ? <div className="form-status form-status--error" role="alert">{statusMessage}</div> : null}
      <div className="form-actions">
        {step > 0 ? <button className="form-back" type="button" onClick={() => { setErrors({}); setStep((current) => current - 1); }}>&larr; Back</button> : <span />}
        {step < steps.length - 1 ? <button className="button" type="button" onClick={nextStep}>Continue <span aria-hidden="true">&rarr;</span></button> : <button className="button" type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Delivering..." : "Submit Application"} <span aria-hidden="true">&#8599;</span></button>}
      </div>
    </form>
  );
}

function Field({ label, required, error, wide = false, children }: { label: string; required?: boolean; error?: string; wide?: boolean; children: React.ReactNode }) {
  const child = children as React.ReactElement<{ id?: string }>;
  const id = child.props.id || "field";
  return <div className={`field${wide ? " field--wide" : ""}`}><label htmlFor={id}>{label} {required ? <span aria-hidden="true">*</span> : null}</label>{children}{error ? <p className="field-error" id={`${id}-error`}>{error}</p> : null}</div>;
}
