import type { Metadata } from "next";

import { LegalPage, LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms of Use | AJOracle",
  description: "Terms governing use of the AJOracle website and mobile app.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      summary="These terms govern use of AJOracle’s mobile application, website, content, and related services."
    >
      <LegalSection title="Operator and acceptance">
        <p>
          AJOracle is operated by Diana Okai Morris in Alexandria, Virginia,
          United States. By using AJOracle, you agree to these Terms of Use and
          the <a href="/privacy">Privacy Policy</a>. If you do not agree, do not
          use the service.
        </p>
      </LegalSection>

      <LegalSection title="The AJOracle service">
        <p>
          AJOracle provides music, video, Scripture-based teachings, editorial
          content, personal-library tools, and related features. Some content
          is free and some requires an active Premium entitlement. Eligible
          free access may be supported by advertising when advertising is
          enabled. Features and catalog availability may change, and a
          particular item is not guaranteed to remain available indefinitely.
        </p>
      </LegalSection>

      <LegalSection title="Advertising">
        <p>
          Eligible free access may display advertisements supplied by Google
          AdMob or other advertising providers identified in the{" "}
          <a href="/privacy">Privacy Policy</a>. Advertising is not yet active
          in the current AJOracle app build. If enabled, the number, format,
          placement, and availability of ads may change, subject to applicable
          law and platform rules.
        </p>
        <p>
          These terms do not promise that Premium is ad-free. Any ad-free
          benefit will apply only if it is implemented, verified, and
          expressly described in the app or applicable store purchase screen.
        </p>
      </LegalSection>

      <LegalSection title="Accounts and acceptable use">
        <p>
          You are responsible for accurate account information, protecting your
          credentials, and activity under your account. Do not misuse the
          service, interfere with its operation, evade access controls, share or
          resell protected media, scrape the service, or use AJOracle content in
          violation of law or another person’s rights.
        </p>
        <p>
          We may suspend or terminate access when reasonably necessary for
          security, misuse, legal compliance, or a material violation of these
          terms. Mandatory consumer rights remain unaffected.
        </p>
      </LegalSection>

      <LegalSection title="Content and intellectual property">
        <p>
          AJOracle and its licensors retain ownership of the service, branding,
          music, video, artwork, text, software, and other protected content.
          Subject to these terms, AJOracle grants you a limited, personal,
          non-exclusive, non-transferable right to access available content for
          private use through the service. No ownership rights are transferred.
        </p>
      </LegalSection>

      <LegalSection title="Premium subscriptions">
        <p>
          Premium subscriptions are sold through Apple’s App Store or Google
          Play. Available plans, localized price, billing period, taxes, and any
          store-specific terms are shown by the store and in the app before you
          confirm a purchase. Those displayed store details control the
          transaction. AJOracle does not promise a free trial unless the store
          purchase screen expressly offers one.
        </p>
        <p>
          Subscriptions automatically renew unless canceled through the
          applicable store before the store’s renewal deadline. Cancellation
          normally stops future renewal and does not remove access already paid
          for before the current period ends. You can restore eligible
          purchases in the app. Manage subscriptions at{" "}
          <a href="https://apps.apple.com/account/subscriptions">
            Apple Subscriptions
          </a>{" "}
          or{" "}
          <a href="https://play.google.com/store/account/subscriptions">
            Google Play Subscriptions
          </a>.
        </p>
        <p>
          Refunds are handled under the applicable store’s rules. Apple users
          may request a refund through Apple; Google Play users may use Google
          Play’s applicable refund process. AJOracle cannot override a store’s
          billing decision.
        </p>
      </LegalSection>

      <LegalSection title="Account deletion and subscriptions">
        <p>
          You may request or initiate account deletion as described on the{" "}
          <a href="/account-deletion">Account Deletion page</a>. Deleting an
          AJOracle account or uninstalling the app does not cancel an Apple or
          Google subscription. Canceling a subscription is not a prerequisite
          to deleting an account.
        </p>
      </LegalSection>

      <LegalSection title="Third-party services and store terms">
        <p>
          AJOracle uses third-party platforms for authentication, billing,
          media, hosting, and external links. Their terms may apply to your use
          of those services. If advertising is enabled, third-party ads and
          their linked websites, apps, products, or services are controlled by
          the applicable advertiser or destination and have their own terms
          and privacy practices. AJOracle does not control or endorse those
          external destinations merely by displaying an ad. For the iOS app,
          Apple’s Standard Licensed Application End User License Agreement
          applies unless App Store Connect identifies a valid custom EULA;
          these AJOracle terms supplement that agreement. Mandatory Apple,
          Google, and consumer-law terms prevail where they cannot lawfully be
          changed by this document.
        </p>
      </LegalSection>

      <LegalSection title="Availability and responsibility">
        <p>
          AJOracle is provided with reasonable care, but uninterrupted or
          error-free operation is not guaranteed. To the extent permitted by
          law, the service is provided “as is” and AJOracle is not responsible
          for indirect or consequential loss arising from use of the service.
          Nothing in these terms excludes liability or remedies that cannot
          legally be excluded, including mandatory consumer rights.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          We may update these terms when the service or applicable requirements
          change. The effective date identifies the current version. Continued
          use after an update is subject to applicable notice and consent
          requirements.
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
