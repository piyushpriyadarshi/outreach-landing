import { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import { z } from "zod";
import { _FAQS } from "../constants/faqs";
import { Container } from "@mui/material";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { usePostHog } from "posthog-js/react";

const faqsSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

export default function FAQS() {
  const navigate = useNavigate();
  const posthog = usePostHog();

  const [faqsData, setFaqsData] = useState({
    name: "",
    email: "",
    subject: "",
    description: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (fieldName: string) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFaqsData({ ...faqsData, [fieldName]: event.target.value });
  };

  const handleSubmitFaqsQuery = () => {
    const result = faqsSchema.safeParse(faqsData);
    if (!result.success) {
      const formattedErrors = result.error.format();
      setErrors({
        name: formattedErrors.name?._errors[0] || "",
        email: formattedErrors.email?._errors[0] || "",
        subject: formattedErrors.subject?._errors[0] || "",
        description: formattedErrors.description?._errors[0] || "",
      });
      toast.error("Failed to submit feedback. Please try again.", {
        duration: 4000,
        position: "top-center",
      });
      return;
    }

    setErrors({});

    // Track FAQ feedback event with PostHog
    posthog?.capture("faq_feedback_submitted", {
      name: faqsData.name,
      email: faqsData.email,
      subject: faqsData.subject,
      description: faqsData.description,
      source: "faqs_page",
      form_type: "faq_feedback",
      timestamp: new Date().toISOString(),
    });

    toast.success("Feedback submitted successfully!", {
      duration: 5000,
      position: "top-right",
    });
    navigate("/");
  };

  return (
    <div className="mt-12">
      <Toaster />
      <div
        className="relative h-[560px] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('https://cdn.easyhyre.co/icons/home-page/faqs/hero.jpg')",
        }}
      >
        <Container>
          <div className="w-full max-w-5xl">
            <TextAnimate text="Who" className="text-indigo-500" />
            <div className="flex space-x-2 text-white text-4xl font-bold">
              <TextAnimate text="can" />
              <TextAnimate text="we" />
              <TextAnimate text="help" />
              <TextAnimate text="you?" />
            </div>
            <div className="mt-5 relative max-w-md">
              <input
                type="text"
                placeholder="Search support..."
                className="w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none"
              />
              <SearchIcon className="absolute right-3 top-3 text-gray-400" />
            </div>
          </div>
        </Container>
      </div>
      <div className="container mx-auto py-10">
        <h4 className="text-2xl font-bold text-center my-10">
          Frequently Asked Questions
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex flex-col space-y-2">
            {_FAQS.map((accordion) => (
              <details key={accordion.id} className="border rounded-md p-4">
                <summary className="font-semibold cursor-pointer flex justify-between">
                  {accordion.heading} <span className="text-gray-500">▼</span>
                </summary>
                <p className="mt-2 text-gray-600">{accordion.detail}</p>
              </details>
            ))}
          </div>
          <div className="flex flex-col space-y-3">
            <h4 className="text-2xl font-bold">
              Haven't found the right help?
            </h4>
            <input
              type="text"
              placeholder="Name"
              value={faqsData.name}
              onChange={handleChange("name")}
              className="p-2 border rounded-md"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}

            <input
              type="email"
              placeholder="Email"
              value={faqsData.email}
              onChange={handleChange("email")}
              className="p-2 border rounded-md"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}

            <input
              type="text"
              placeholder="Subject"
              value={faqsData.subject}
              onChange={handleChange("subject")}
              className="p-2 border rounded-md"
            />
            {errors.subject && (
              <p className="text-red-500 text-sm">{errors.subject}</p>
            )}

            <textarea
              placeholder="Enter your message here."
              value={faqsData.description}
              onChange={handleChange("description")}
              rows={4}
              className="p-2 border rounded-md"
            />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description}</p>
            )}

            <button
              onClick={handleSubmitFaqsQuery}
              className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
            >
              Submit Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

type TextAnimateProps = {
  text: string;
  className?: string;
};

const TextAnimate: React.FC<TextAnimateProps> = ({ text, className }) => {
  return (
    <span className={`text-4xl md:text-6xl font-bold ${className} `}>
      {text.split("").map((letter, index) => (
        <span
          key={index}
          className="opacity-1 animate-fadeIn inline-block"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {letter}
        </span>
      ))}
    </span>
  );
};
