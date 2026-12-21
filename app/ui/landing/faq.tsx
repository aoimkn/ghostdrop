import type { MetaDescriptor } from "react-router";

import { m } from "~/app/paraglide/messages";
import type { Locale } from "~/app/paraglide/runtime";

import { Heading, Section } from "./layout";

export const FAQ_ENTRIES = [
  { question: m.landing_faq_1_question, answer: m.landing_faq_1_answer },
  { question: m.landing_faq_2_question, answer: m.landing_faq_2_answer },
  { question: m.landing_faq_3_question, answer: m.landing_faq_3_answer },
  { question: m.landing_faq_4_question, answer: m.landing_faq_4_answer },
  { question: m.landing_faq_5_question, answer: m.landing_faq_5_answer },
];

// The entries as structured data for search engines, leaving out any still to be written.
export function faqSchema(locale: Locale): MetaDescriptor[] {
  const written = FAQ_ENTRIES.map(({ question, answer }) => ({
    question: question({}, { locale }),
    answer: answer({}, { locale }),
  })).filter(({ question, answer }) => question !== "" && answer !== "");
  if (written.length === 0) return [];
  return [
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: locale,
        mainEntity: written.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    },
  ];
}

export function Faq() {
  return (
    <Section id="faq">
      <div className="mx-auto flex max-w-190 flex-col gap-8">
        <Heading title={m.landing_faq_title()} />
        <div className="border-t border-border/45">
          {FAQ_ENTRIES.map(({ question, answer }, index) => (
            <details key={index} open={index === 0} className="border-b border-border/45 py-5">
              <summary className="title cursor-pointer text-[17px]">{question()}</summary>
              <p className="body mt-3 mb-0 text-ink-muted">{answer()}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
