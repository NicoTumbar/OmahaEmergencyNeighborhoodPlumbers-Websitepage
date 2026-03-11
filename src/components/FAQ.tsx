import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: "What plumbing emergencies do you handle?",
    a: "We handle all types of plumbing emergencies including burst pipes, overflowing toilets, severe leaks, flooding, and water heater failures."
  },
  {
    q: "Are you available 24 hours?",
    a: "Yes, we are open 24 hours a day, 7 days a week. You can call us anytime, day or night, for emergency plumbing services in Omaha."
  },
  {
    q: "Do you provide same-day service?",
    a: "Absolutely. For emergencies, we prioritize rapid response and aim to provide same-day service to resolve your urgent plumbing issues quickly."
  },
  {
    q: "How quickly can a plumber arrive?",
    a: "Our response times are among the fastest in Omaha. Depending on your exact location and current traffic, we typically arrive within an hour for emergencies."
  },
  {
    q: "Do you handle residential and commercial plumbing?",
    a: "Yes, our licensed plumbers are experienced in both residential and commercial plumbing systems."
  },
  {
    q: "Do you offer drain cleaning services?",
    a: "Yes, we offer comprehensive drain cleaning and clog removal services for sinks, toilets, showers, and main sewer lines."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-primary-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary-sea font-semibold tracking-wider uppercase mb-3">FAQ</p>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-dark">
            Common Questions
          </h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <button 
                className="w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="text-lg font-bold text-primary-dark">{faq.q}</span>
                {openIdx === idx ? (
                  <ChevronUp className="text-primary-sea flex-shrink-0 ml-4" />
                ) : (
                  <ChevronDown className="text-gray-400 flex-shrink-0 ml-4" />
                )}
              </button>
              {openIdx === idx && (
                <div className="px-8 pb-6 text-gray-600">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
