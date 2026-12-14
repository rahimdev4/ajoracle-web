import type { Metadata } from "next";

import { LegalPage, LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | AJOracle",
  description: "How AJOracle collects, uses, shares, and protects information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      summary="This policy explains how AJOracle, operated by Diana Okai Morris, handles information across the AJOracle mobile application and public website."
    >
      <LegalSection title="Who we are">
        <p>
          AJOracle is operated by Diana Okai Morris in Alexandria, Virginia,
          United States. Questions and privacy requests may be sent to{" "}
          <a href="mailto:support@ajoracle.com">support@ajoracle.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="Information we handle">
        <p>Depending on how you use AJOracle, we may handle:</p>
        <ul>
          <li>
            Account information, including email address, display name,
            Supabase user identifier, authentication provider, and an Apple
            private-relay address if you choose Hide My Email.
          </li>
          <li>
            Library information such as favorites, playlists, and playlist
            items. Recently played music and playback progress are stored on
            the device for the signed-in account.
          </li>
          <li>
            Subscription information supplied by Apple, Google, and
            RevenueCat, such as product, store, entitlement status, renewal or
            expiration information, and the identifier used to associate the
            purchase with your AJOracle account. AJOracle does not receive your
            full payment-card number.
          </li>
          <li>
            Technical request information processed by hosting, database, and
            media providers, which can include IP address, device or browser
            information, request timestamps, and service logs.
          </li>
          <li>
            Website contact or deletion-request information you submit, such
            as name, email address, and message. The website also uses a
            one-way request fingerprint for short-lived abuse prevention.
          </li>
        </ul>
        <p>
          The current app does not enable an advertising SDK, product analytics
          SDK, crash-reporting SDK, or push-notification service. The website
          does not currently install AJOracle analytics cookies. Embedded
          privacy-enhanced YouTube players and external destinations may
          process information under their own policies when you use them.
        </p>
      </LegalSection>

      <LegalSection title="How we use information">
        <ul>
          <li>Authenticate accounts and maintain sessions.</li>
          <li>Provide profiles, personal libraries, playback, and support.</li>
          <li>
            Process purchases, restore subscriptions, verify Premium access,
            and protect paid media.
          </li>
          <li>Operate, secure, troubleshoot, and prevent abuse of the service.</li>
          <li>Respond to contact, privacy, and account-deletion requests.</li>
          <li>Meet legal, accounting, fraud-prevention, and store obligations.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Service providers and recipients">
        <p>
          Information is shared only as needed to operate AJOracle with service
          providers that include Supabase for authentication and application
          data; Cloudflare for audio and video delivery; RevenueCat for
          subscription entitlement management; Apple and Google for sign-in,
          app distribution, and store billing; Vercel for website hosting;
          Resend for website-message delivery; and YouTube when an embedded
          video is loaded or played. These providers process information under
          their own terms and privacy practices.
        </p>
        <p>
          We may also disclose information when reasonably necessary to comply
          with law, protect users or the service, investigate fraud or security
          incidents, or support a business transition subject to appropriate
          safeguards.
        </p>
      </LegalSection>

      <LegalSection title="Retention and deletion">
        <p>
          We retain information while it is needed to provide the service and
          for legitimate security, support, accounting, dispute-resolution, or
          legal purposes. The period depends on the information and the reason
          it is held; we do not promise a single fixed retention period for all
          records.
        </p>
        <p>
          When an account is deleted, AJOracle removes the Supabase account and
          account-linked library and entitlement records covered by the
          deletion process. Local data is cleared by the app when deletion is
          completed in the app; a web request cannot directly erase data stored
          on a device. Store transaction records, records a provider must keep,
          limited records required for law, fraud prevention, or disputes, and
          residual backup copies may remain until no longer required or until
          provider backup cycles replace them. See the{" "}
          <a href="/account-deletion">Account Deletion page</a> for steps.
        </p>
      </LegalSection>

      <LegalSection title="Security and international processing">
        <p>
          AJOracle uses access controls, encrypted network connections,
          server-side authorization for protected media, and restricted
          administrative credentials. No online service can guarantee absolute
          security. Information may be processed in the United States and in
          other locations where our service providers operate, subject to
          applicable safeguards and law.
        </p>
      </LegalSection>

      <LegalSection title="Your choices and rights">
        <p>
          You may update available profile information in the app, manage store
          subscriptions through Apple or Google, request account deletion, or
          contact us to request access, correction, deletion, or other rights
          available under applicable law. We may need to verify your identity
          before acting on a request. Rights can vary by location and may be
          subject to lawful exceptions.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          We may update this policy as AJOracle changes. The effective date on
          this page identifies the current version. Material changes will be
          communicated as required by applicable law.
        </p>
        <p>
          AJOracle, operated by Diana Okai Morris<br />
          Alexandria, Virginia, United States<br />
          <a href="mailto:support@ajoracle.com">support@ajoracle.com</a><br />
          <a href="https://ajoracle.com/">https://ajoracle.com/</a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
