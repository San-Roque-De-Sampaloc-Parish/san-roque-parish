import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PortableTextRenderer } from "@/components/ui/PortableTextRenderer";
import type { BlockContent } from "../../../sanity.types";

type Faq = {
  _id: string;
  question: string;
  answer: BlockContent;
};

// Shared with the Columbarium page FAQ.
export function FAQItem({ question, answer }: { question: string; answer: BlockContent }) {
  return (
    <details className="faq-item group border-b border-charcoal/15">
      <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold leading-snug text-charcoal transition-colors marker:content-none hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy group-open:text-burgundy md:text-xl [&::-webkit-details-marker]:hidden">
        <span>{question}</span>
        <span
          className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-burgundy/30 text-burgundy transition-colors group-hover:border-burgundy group-open:bg-burgundy group-open:text-white"
          aria-hidden="true"
        >
          <svg className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </span>
      </summary>
      <div className="max-w-2xl pb-6 text-lg md:pr-14 leading-relaxed [&_p]:mb-3 [&_p]:text-charcoal-light [&_p:last-child]:mb-0">
        <PortableTextRenderer value={answer} />
      </div>
    </details>
  );
}

export function FAQSection({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="heading-display">Frequently Asked Questions</h2>
              <p className="lede mt-5">Can&rsquo;t find your answer here?</p>
              <Link href="/contact" className="link-quiet mt-2">
                Contact the parish office
              </Link>
            </div>
          </div>
          <div className="border-t border-charcoal/15 lg:col-span-8">
            {faqs.map((faq) => (
              <FAQItem key={faq._id} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
