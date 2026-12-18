import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Privacy" };

const CONTACT_EMAIL = "peterkelvinkibiru1532@gmail.com";

const sections = [
  {
    title: "What we collect",
    text: "When you use the signup, contact, demo or provider forms, we collect what you type in: your name, email, phone or WhatsApp number, role, and any location, flock size, organisation or message you add.",
  },
  {
    title: "Why we collect it",
    text: "Only to reply to you, arrange a demo, run the pilot and send FlockIQ updates you asked for. We do not sell your details or share them with advertisers.",
  },
  {
    title: "How it is handled",
    text: "Each form submission is sent by email to the FlockIQ team inbox using our email provider, Resend. Only the FlockIQ team reads it.",
  },
  {
    title: "Your choices",
    text: "You can ask us at any time to see, correct or delete your details, or to stop sending you updates. Email us and we will act on it.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="How we handle your details."
        text="A short, plain summary of what happens to the information you send us."
      />

      <section className="container-page section-pad">
        <div className="max-w-2xl space-y-6">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-lg font-semibold text-deep-forest">{s.title}</h2>
              <p className="mt-2 text-sm text-muted sm:text-base">{s.text}</p>
            </div>
          ))}
          <div>
            <h2 className="text-lg font-semibold text-deep-forest">Contact</h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Questions or requests:{" "}
              <a className="font-semibold text-brand underline break-all" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
