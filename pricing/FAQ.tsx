import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  
  const faqs = [
    {
      question: "What is online speech therapy?",
      answer: "Online speech therapy, also known as teletherapy, is the delivery of speech and language therapy services via a secure video conferencing platform. It allows you to have sessions with a certified speech-language pathologist from the comfort of your home."
    },
    {
      question: "Is online speech therapy as effective as in-person therapy?",
      answer: "Yes, numerous studies have shown that online speech therapy is just as effective as traditional in-person therapy for a wide range of speech and language disorders. Our therapists use the same evidence-based techniques and materials."
    },
    {
      question: "How do I know if my insurance will cover the costs?",
      answer: "We recommend contacting your insurance provider directly to confirm your coverage for online speech therapy services. We can provide you with the necessary documentation to submit a claim. We also accept HSA/FSA payments."
    },
    {
      question: "What technology do I need?",
      answer: "You will need a computer, tablet, or smartphone with a reliable internet connection, a webcam, and a microphone. Most modern devices have these built-in. Our platform is easy to use and requires no special software."
    },
    {
      question: "How do I get started?",
      answer: "Getting started is easy! Simply click the 'Get Free Evaluation' button on our website, fill out the short form, and one of our specialists will contact you to schedule a free, no-obligation consultation."
    }
  ]
  
  export default function FAQ() {
    return (
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    )
  }
  