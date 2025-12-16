import { Container } from "@mui/material";
import React, { useState } from "react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  description: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactUsData = z.infer<typeof contactSchema>;

const CONTACTS = [
  {
    country: "Bihar",
    address: "508 Bridle Avenue Newnan, GA 30263",
    phoneNumber: "+91-7978003492",
  },
  {
    country: "Gujarat",
    address: "508 Bridle Avenue Newnan, GA 30263",
    phoneNumber: "+91-7490918087",
  },
];

const ContactUs = () => {
  const [contactUsData, setContactUsData] = useState<ContactUsData>({
    name: "",
    email: "",
    subject: "",
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange =
    (fieldName: keyof ContactUsData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setContactUsData({ ...contactUsData, [fieldName]: event.target.value });
    };

  const handleSubmitContactUsQuery = () => {
    const result = contactSchema.safeParse(contactUsData);
    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        newErrors[issue.path[0]] = issue.message;
      });
      setErrors(newErrors);
      return;
    }
    console.log("Successfully submitted", contactUsData);
    setErrors({});
  };

  return (
    <div className="mt-12">
      <div
        className="relative bg-cover bg-center py-16 md:h-[560px]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('https://cdn.easyhyre.co/icons/home-page/contact/hero.jpg')",
        }}
      >
        <Container>
          <div className="container mx-auto text-white text-center md:text-left relative md:absolute md:bottom-20">
            <TextAnimate text="Where" className="text-indigo-500" />
            <div className="flex space-x-2 text-white text-4xl font-bold">
              <TextAnimate text="to" />
              <TextAnimate text="find" />
              <TextAnimate text="us ?" />
            </div>
            <div className="mt-5 flex flex-col md:flex-row md:space-x-10">
              {CONTACTS.map((contact) => (
                <div key={contact.country} className="max-w-xs">
                  <h6 className="font-bold text-lg">{contact.country}</h6>
                  <p className="text-gray-300 text-sm">{contact.address}</p>
                  <p className="text-gray-300 text-sm">{contact.phoneNumber}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <div className="container mx-auto py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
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
              value={contactUsData.description}
              onChange={handleChange("description")}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-md"
            ></textarea>
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description}</p>
            )}
          </div>
          <button
            onClick={handleSubmitContactUsQuery}
            className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-md bg-indigo-600 hover:bg-blue-700"
          >
            Submit Now
          </button>
        </div>
        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14873.550757242483!2d69.95329745379235!3d21.25611608522113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bfd60baede42ca9%3A0x25446877d7451317!2sMadhavpur%2C%20Gujarat%20362230!5e0!3m2!1sen!2sin!4v1731162379624!5m2!1sen!2sin"
            width="100%"
            className="border-0 w-full h-80"
            allowFullScreen
            loading="lazy"
          ></iframe>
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
