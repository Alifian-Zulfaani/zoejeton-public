import { useState } from 'react';
import { FAQS } from '../data/landing';
import SectionHeader from './ui/SectionHeader';

function FaqItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="brutalist-card bg-surface overflow-hidden transition-all duration-300">
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        className="w-full flex justify-between items-center p-6 text-left font-headline-md uppercase focus:outline-none select-none hover:bg-primary-container/20 transition-colors"
      >
        <span className="pr-4 text-lg md:text-headline-md font-bold text-on-surface">
          {question}
        </span>
        <span
          className={`material-symbols-outlined transition-transform duration-300 font-black text-2xl ${
            isOpen ? 'rotate-180 text-primary' : 'text-on-surface/50'
          }`}
        >
          expand_more
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="p-6 pt-5 font-body-md border-t-4 border-on-background bg-surface-container-low/60 text-on-surface-variant leading-relaxed">
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="py-24 bg-primary-container px-gutter border-b-4 border-on-background"
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeader badge="Pertanyaan Populer" title="Pertanyaan Umum" align="center" />
        <div className="space-y-6">
          {FAQS.map((faq, index) => (
            <FaqItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
