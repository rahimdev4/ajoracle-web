"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";

import { consumeContactRateLimit } from "@/lib/contact/rate-limit";
import { deliverDeletionRequest } from "@/lib/contact/delivery";
import type { DeletionRequestState } from "@/lib/account-deletion/types";
import { validateDeletionRequest } from "@/lib/account-deletion/validation";

export async function submitDeletionRequest(
  _previousState: DeletionRequestState,
  formData: FormData,
): Promise<DeletionRequestState> {
  const requestHeaders = await headers();
  const address = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim();
  const userAgent = requestHeaders.get("user-agent") ?? "unknown";
  const requestKey = createHash("sha256")
    .update(`account-deletion:${address ?? "unknown"}:${userAgent}`)
    .digest("hex");

  if (!consumeContactRateLimit(requestKey)) {
    return {
      status: "error",
      message: "Too many requests were submitted. Please try again later.",
    };
  }

  const validation = validateDeletionRequest(formData);
  if (validation.honeypot) {
    return {
      status: "error",
      message: "We could not submit your request. Please try again.",
    };
  }
  if (!validation.success) {
    return {
      status: "error",
      message: "Review the highlighted fields and try again.",
      fieldErrors: validation.fieldErrors,
    };
  }

  const result = await deliverDeletionRequest(validation.data);
  if (!result.accepted) {
    return {
      status: "error",
      message:
        "We could not submit your request right now. Please try again later or contact support@ajoracle.com.",
    };
  }

  return {
    status: "success",
    message:
      "Your request was received. AJOracle will contact the account email to verify ownership before deletion is processed.",
  };
}
