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
            private-relay address if you choose Hide My Email. If you use
            Google sign-in, authentication metadata retained by Supabase may
            also include the URL of the Google profile picture supplied with
            your Google account.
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
            purchase with your AJOracle account. RevenueCat uses subscription
            and purchase information to provide entitlement management and
            subscription analytics, including customer history and aggregate
            subscription reporting. AJOracle does not receive your full
            payment-card number.
          </li>
          <li>
            Technical request information processed by hosting, database, and
            media providers, which can include IP address, device or browser
            information, request timestamps, and service logs. RevenueCat uses
            the connection IP address to derive an approximate country and
            then discards the IP address used for that derivation. This does
            not use GPS or collect precise location.
          </li>
          <li>
            If advertising is activated for eligible free access, Google
            AdMob may process advertising and device identifiers (such as the
            Android advertising ID, app-set or app-scoped identifiers, and,
            only where permitted, Apple&apos;s advertising identifier), IP
            address and IP-derived approximate location, ad impressions and
            interactions, app interactions, and diagnostic information such
            as crash logs, launch time, hangs, and performance data. This does
            not involve GPS or precise location.
          </li>
          <li>
            Website contact or deletion-request information you submit, such
            as name, email address, and message. The website also uses a
            one-way request fingerprint for short-lived abuse prevention.
          </li>
        </ul>
        <p>
          The current app does not yet enable an advertising SDK, a separate
          general-purpose product-analytics SDK, a crash-reporting SDK, or a
          push-notification service. RevenueCat&apos;s subscription and purchase
          analytics are limited to operating and understanding AJOracle
          subscriptions. The website does not currently install AJOracle
          analytics cookies. Embedded privacy-enhanced YouTube players and
          external destinations may process information under their own
          policies when you use them.
        </p>
      </LegalSection>

      <LegalSection title="How we use information">
        <ul>
          <li>Authenticate accounts and maintain sessions.</li>
          <li>Provide profiles, personal libraries, playback, and support.</li>
          <li>
            Process purchases, restore subscriptions, verify Premium access,
            protect paid media, and review subscription and purchase
            performance through RevenueCat.
          </li>
          <li>Operate, secure, troubleshoot, and prevent abuse of the service.</li>
          <li>
            If advertising is activated, deliver and limit the frequency of
            ads, measure ad delivery and interactions, produce advertising
            reports and analytics, and detect fraud, abuse, and invalid
            traffic.
          </li>
          <li>Respond to contact, privacy, and account-deletion requests.</li>
          <li>Meet legal, accounting, fraud-prevention, and store obligations.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Advertising, consent, and privacy controls">
        <p>
          AJOracle plans to support eligible free access with advertisements
          delivered by Google AdMob. AdMob is not yet integrated or active in
          the current AJOracle app build. Before ads are activated, AJOracle
          will implement and verify the required consent experience, privacy
          controls, store disclosures, and platform configuration.
        </p>
        <p>
          When advertising is enabled, Google may use the information
          described above to deliver contextual or personalized ads (where
          permitted), perform frequency capping, measure and report ad
          performance, provide advertising analytics, and prevent fraud and
          invalid traffic. Non-personalized ads may still use limited device
          or local-storage signals for functions such as frequency capping,
          aggregated reporting, security, and fraud prevention. AJOracle has
          not configured any additional advertising or mediation partner at
          this time. If that changes, this policy and the applicable consent
          disclosures will be updated.
        </p>
        <p>
          Where required, AJOracle will use a Google-certified consent
          management platform to present applicable advertising choices before
          requesting ads and to provide a way to revisit or withdraw those
          choices. Applicable United States privacy choices will also be made
          available when required. These in-app advertising controls are not
          available yet because advertising has not been integrated. Once
          enabled, withdrawing consent may change the ads you receive but may
          not remove all advertising or processing needed for security,
          technical delivery, or legal compliance.
        </p>
        <p>
          On iOS, AJOracle will request App Tracking Transparency permission
          before accessing the advertising identifier or engaging in tracking
          that requires Apple&apos;s permission. If permission is denied,
          AJOracle will not access that identifier; eligible limited or
          contextual ads may still be shown where lawful. You can also use
          device advertising and privacy settings and Google&apos;s{" "}
          <a href="https://myadcenter.google.com/">My Ad Center</a>. Learn more
          in the{" "}
          <a href="https://policies.google.com/privacy">
            Google Privacy Policy
          </a>{" "}
          and Google&apos;s explanation of{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            how Google uses information from apps that use its services
          </a>.
        </p>
      </LegalSection>

      <LegalSection title="Service providers and recipients">
        <p>
          Information is shared only as needed to operate AJOracle with service
          providers that include Supabase for authentication and application
          data; Cloudflare for audio and video delivery; RevenueCat for
          subscription entitlement management; Apple and Google for sign-in,
          app distribution, and store billing; Vercel for website hosting;
          Resend for website-message delivery; YouTube when an embedded video
          is loaded or played; and, once advertising is activated, Google
          AdMob for advertising delivery, measurement, analytics, and fraud
          prevention. These providers process information under their own
          terms and privacy practices.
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
