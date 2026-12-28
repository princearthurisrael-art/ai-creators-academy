import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { PAYMENT_INFO } from '../data/academyData';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What exactly is inside the ₦2,000 All-Access Pass?',
    answer:
      'You unlock all 10 structured courses (40 complete step-by-step written lessons), a 6-step Google Flow video walkthrough, 32 curated master prompts, 4 interactive Prompt Builders, and downloadable .txt prompt packs. Every lesson includes a clear goal, numbered steps, a hands-on exercise, a pro tip, and copy-ready prompts.',
  },
  {
    question: 'Are these video lectures or written step-by-step lessons?',
    answer:
      'They are clear, self-paced written lessons designed to load fast even on mobile data. Instead of scrubbing through long videos, you can follow numbered steps side-by-side while working and copy prompts in one tap.',
  },
  {
    question: 'How do I get access after paying via OPay?',
    answer:
      `Sign in with your email address, transfer ${PAYMENT_INFO.formattedAmount} once to ${PAYMENT_INFO.bankName} (${PAYMENT_INFO.accountNumber} · ${PAYMENT_INFO.accountName}), and submit your sender name or reference inside the checkout drawer. Once verified, every course and prompt pack unlocks automatically on your account.`,
  },
  {
    question: 'Is this a monthly subscription or a one-time payment?',
    answer:
      `It is a single one-time payment of ${PAYMENT_INFO.formattedAmount} — no hidden recurring charges or monthly renewals.`,
  },
  {
    question: 'Can I learn everything using just my smartphone?',
    answer:
      'Yes. The entire academy is mobile-friendly and every workflow highlights free or beginner-accessible tools that work smoothly on Android, iPhone, or laptop (such as Gemini, Canva, CapCut, and Google Flow).',
  },
  {
    question: 'Do I need any prior coding or design experience?',
    answer:
      'No. Start with AI Foundations for Beginners and Prompt Engineering Masterclass, then move into AI Website Building, Graphic Design, Realistic Photography, Google Flow Video, or Freelancing at your own pace.',
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0F1722] transition-colors"
    >
      <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="text-center">
          <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
            Frequently Asked Questions
          </p>
          <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything to know before you enroll
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Clear, straightforward answers about lessons, mobile access, and one-time payment.
          </p>
        </div>

        <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-700/70 dark:border-slate-700/70 dark:bg-[#17202F]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-[#1D283A] focus-visible:outline-offset-[-2px]"
                >
                  <span className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400 ${
                      isOpen ? 'rotate-180 text-fuchsia-600 dark:text-fuchsia-400' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pr-12 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-5 text-center sm:flex-row sm:text-left dark:border-slate-700/70 dark:bg-[#17202F]">
          <div>
            <p className="font-display text-base font-bold text-slate-900 dark:text-white">
              Still have a quick question?
            </p>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
              Send a message on WhatsApp before paying and we will reply directly.
            </p>
          </div>
          <a
            href={`https://wa.me/${PAYMENT_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hello AI Creator Academy, I have a question about the All-Access Pass.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-5 text-sm font-semibold text-slate-900 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#0F1722] dark:text-white dark:hover:bg-[#1E293B] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
