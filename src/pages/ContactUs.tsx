import { Container } from "@mui/material";
import React, { useState } from "react";
import { z } from "zod";
import { usePostHog } from "posthog-js/react";
import toast, { Toaster } from "react-hot-toast";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactUsData = z.infer<typeof contactSchema>;

const ContactUs = () => {
  const posthog = usePostHog();
  const [contactUsData, setContactUsData] = useState<ContactUsData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange =
    (fieldName: keyof ContactUsData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setContactUsData({ ...contactUsData, [fieldName]: event.target.value });
    };

  const handleSubmitContactUsQuery = async () => {
    const result = contactSchema.safeParse(contactUsData);
    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        newErrors[issue.path[0]] = issue.message;
      });
      setErrors(newErrors);
      toast.error("Please fix the form errors and try again.", {
        duration: 4000,
        position: "top-center",
      });
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    const { name, email, phone, subject, message } = contactUsData;

    try {
      // Track contact request event with PostHog
      posthog?.capture("contact_request_submitted", {
        name,
        email,
        phone,
        subject,
        message,
        source: "contact_us_page",
        form_type: "contact",
        timestamp: new Date().toISOString(),
      });
      
      toast.success("Contact request submitted successfully! We'll be in touch soon.", {
        duration: 5000,
        position: "top-center",
      });
      setIsSubmitted(true);
      
    } catch (error) {
      console.error("An error occurred:", error);
      toast.error("Something went wrong. Please try again.", {
        duration: 4000,
        position: "top-center",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="mt-12 text-center py-16">
        <h2 className="text-2xl font-bold mb-4">
          Thank You for contacting Easyhyre,
        </h2>
        <p>Our support team will reach out to you shortly!</p>
      </div>
    );
  }

  return (
    <div className="mt-12">
      <Toaster />
      <div
        className="relative bg-cover bg-center py-16 md:h-[560px]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('https://cdn.easyhyre.co/icons/home-page/contact/hero.jpg')",
        }}
      >
        <Container>
          <div className="container mx-auto text-white text-center md:text-left relative md:absolute md:bottom-20">
            <TextAnimate text="Contact" className="text-indigo-500" />
            <div className="flex space-x-2 text-white text-4xl font-bold">
              <TextAnimate text="Us" />
            </div>
          </div>
        </Container>
      </div>

      <div className="container mx-auto py-16 grid grid-cols-1 md:grid-cols-1 gap-10">
        <div>
          <h4 className="text-2xl font-bold mb-5">
            Feel free to contact us.
            <br /> We’ll be glad to hear from you, buddy.
          </h4>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              value={contactUsData.name}
              onChange={handleChange("name")}
              className="w-full p-3 border border-gray-300 rounded-md"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}
            <input
              type="email"
              placeholder="Email"
              value={contactUsData.email}
              onChange={handleChange("email")}
              className="w-full p-3 border border-gray-300 rounded-md"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
            <input
              type="tel"
              placeholder="Phone"
              value={contactUsData.phone}
              onChange={handleChange("phone")}
              className="w-full p-3 border border-gray-300 rounded-md"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone}</p>
            )}
            <input
              type="text"
              placeholder="Subject"
              value={contactUsData.subject}
              onChange={handleChange("subject")}
              className="w-full p-3 border border-gray-300 rounded-md"
            />
            {errors.subject && (
              <p className="text-red-500 text-sm">{errors.subject}</p>
            )}
            <textarea
              placeholder="Enter your message here."
              value={contactUsData.message}
              onChange={handleChange("message")}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-md"
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm">{errors.message}</p>
            )}
          </div>
          <button
            onClick={handleSubmitContactUsQuery}
            disabled={isSubmitting}
            className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-md bg-indigo-600 hover:bg-blue-700"
          >
            {isSubmitting ? "Submitting..." : "Submit Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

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
