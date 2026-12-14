"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";

import { submitDeletionRequest } from "@/app/account-deletion/actions";
import type {
  DeletionRequestField,
  DeletionRequestState,
} from "@/lib/account-deletion/types";

const initialState: DeletionRequestState = { status: "idle", message: "" };

function FieldError({
  field,
  state,
}: Readonly<{ field: DeletionRequestField; state: DeletionRequestState }>) {
  const message = state.fieldErrors?.[field];
  return message ? (
    <p id={`deletion-${field}-error`} className="mt-2 text-sm text-danger">
      {message}
    </p>
  ) : null;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-13 w-full items-center justify-center rounded-sm bg-accent px-6 py-3.5 text-sm font-bold text-page transition-colors duration-300 hover:bg-accent-highlight disabled:cursor-wait disabled:bg-accent/60"
    >
      {pending ? "Submitting…" : "Submit deletion request"}
    </button>
  );
}

export function DeletionRequestForm() {
  const [state, formAction] = useActionState(submitDeletionRequest, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state.status]);

  return (
    <div className="mt-8 rounded-md border border-divider/80 bg-page-secondary/30 p-5 sm:p-7">
      <h3 className="font-serif text-2xl font-medium text-copy sm:text-3xl">
        Request deletion on the web
      </h3>
      <p id="deletion-form-description" className="mt-3 text-sm leading-7 text-copy-muted">
        Submit the email used for your AJOracle account. This starts the
        request; AJOracle will securely verify account ownership before
        processing deletion. You do not need to reinstall the app.
      </p>
      <form
        ref={formRef}
        action={formAction}
        aria-describedby="deletion-form-description deletion-form-status"
        className="mt-6 space-y-5"
      >
        <div aria-hidden="true" className="absolute left-[-10000px] size-px overflow-hidden">
          <label htmlFor="deletion-website">Website</label>
          <input id="deletion-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div>
          <label className="contact-form-label" htmlFor="deletion-name">
            Account name <span aria-hidden="true" className="text-accent-highlight">*</span>
          </label>
          <input
            className="contact-form-control"
            id="deletion-name"
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
            aria-invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={state.fieldErrors?.name ? "deletion-name-error" : undefined}
          />
          <FieldError field="name" state={state} />
        </div>
        <div>
          <label className="contact-form-label" htmlFor="deletion-email">
            Account email <span aria-hidden="true" className="text-accent-highlight">*</span>
          </label>
          <input
            className="contact-form-control"
            id="deletion-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={state.fieldErrors?.email ? "deletion-email-error" : undefined}
          />
          <FieldError field="email" state={state} />
        </div>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-copy-muted">
            <input
              className="mt-1 size-4 accent-[var(--color-gold-highlight)]"
              type="checkbox"
              name="confirmation"
              value="confirmed"
              required
              aria-invalid={Boolean(state.fieldErrors?.confirmation)}
              aria-describedby={
                state.fieldErrors?.confirmation
                  ? "deletion-confirmation-error"
                  : undefined
              }
            />
            <span>I confirm that I am requesting deletion of my AJOracle account and associated personal data.</span>
          </label>
          <FieldError field="confirmation" state={state} />
        </div>
        <SubmitButton />
        <p
          id="deletion-form-status"
          role="status"
          aria-live="polite"
          className={`min-h-6 text-sm leading-6 ${
            state.status === "success"
              ? "text-positive"
              : state.status === "error"
                ? "text-danger"
                : "text-copy-muted"
          }`}
        >
          {state.message}
        </p>
      </form>
    </div>
  );
}
