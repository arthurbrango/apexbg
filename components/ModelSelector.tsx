"use client";

import { useMemo, useState } from "react";
import { TrackedLink } from "@/components/TrackedLink";
import { trackEvent } from "@/lib/analytics";

const questions = [
  { key: "experience", label: "Experience", options: ["Service & operations", "Sales & relationships", "Specialist / technical"] },
  { key: "sales", label: "Sales comfort", options: ["Ready to learn", "Comfortable", "Highly experienced"] },
  { key: "involvement", label: "Desired involvement", options: ["Hands-on builder", "Owner-operator", "Team-led over time"] },
  { key: "investment", label: "Investment", options: ["$10k-$30k", "$30k-$60k", "$60k-$100k"] },
  { key: "growth", label: "Growth goal", options: ["Focused company", "Broader platform", "Scale-oriented"] },
] as const;

export function ModelSelector({ compact = false }: { compact?: boolean }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const completed = Object.keys(answers).length;
  const profile = useMemo(() => Object.values(answers).join(" � "), [answers]);

  return (
    <div className={`model-selector${compact ? " model-selector--compact" : ""}`}>
      <div className="selector-progress">
        <span>Fit profile</span>
        <span>{completed} / {questions.length}</span>
        <div><i style={{ width: `${(completed / questions.length) * 100}%` }} /></div>
      </div>
      <div className="selector-questions">
        {questions.map((question, questionIndex) => (
          <fieldset key={question.key}>
            <legend><span>0{questionIndex + 1}</span>{question.label}</legend>
            <div className="selector-options">
              {question.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={answers[question.key] === option ? "is-selected" : ""}
                  aria-pressed={answers[question.key] === option}
                  onClick={() => {
                    setAnswers((current) => ({ ...current, [question.key]: option }));
                    trackEvent("business_model_interest", { factor: question.key, selection: option });
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="selector-result" aria-live="polite">
        <div>
          <p className="eyebrow">YOUR WORKING PROFILE</p>
          <p>{completed === 0 ? "Choose a few factors to shape your qualification conversation." : profile}</p>
        </div>
        <TrackedLink
          className="text-link"
          href={`/apply${profile ? `?profile=${encodeURIComponent(profile)}` : ""}`}
          eventName="primary_cta_click"
          eventData={{ location: "model_selector", factors_completed: completed }}
        >
          Find Your Best-Fit Model <span aria-hidden="true">&#8599;</span>
        </TrackedLink>
      </div>
      <p className="selector-note">This exploration does not make a recommendation. Final model selection happens during qualification and discovery.</p>
    </div>
  );
}
