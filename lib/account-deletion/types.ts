export type DeletionRequestField = "name" | "email" | "confirmation";

export type DeletionRequestState = Readonly<{
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<DeletionRequestField, string>>;
}>;

export type DeletionRequest = Readonly<{
  name?: string;
  email: string;
}>;
