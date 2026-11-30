import PageHero from "@/src/components/PageHero";
import Section from "@/src/components/Section";
import { prose } from "@/src/components/styles";
import { pageMetadata } from "@/src/seo";
import { contactEmail } from "@/src/site";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "How Arcron Information Systems collects, uses and protects the information you send through this site.",
  path: "/privacy",
});

// Keep this page in step with the site: the fields in ContactForm.tsx, the
// form processor it posts to, and the analytics loaded in app/layout.tsx.
export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Privacy", href: "/privacy" }]}
        eyebrow="Privacy"
        title="Privacy policy"
        sub="Last updated November 24, 2026."
      />

      <Section>
        <article className={prose}>
          <p>
            This privacy policy explains how{" "}
            <strong>Arcron Information Systems</strong> (“we,” “us,” or “our”)
            collects, uses, and shares information when you visit{" "}
            <strong>arcron.systems</strong> (the “Site”) or contact us.
          </p>

          <h2>Information we collect</h2>
          <p>We collect the information you choose to send us, such as:</p>
          <ul>
            <li>Name</li>
            <li>Work email address</li>
            <li>Company name</li>
            <li>Team size and budget range</li>
            <li>What you tell us about the work you want done</li>
            <li>
              Any other information you submit through our forms or
              communications
            </li>
          </ul>
          <p>
            If you reach the Site through a campaign link, our contact form also
            records the campaign tags in that link (for example, the source and
            campaign name) with your inquiry.
          </p>
          <p>
            We also collect limited technical information automatically when you
            access the Site (for example, IP address, device type, browser type,
            and general usage data) through standard server logs, security
            systems, and the analytics described below.
          </p>

          <h2>Cookies and tracking</h2>
          <p>
            We <strong>do not use cookies</strong> or similar tracking
            technologies for advertising or behavioral tracking.
          </p>
          <p>
            We use Vercel Web Analytics to count page views and see which pages
            and referring sites bring visitors. It does not set cookies, and we
            use it only in aggregate.
          </p>

          <h2>How we use information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to inquiries and provide requested information</li>
            <li>Communicate with you about our services</li>
            <li>Improve and maintain the Site</li>
            <li>Protect against fraud, abuse, or security issues</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>How we share information</h2>
          <p>We do not sell your personal information.</p>
          <p>We may share information in limited circumstances:</p>
          <ul>
            <li>
              <strong>Service providers</strong> who help us operate the Site or
              communicate, and only as needed to perform services for us. These
              include Vercel (website hosting and analytics), Formspree (which
              processes contact form submissions and delivers them to us), and
              our email provider
            </li>
            <li>
              <strong>Legal and safety</strong> reasons, such as to comply with
              law, enforce our rights, or protect users and the public
            </li>
            <li>
              <strong>Business transfers</strong> if we are involved in a
              merger, acquisition, or sale of assets
            </li>
          </ul>

          <h2>Data retention</h2>
          <p>
            We keep personal information only as long as necessary to fulfill
            the purposes described in this policy, unless a longer retention
            period is required by law.
          </p>

          <h2>Security</h2>
          <p>
            We use reasonable administrative, technical, and physical safeguards
            designed to protect your information. However, no method of
            transmission or storage is 100% secure.
          </p>

          <h2>Your choices</h2>
          <p>
            You may request that we update or delete the personal information
            you submitted to us by contacting us using the information below.
          </p>

          <h2>Children’s privacy</h2>
          <p>
            The Site is not intended for children under 13, and we do not
            knowingly collect personal information from children.
          </p>

          <h2>External links</h2>
          <p>
            The Site may contain links to third-party websites. We are not
            responsible for the privacy practices of those third parties.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this privacy policy from time to time. The “Last
            updated” date at the top indicates when changes were made.
          </p>

          <h2>Contact us</h2>
          <p>
            If you have questions about this privacy policy or our data
            practices, contact us at:
          </p>
          <p>
            <strong>Arcron Information Systems</strong>
            <br />
            Email: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </p>
        </article>
      </Section>
    </>
  );
}
