"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Send } from "lucide-react";
import { Button, Input, Textarea, ToggleGroup } from "@neuctra/ui";
import Magnet from "@/app/components/reactbits/Magnet";

const chips = (labels) => labels.map((label) => ({ value: label, label }));

const PROJECT_TYPES = chips([
  "Website with CMS",
  "CRM, POS or ERP (Neuctra BMS)",
  "Online store",
  "SaaS or MVP",
  "Automation",
  "Not sure yet",
]);
const BUDGETS = chips(["Under $2.5k", "$2.5k to $10k", "$10k to $25k", "$25k+", "Not sure"]);
const TIMELINES = chips(["As soon as possible", "1 to 3 months", "3+ months", "Just exploring"]);

// ToggleGroup renders as one joined strip; these turn it into separate pill chips.
const CHIP_GROUP = "flex flex-wrap gap-2 overflow-visible! rounded-none! border-0!";
const CHIP =
  "h-9! rounded-full! border border-border px-3.5! text-[13px]! aria-pressed:border-primary aria-pressed:bg-primary/10! aria-pressed:text-foreground!";

const EMPTY = { name: "", email: "", types: [], budget: "", timeline: "", message: "" };

function Field({ label, hint, children }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-medium text-foreground">
        {label}
        {hint && <span className="ml-1.5 font-normal text-muted-foreground">{hint}</span>}
      </legend>
      {children}
    </fieldset>
  );
}

export default function ProjectForm() {
  const [values, setValues] = useState(EMPTY);
  const [loading, setLoading] = useState(false);

  const setField = (field, value) => setValues((current) => ({ ...current, [field]: value }));
  const fromEvent = (field) => (event) => setField(field, event.target.value);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    if (!values.name || !values.email || !values.message) {
      toast.error("Please add your name, email and a few lines about the project.");
      return;
    }

    const payload = new FormData();
    payload.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY);
    payload.append("subject", "Project inquiry from neuctra.com");
    payload.append("name", values.name);
    payload.append("email", values.email);
    payload.append("project_type", values.types.join(", "));
    payload.append("budget", values.budget);
    payload.append("timeline", values.timeline);
    payload.append("message", values.message);

    setLoading(true);
    const toastId = toast.loading("Sending...");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });
      const data = await response.json();
      toast.dismiss(toastId);
      if (data.success) {
        toast.success("Thanks. Your message is with us.");
        setValues(EMPTY);
      } else {
        toast.error(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      toast.dismiss(toastId);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Name"
          name="name"
          placeholder="Ayesha Khan"
          value={values.name}
          onChange={fromEvent("name")}
          required
          disabled={loading}
        />
        <Input
          label="Work email"
          name="email"
          type="email"
          placeholder="you@company.com"
          value={values.email}
          onChange={fromEvent("email")}
          required
          disabled={loading}
        />
      </div>

      <Field label="What do you need?" hint="Pick any">
        <ToggleGroup
          type="multiple"
          size="sm"
          options={PROJECT_TYPES}
          value={values.types}
          onChange={(value) => setField("types", value)}
          disabled={loading}
          className={CHIP_GROUP}
          itemClassName={CHIP}
        />
      </Field>

      <div className="grid gap-6 xl:grid-cols-2">
        <Field label="Rough budget" hint="Optional">
          <ToggleGroup
            type="single"
            size="sm"
            options={BUDGETS}
            value={values.budget}
            onChange={(value) => setField("budget", value)}
            disabled={loading}
            className={CHIP_GROUP}
          itemClassName={CHIP}
          />
        </Field>
        <Field label="Timeline" hint="Optional">
          <ToggleGroup
            type="single"
            size="sm"
            options={TIMELINES}
            value={values.timeline}
            onChange={(value) => setField("timeline", value)}
            disabled={loading}
            className={CHIP_GROUP}
          itemClassName={CHIP}
          />
        </Field>
      </div>

      <Textarea
        label="The problem"
        name="message"
        placeholder="Who is affected, what slows them down, and what a good result looks like."
        value={values.message}
        onChange={fromEvent("message")}
        minRows={4}
        maxRows={8}
        required
        disabled={loading}
        helperText="Please leave out passwords and payment details."
      />

      <Magnet padding={40} magnetStrength={6} maxOffset={6} wrapperClassName="w-full sm:w-auto sm:self-start">
        <Button
          type="submit"
          size="lg"
          loading={loading}
          loadingText="Sending..."
          iconAfter={<Send size={16} aria-hidden="true" />}
          className="w-full sm:w-auto"
        >
          Send project details
        </Button>
      </Magnet>
    </form>
  );
}
