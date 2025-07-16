"use client";

import { question_data } from "./constant";
import "./style.css";
import { FunctionComponent, useState } from "react";

interface ProductDetailsQuestionSectionProps {}

const ProductDetailsQuestionSection: FunctionComponent<
  ProductDetailsQuestionSectionProps
> = () => {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="product-details-question-section">
      <span className="product-details-question-label">
        FREQUENTLY ASKED QUESTION
      </span>
      <span className="product-details-question-title">
        Have a question in mind? Let’s explore!
      </span>
      <div className="product-details-question-list">
        {question_data.map((question, index) => (
          <div key={index} className="product-details-question-box">
            <span
              className="product-details-question-box-value"
              onClick={() => setOpen(index)}
            >
              {index + 1}. {question.question}
            </span>
            <hr className="product-details-question-box-divider" />
            <span
              className={`product-details-question-box-answer ${
                open === index && "open"
              }`}
            >
              {question.answer}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductDetailsQuestionSection;
