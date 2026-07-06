import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Stagger, StaggerItem } from '../ui/FadeIn';
import { Plus, Minus } from 'lucide-react';

export function FAQ() {
  const faqs = [
    {
      question: 'How long does a typical project take?',
      answer: 'On average, branding projects take 4-6 weeks, while web design projects can range from 8-12 weeks. We provide a detailed timeline and keep you informed throughout the project.',
    },
    {
      question: 'What is the cost of working with you?',
      answer: 'Pricing depends on scope, but most clients choose either a fixed landing page build or a monthly dedicated design subscription.',
    },
    {
      question: 'How involved will I be in the process?',
      answer: 'You stay as involved as you want. We handle execution while you review milestones, share feedback, and approve launches.',
    },
    {
      question: 'Can you work with my existing brand?',
      answer: 'Yes. We can extend your existing brand system or refine it before designing new pages and product experiences.',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          title="Your questions, answered"
          subtitle="A few useful details about how projects with zru work."
        />

        <div className="max-w-3xl mx-auto mt-16">
          <Stagger className="space-y-4">
            {faqs.map((faq, index) => (
              <StaggerItem key={index}>
                <div
                  className={`border rounded-[var(--radius-lg)] transition-colors duration-300 ${
                    openIndex === index
                      ? 'bg-surface-2 border-border-hover'
                      : 'bg-surface border-border hover:border-border-hover hover:bg-surface-2/50'
                  }`}
                >
                  <button
                    className="w-full flex items-center justify-between p-6 text-left"
                    onClick={() => toggleOpen(index)}
                  >
                    <span className="text-lg font-medium font-display text-text-primary pr-8">
                      {faq.question}
                    </span>
                    <span
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${
                        openIndex === index ? 'bg-accent/10 text-accent-light rotate-180' : 'bg-surface-3 text-text-muted'
                      }`}
                    >
                      {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 text-text-secondary leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
