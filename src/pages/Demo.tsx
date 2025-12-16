import React, { useState } from 'react';
import { Calendar, Mail, Building, Users, Phone, MessageSquare, Play, ArrowRight, Loader2 } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { z } from 'zod';

// Form validation schema
const demoFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().min(2, 'Company name must be at least 2 characters'),
  teamSize: z.string().min(1, 'Please select a team size'),
  phone: z.string().regex(/^\+?[\d\s-()]{10,}$/, 'Please enter a valid phone number'),
  message: z.string().optional()
});

type DemoFormData = z.infer<typeof demoFormSchema>;

// Simulated API call
const submitDemoRequest = async (data: DemoFormData): Promise<{ success: boolean }> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Simulate success (90% of the time) or failure (10% of the time)
  if (Math.random() > 0.1) {
    return { success: true };
  }
  throw new Error('Failed to schedule demo. Please try again.');
};

export function Demo() {
  const [formData, setFormData] = useState<DemoFormData>({
    name: '',
    email: '',
    company: '',
    teamSize: '',
    phone: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (field: keyof DemoFormData, value: string) => {
    try {
      demoFormSchema.shape[field].parse(value);
      setErrors(prev => ({ ...prev, [field]: undefined }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors(prev => ({ ...prev, [field]: error.errors[0].message }));
      }
    }
  };

  const handleChange = (field: keyof DemoFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    validateField(field, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate all fields
      const validatedData = demoFormSchema.parse(formData);
      
      // Submit form
      const result = await submitDemoRequest(validatedData);
      
      if (result.success) {
        toast.success("Demo scheduled successfully! We'll be in touch soon.", {
          duration: 5000,
          position: 'top-center',
        });
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          company: '',
          teamSize: '',
          phone: '',
          message: ''
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<Record<keyof DemoFormData, string>> = {};
        error.errors.forEach(err => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof DemoFormData] = err.message;
          }
        });
        setErrors(newErrors);
        toast.error('Please fix the form errors and try again.', {
          duration: 4000,
          position: 'top-center',
        });
      } else {
        toast.error('Failed to schedule demo. Please try again.', {
          duration: 4000,
          position: 'top-center',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Toaster />
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              See EasyHyre in Action
            </h1>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Schedule a personalized demo with our product experts
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 items-start">
          {/* Video Section */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 mb-8">
              <div className="relative aspect-video overflow-hidden rounded-lg">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
                  alt="Platform Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
                  <button className="bg-white/90 hover:bg-white p-4 rounded-full transition-colors">
                    <Play className="h-8 w-8 text-indigo-600" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-2 rounded-lg mt-1">
                  <Calendar className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Flexible Scheduling</h3>
                  <p className="text-gray-600">Choose a time that works best for your team</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-2 rounded-lg mt-1">
                  <Users className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Personalized Demo</h3>
                  <p className="text-gray-600">Get a customized walkthrough based on your needs</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-2 rounded-lg mt-1">
                  <MessageSquare className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Q&A Session</h3>
                  <p className="text-gray-600">Get all your questions answered by our experts</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="order-1 lg:order-2">
            <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Schedule Your Demo</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={`block w-full rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 ${
                        errors.name 
                          ? 'border-red-300 focus:border-red-300' 
                          : 'border-gray-300 focus:border-indigo-500'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Work Email
                  </label>
                  <div className="mt-1">
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`block w-full rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 ${
                        errors.email 
                          ? 'border-red-300 focus:border-red-300' 
                          : 'border-gray-300 focus:border-indigo-500'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                    Company Name
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      className={`block w-full rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 ${
                        errors.company 
                          ? 'border-red-300 focus:border-red-300' 
                          : 'border-gray-300 focus:border-indigo-500'
                      }`}
                    />
                    {errors.company && (
                      <p className="mt-1 text-sm text-red-600">{errors.company}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="teamSize" className="block text-sm font-medium text-gray-700">
                    Team Size
                  </label>
                  <div className="mt-1">
                    <select
                      id="teamSize"
                      value={formData.teamSize}
                      onChange={(e) => handleChange('teamSize', e.target.value)}
                      className={`block w-full rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 ${
                        errors.teamSize 
                          ? 'border-red-300 focus:border-red-300' 
                          : 'border-gray-300 focus:border-indigo-500'
                      }`}
                    >
                      <option value="">Select team size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-500">201-500 employees</option>
                      <option value="501+">501+ employees</option>
                    </select>
                    {errors.teamSize && (
                      <p className="mt-1 text-sm text-red-600">{errors.teamSize}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <div className="mt-1">
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className={`block w-full rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 ${
                        errors.phone 
                          ? 'border-red-300 focus:border-red-300' 
                          : 'border-gray-300 focus:border-indigo-500'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                    Additional Information
                  </label>
                  <div className="mt-1">
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5 mr-2" />
                      Scheduling...
                    </>
                  ) : (
                    <>
                      Schedule Demo
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}