
import { TranslatedText } from "@/lib/i18n/translated-text";
import type { Metadata } from "next";
import SiteShell from "../components/site/SiteShell";
import { GrainHeader } from "../components/site/sections";
import { CONTACT_EMAIL } from "../components/site/routes";

export const metadata: Metadata = {
  title: "Privacy Policy | Aerium",
  description: "How Aerium collects and uses information on its websites.",
};

const UPDATED = "December 22, 2026";

const contact = <a href={`mailto:${CONTACT_EMAIL}`}><TranslatedText>{CONTACT_EMAIL}</TranslatedText></a>;

export default function PrivacyPolicyPage() {
  return (
    <SiteShell navOverlay>
      <GrainHeader eyebrow="Legal" title="Privacy Policy" size="article">
        <p className="b-header-sub"><TranslatedText>{"Last updated "}</TranslatedText><TranslatedText>{UPDATED}</TranslatedText></p>
      </GrainHeader>

      <article className="b-white b-article">
        <div className="b-wrap">
          <div className="b-article-body b-prose-article">
            <p><TranslatedText>{"This policy explains what information Senchi Technologies Inc. (“Aerium”, “we”, “us”) collects through aeriumhq.com and research.aeriumhq.com, and how we use it. Data our customers share with us through the Aerium platform is governed by their agreements with us, not by this policy."}</TranslatedText></p>

            <h2><TranslatedText>{"Information we collect"}</TranslatedText></h2>
            <ul style={{ listStyle: "disc" }}>
              <li>
                <strong><TranslatedText>{"Demo bookings."}</TranslatedText></strong><TranslatedText>{" When you book a demo, our scheduling provider, Cal.com, collects your name, email address and anything else you add to the booking."}</TranslatedText></li>
              <li>
                <strong><TranslatedText>{"Emails."}</TranslatedText></strong><TranslatedText>{" If you email us, including to apply for a role, we keep your message and contact details."}</TranslatedText></li>
              <li>
                <strong><TranslatedText>{"Research simulations and workshops."}</TranslatedText></strong><TranslatedText>{" If you play a simulation on research.aeriumhq.com, we ask for your first name, last name and email address. Answers to live workshop questions are stored without your name. Questions you type into a simulation or demo are sent to an AI model provider to generate a response."}</TranslatedText></li>
              <li>
                <strong><TranslatedText>{"Usage information."}</TranslatedText></strong><TranslatedText>{" We use Vercel Analytics to understand which pages are visited, and Apollo.io to understand which companies visit our site. These tools may collect your IP address, browser type, the pages you view and, in Apollo’s case, set cookies. Our hosting provider also keeps standard server logs."}</TranslatedText><TranslatedText>{" With your permission, Google Analytics measures visits to public marketing pages, referral sources, use of the ROI calculator, Accelerate submissions, and completed bookings. We do not send your form answers, booking details, or calculator values to Google Analytics."}</TranslatedText></li>
            </ul>

            <h2><TranslatedText>{"Cookies"}</TranslatedText></h2>
            <p><TranslatedText>{"Our research site uses essential cookies for features such as signing in to a simulation. Apollo.io sets analytics cookies on our main site. Google Analytics cookies are optional. You can change your choice at any time using Google Analytics settings in the footer. We store this preference in your browser. You can also block or delete cookies in your browser settings."}</TranslatedText></p>

            <h2><TranslatedText>{"How we use information"}</TranslatedText></h2>
            <p><TranslatedText>{"We use this information to respond to you, run demos, simulations and workshops, follow up with people who have shown interest in Aerium, review job applications and improve our websites and research. We do not sell your personal information."}</TranslatedText></p>

            <h2><TranslatedText>{"Who we share it with"}</TranslatedText></h2>
            <p><TranslatedText>{"We share information only with service providers that help us run our websites and business, such as our hosting, database, analytics, scheduling and AI model providers, and only so they can provide those services to us. We may also disclose information where the law requires it."}</TranslatedText></p>

            <h2><TranslatedText>{"Retention and your choices"}</TranslatedText></h2>
            <p><TranslatedText>{"We keep information for as long as it is useful for the purposes above. You can ask us to access, correct or delete the personal information we hold about you, or to stop contacting you, at any time by emailing"}</TranslatedText><TranslatedText>{" "}</TranslatedText>
              <TranslatedText>{contact}</TranslatedText>.
            </p>

            <h2><TranslatedText>{"Changes"}</TranslatedText></h2>
            <p><TranslatedText>{"We may update this policy from time to time. The date at the top of this page shows when it last changed."}</TranslatedText></p>

            <h2><TranslatedText>{"Contact"}</TranslatedText></h2>
            <p><TranslatedText>{"Questions about this policy can be sent to "}</TranslatedText><TranslatedText>{contact}</TranslatedText>.</p>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
