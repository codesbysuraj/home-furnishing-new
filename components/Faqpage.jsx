"use client";
import React, { useState } from "react";
import HeroSection from "./HeroSection";

const faqImage = "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80";

export default function FAQPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "Is there a free trial available for AI-powered development?",
      answer:
        "Yes, we offer a 40-hour risk-free trial for our AI-powered development services. If you want, we'll provide you with a personalized onboarding session to get you started with our AI-driven code generation and automated testing frameworks.",
    },
    {
      id: 2,
      question: "Can I change my development plan later?",
      answer:
        "Of course. Our pricing scales with your development needs. Chat with our friendly team to find a solution that works for your company size and project requirements.",
    },
    {
      id: 3,
      question: "What is your cancellation policy?",
      answer:
        "We understand that business needs change. You can cancel your plan at any time and we'll refund you the difference for any unused portion of your development services subscription.",
    },
    {
      id: 4,
      question: "Can I integrate with existing development workflows?",
      answer:
        "Yes, our AI-powered development platform integrates seamlessly with popular tools including GitHub, Jira, and Jenkins through our robust API connections and DevOps automation.",
    },
    {
      id: 5,
      question: "What does 'AI-powered code generation' mean?",
      answer:
        "Our AI analyzes project requirements, existing codebases, and best practices to generate optimized code automatically. The system learns from successful deployments to continuously improve code quality and delivery speed.",
    },
    {
      id: 6,
      question: "How does the 1-hour developer hiring work?",
      answer:
        "Our AI-powered talent matching system analyzes your project requirements and instantly matches you with pre-vetted developers from our pool of 450+ experts across 100+ technologies.",
    },
    {
      id: 7,
      question: "How does the digital transformation process work?",
      answer:
        "We conduct a comprehensive assessment of your legacy systems, create a modernization roadmap, and implement AI-driven solutions for automation, cloud migration, and process optimization.",
    },
    {
      id: 8,
      question: "Can I customize the AI development solutions?",
      answer:
        "Absolutely! You can customize AI models, development frameworks, and automation workflows based on your industry requirements, compliance needs, and business objectives.",
    },
    {
      id: 9,
      question: "What kind of analytics and reporting do you provide?",
      answer:
        "We provide comprehensive analytics including development velocity metrics, code quality assessments, project timeline predictions, and ROI tracking for your IT investments.",
    },
    {
      id: 10,
      question: "Do you provide training and ongoing support?",
      answer:
        "Yes! We provide complete onboarding, AI tool training, development best practices, and 24/7 technical support through our dedicated project management team.",
    },
    {
      id: 11,
      question: "Can I use this for multiple development projects?",
      answer:
        "Of course! You can run unlimited development projects, manage multiple teams, and handle various technology stacks simultaneously within our comprehensive platform.",
    },
    {
      id: 12,
      question: "How secure is my intellectual property?",
      answer:
        "We maintain enterprise-grade security with signed NDAs, IP protection guarantees, and ISO 27001 compliance. All your code and business data is protected with industry-leading security measures.",
    },
  ];

  return (
    <div>
      <HeroSection
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our services, process, and support."
        imageUrl={faqImage}
      />
      <section className="max-w-2xl mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-neutral-900 uppercase tracking-tight text-center">FAQ</h2>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.id} className="border-b border-gray-200 pb-4">
              <button
                className="w-full text-left flex justify-between items-center py-3 focus:outline-none"
                onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
              >
                <span className="text-lg font-semibold text-gray-800">{faq.question}</span>
                <span className="ml-4 text-gray-500">{openFaq === faq.id ? "-" : "+"}</span>
              </button>
              {openFaq === faq.id && (
                <p className="text-gray-600 mt-2 pl-2">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}