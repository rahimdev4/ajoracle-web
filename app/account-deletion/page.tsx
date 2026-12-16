import type { Metadata } from "next";

import { DeletionRequestForm } from "@/components/legal/deletion-request-form";
import { LegalPage, LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Account Deletion | AJOracle",
  description: "How to delete an AJOracle account and associated personal data.",
  alternates: { canonical: "/account-deletion" },
};

export default function AccountDeletionPage() {
  return (
    <LegalPage
      eyebrow="Account support"
      title="Account Deletion"
      summary="Delete your AJOracle account in the app or start a verified deletion request here without reinstalling the app."
    >
      <LegalSection title="Delete in the AJOracle app">
        <ol>
          <li>Sign in to the account you want to delete.</li>
          <li>Open Profile, then Account Settings.</li>
          <li>Select Delete account.</li>
          <li>Review the consequences and confirm the deletion.</li>
          <li>
            If you used Sign in with Apple, complete Apple reauthorization when
            prompted so AJOracle can revoke its authorization. This does not
            delete your Apple Account.
          </li>
        </ol>
        <p>
          The app securely validates the signed-in account before processing.
          Do not use another person’s account or credentials.
        </p>
      </LegalSection>

      <LegalSection title="What deletion covers">
        <p>
          After identity verification, the deletion process removes the
          AJOracle authentication account, profile metadata, favorites,
          playlists and playlist items, account-linked trusted entitlement
          state, and other account-linked application records covered by the
          active deletion workflow. Completing deletion in the app also clears
          that account’s local playback, membership, and cached session state on
          the current device.
        </p>
        <p>
          A web request cannot directly erase data stored on a phone or tablet.
          After confirmation, remove the app or clear its local storage on any
          device you no longer use.
        </p>
      </LegalSection>

      <LegalSection title="Information that may remain">
        <p>
          Apple, Google, and payment or subscription providers may retain store
          transaction records under their own legal and accounting obligations.
          AJOracle may retain limited records where reasonably required for
          legal compliance, fraud prevention, security, disputes, or to complete
          and document the deletion request. Residual backup copies may remain
          until provider backup cycles replace them. Retained information is not
          used to continue your deleted AJOracle account.
        </p>
      </LegalSection>

      <LegalSection title="Subscriptions are separate">
        <p>
          Deleting your AJOracle account or uninstalling the app does not cancel
          a subscription, and cancellation is not required before account
          deletion. To prevent future renewal, manage the subscription directly:
        </p>
        <ul>
          <li>
            <a href="https://apps.apple.com/account/subscriptions">
              Manage Apple subscriptions
            </a>
          </li>
          <li>
            <a href="https://play.google.com/store/account/subscriptions">
              Manage Google Play subscriptions
            </a>
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Start a web request">
        <p>
          If you cannot access the app, use this form. You are not required to
          email support manually. Submission does not immediately delete an
          account: AJOracle will first contact the account email and securely
          verify ownership. You will receive confirmation when processing is
          complete or if more information is required.
        </p>
        <DeletionRequestForm />
      </LegalSection>

      <LegalSection title="Need help?">
        <p>
          Contact <a href="mailto:support@ajoracle.com">support@ajoracle.com</a>.
          AJOracle is operated by Diana Okai Morris in Alexandria, Virginia,
          United States.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
