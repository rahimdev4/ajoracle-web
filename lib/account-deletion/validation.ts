import type {
  DeletionRequest,
  DeletionRequestField,
} from "@/lib/account-deletion/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readText(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" ? value : "";
}

type ValidationResult =
  | Readonly<{ success: true; data: DeletionRequest; honeypot: string }>
  | Readonly<{
      success: false;
      fieldErrors: Partial<Record<DeletionRequestField, string>>;
      honeypot: string;
    }>;

export function validateDeletionRequest(formData: FormData): ValidationResult {
  const name = readText(formData, "name").trim().replace(/\s+/g, " ");
  const email = readText(formData, "email").trim().toLowerCase();
  const confirmation = readText(formData, "confirmation");
  const honeypot = readText(formData, "website").trim();
  const fieldErrors: Partial<Record<DeletionRequestField, string>> = {};

  if (name.length > 100) {
    fieldErrors.name = "Account name must be 100 characters or fewer.";
  }
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Enter a valid account email address.";
  }
  if (confirmation !== "confirmed") {
    fieldErrors.confirmation = "Confirm that you are requesting account deletion.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors, honeypot };
  }
  return {
    success: true,
    data: { name: name || undefined, email },
    honeypot,
  };
}
