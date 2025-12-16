import React, { useState } from "react";
import { Calendar, Users, MessageSquare, CheckCircle } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { z } from "zod";
import {
  sendContactEmail,
  EmailConfig,
  FormData as EmailFormData,
} from "../utils/email";

const demoFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().min(2, "Company name must be at least 2 characters"),
  phone: z
    .string()
    .regex(/^\+?[\d\s-()]{10,}$/, "Please enter a valid phone number"),
  teamSize: z.string().optional(),
  message: z.string().optional(),
});

type DemoFormData = z.infer<typeof demoFormSchema>;

export function Demo() {
  const [formData, setFormData] = useState<DemoFormData>({
    name: "",
    email: "",
    company: "",
    teamSize: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof DemoFormData, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateField = (field: keyof DemoFormData, value: string) => {
    try {
      demoFormSchema.shape[field].parse(value);
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors((prev) => ({ ...prev, [field]: error.errors[0].message }));
      }
    }
  };

  const handleChange = (field: keyof DemoFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    validateField(field, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const validatedData = demoFormSchema.parse(formData);

      const emailConfig: EmailConfig = {
        apiKey:
          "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",
        senderName: "NoReply",
        senderEmail: "piyush@easyhyre.co",
        recipientEmail: "priyadarship4@gmail.com",
        recipientName: "Piyush",
      };

      const emailFormData: EmailFormData = {
        name: validatedData.name,
        email: validatedData.email,
        phone: validatedData.phone,
        company: validatedData.company,
        type: "demo",
        source: "landing_page",
        metadata: {
          teamSize: validatedData.teamSize,
          message: validatedData.message,
        },
      };

      const result = await sendContactEmail(
        emailFormData,
        emailConfig,
        "demo"
      );

      if (result.success) {
        toast.success("Demo scheduled successfully!", {
          duration: 5000,
          position: "top-center",
        });
        setIsSubmitted(true);
      } else {
        toast.error("Failed to schedule demo. Please try again.", {
          duration: 4000,
          position: "top-center",
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<Record<keyof DemoFormData, string>> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof DemoFormData] = err.message;
          }
        });
        setErrors(newErrors);
        toast.error("Please fix the form errors and try again.", {
          duration: 4000,
          position: "top-center",
        });
      } else {
        toast.error("Failed to schedule demo. Please try again.", {
          duration: 4000,
          position: "top-center",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Toaster />
      <div className="bg-white mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            See EasyHyre in Action
          </h1>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Schedule a personalized demo with our product experts
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8 flex justify-center">
        <div className="grid gap-8 lg:grid-cols-1 items-start w-full max-w-4xl">
          {/* Video Section */}
          <div className="order-2 lg:order-1 hidden">
            <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 mb-8">
              <div className="relative aspect-video overflow-hidden rounded-lg">
                {/* <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
                  alt="Platform Preview"
                  className="w-full h-full object-cover"
                /> */}
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/_oIwPSJr1B4?si=xaAz3Dj-HvYAe-KW"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    display: "block",
                  }}
                ></iframe>
                {/* <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
                  <button className="bg-white/90 hover:bg-white p-4 rounded-full transition-colors">
                    <Play className="h-8 w-8 text-indigo-600" />
                  </button>
                </div> */}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-2 rounded-lg mt-1">
                  <Calendar className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Flexible Scheduling
                  </h3>
                  <p className="text-gray-600">
                    Choose a time that works best for your team
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-2 rounded-lg mt-1">
                  <Users className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Personalized Demo
                  </h3>
                  <p className="text-gray-600">
                    Get a customized walkthrough based on your needs
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-2 rounded-lg mt-1">
                  <MessageSquare className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Q&A Session
                  </h3>
                  <p className="text-gray-600">
                    Get all your questions answered by our experts
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 w-full flex justify-center">
            <div
              className={`transition-transform transform w-full max-w-lg ${
                isSubmitted ? "rotate-y-180" : ""
              }`}
            >
              {!isSubmitted ? (
                <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className="block w-full rounded-md border border-gray-300 shadow-sm py-2 pl-3 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Work Email <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={(e) =>
                              handleChange("email", e.target.value)
                            }
                            className="block w-full py-2 pl-3 rounded-md shadow-sm border border-gray-300 focus:ring-2 focus:ring-indigo-500"
                          />
                          {errors.email && (
                            <p className="mt-1 text-sm text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="company"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Company Name <span className="text-red-500">*</span>
                        </label>
                        <div className="mt-1">
                          <input
                            type="text"
                            id="company"
                            value={formData.company}
                            onChange={(e) =>
                              handleChange("company", e.target.value)
                            }
                            className="block w-full py-2 pl-3 rounded-md shadow-sm border border-gray-300 focus:ring-2 focus:ring-indigo-500"
                          />
                          {errors.company && (
                            <p className="mt-1 text-sm text-red-600">
                              {errors.company}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <div className="mt-1">
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) =>
                            handleChange("phone", e.target.value)
                          }
                          className="block w-full py-2 pl-3 rounded-md shadow-sm border border-gray-300 focus:ring-2 focus:ring-indigo-500"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="teamSize"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Team Size
                      </label>
                      <div className="mt-1">
                        <select
                          id="teamSize"
                          value={formData.teamSize}
                          onChange={(e) =>
                            handleChange("teamSize", e.target.value)
                          }
                          className="block w-full py-2 pl-3 rounded-md shadow-sm border border-gray-300 focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="">Select team size</option>
                          <option value="1-10">1-10 employees</option>
                          <option value="11-50">11-50 employees</option>
                          <option value="51-200">51-200 employees</option>
                          <option value="201-500">201-500 employees</option>
                          <option value="501+">501+ employees</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Additional Information
                      </label>
                      <div className="mt-1">
                        <textarea
                          id="message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) =>
                            handleChange("message", e.target.value)
                          }
                          className="block w-full py-2 pl-3 rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:border-indigo-500 focus:ring-indigo-500"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-indigo-600 text-white py-2 rounded-md"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Scheduling..." : "Schedule Demo"}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="bg-green-50 rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col items-center justify-center text-center">
                  <CheckCircle className="h-12 w-12 text-green-600 mb-4" />
                  <h2 className="text-2xl font-bold text-green-700">
                    Thank You!
                  </h2>
                  <p className="text-green-600">
                    Thank you for scheduling a demo with us! We're excited to show you how Easyhyre can help your team. A member of our team will be in touch with you shortly to confirm the demo details. In the meantime, feel free to reach out to us at support@easyhyre.co if you have any questions. Looking forward to speaking with you soon!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
