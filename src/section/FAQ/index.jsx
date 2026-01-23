import { useState } from "react";
import { BiSolidRightArrow } from "react-icons/bi";
import "./style.css";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "What types of properties do you offer?",
      a: "We offer residential, commercial, and investment properties including houses, condominiums, apartments, and lots.",
    },
    {
      q: "Do you help with property financing?",
      a: "Yes, we assist clients in connecting with trusted banks and financing partners to help make the buying process easier.",
    },
    {
      q: "Can I schedule a property viewing?",
      a: "Absolutely. You can schedule a viewing by contacting us directly or through our website inquiry form.",
    },
    {
      q: "Do you assist with property documents?",
      a: "Yes, we guide you through contracts, title transfers, and other necessary legal documents.",
    },
    {
      q: "Are the properties negotiable?",
      a: "Some properties are negotiable depending on the seller’s terms. We help negotiate the best possible deal for you.",
    },
  ];

  return (
    <section className="faqSection">
      <h2>Frequently Asked Question (FAQ)</h2>
      <div className="faqWrapper">
        {faqs.map((item, index) => (
          <div
            key={index}
            className={`faq-item ${openIndex === index ? "open" : ""}`}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <div className="faq-question">
              <span>{item.q}</span>
              <span className="icon">{openIndex === index ? "−" : "+"}</span>
            </div>

            {openIndex === index && (
              <p className="faq-answer">
                <span className="arrow">
                  {" "}
                  <BiSolidRightArrow />
                </span>{" "}
                {item.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
export default FAQ;
