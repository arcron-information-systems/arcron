import Breadcrumbs from "@/src/components/Breadcrumbs";
import ContactForm from "@/src/components/ContactForm";
import Eyebrow from "@/src/components/Eyebrow";
import { container, pageTitle } from "@/src/components/styles";
import { pageMetadata } from "@/src/seo";
import { contactIntro, contactTitle } from "@/src/site";

export const metadata = pageMetadata({
  title: "Book a free consult",
  description:
    "Book a free 30-minute consult with Arcron's founder. Bring the task that eats the most hours and leave with two or three options, each with a rough cost.",
  path: "/contact",
});

const nextSteps = [
  {
    title: "We reply within one business day",
    body: "Alan Hunt, our founder, reads your note and suggests a time for the call.",
  },
  {
    title: "A 30-minute call with our founder",
    body: "Walk Alan through a typical week and the tasks that eat the most hours, plus any software or automation ideas you've been sitting on.",
  },
  {
    title: "Options that fit your budget",
    body: "You leave with two or three ways to tackle it, from an AI agent to a custom tool, each with a rough cost and the hours it would save. No obligation.",
  },
];

export default function ContactPage() {
  return (
    <section
      aria-labelledby="page-title"
      className="bg-band py-space-12 text-band-ink min-[761px]:py-space-16"
    >
      <div className={`${container} flex flex-col gap-space-8`}>
        <Breadcrumbs crumbs={[{ label: "Contact", href: "/contact" }]} />
        <div className="grid grid-cols-1 gap-space-12 min-[961px]:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
          <div className="flex min-w-0 flex-col gap-space-8">
            <div className="flex flex-col gap-space-4">
              <Eyebrow onBand>Contact</Eyebrow>
              <h1 id="page-title" className={`${pageTitle} text-band-ink`}>
                {contactTitle}
              </h1>
              <p className="max-w-[60ch] text-body-lg text-band-muted">
                {contactIntro}
              </p>
            </div>
            <ContactForm />
          </div>
          <aside
            aria-labelledby="next-steps-title"
            className="flex flex-col gap-space-6 self-start border-0 border-t border-solid border-band-line pt-space-6 min-[961px]:border-l min-[961px]:border-t-0 min-[961px]:pl-space-8 min-[961px]:pt-0"
          >
            <h2
              id="next-steps-title"
              className="font-mono text-eyebrow uppercase text-band-muted"
            >
              What happens next
            </h2>
            <ol className="flex flex-col gap-space-6">
              {nextSteps.map((step, index) => (
                <li key={step.title} className="flex flex-col gap-space-1">
                  <span
                    aria-hidden="true"
                    className="font-mono text-[12px] leading-[16px] text-band-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-heading-sm text-band-ink">
                    {step.title}
                  </h3>
                  <p className="text-body-sm text-band-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
