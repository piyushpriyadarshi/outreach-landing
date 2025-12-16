import React from 'react';
import { Link } from 'react-router-dom';
import { Building, TrendingUp, Target, CheckCircle2, Quote } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SchemaOrg } from '../components/SchemaOrg';

interface CaseStudyTemplateProps {
  study: {
    title: string;
    company: string;
    industry: string;
    challenge: string;
    solution: string;
    results: {
      timeToHire: string;
      candidateQuality: string;
      hiringManagerSatisfaction: string;
    };
    testimonial: {
      quote: string;
      author: string;
      position: string;
    };
    slug: string;
  };
}

export function CaseStudyTemplate({ study }: CaseStudyTemplateProps) {
  return (
    <>
      <SEO 
        title={`${study.company} Success Story - EasyHyre Case Study`}
        description={`Learn how ${study.company} transformed their technical hiring process with EasyHyre's assessment platform.`}
        canonical={`https://easyhyre.com/case-studies/${study.slug}`}
        type="article"
      />
      <SchemaOrg
        type="Article"
        url={`https://easyhyre.com/case-studies/${study.slug}`}
        title={study.title}
        description={`Case study showing how ${study.company} improved their hiring process with EasyHyre`}
      />
      <article className="min-h-screen bg-gray-50 pt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-500">
              <li><Link to="/" className="hover:text-gray-700">Home</Link></li>
              <li>/</li>
              <li><Link to="/case-studies" className="hover:text-gray-700">Case Studies</Link></li>
              <li>/</li>
              <li className="text-gray-900">{study.company}</li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{study.title}</h1>
            <div className="flex items-center gap-4 text-gray-600">
              <div className="flex items-center">
                <Building className="w-5 h-5 mr-2" />
                <span>{study.company}</span>
              </div>
              <div className="flex items-center">
                <Target className="w-5 h-5 mr-2" />
                <span>{study.industry}</span>
              </div>
            </div>
          </header>

          {/* Challenge Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">The Challenge</h2>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <p className="text-gray-700">{study.challenge}</p>
            </div>
          </section>

          {/* Solution Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Solution</h2>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <p className="text-gray-700">{study.solution}</p>
            </div>
          </section>

          {/* Results Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">The Results</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  <h3 className="font-semibold text-gray-900">Time to Hire</h3>
                </div>
                <p className="text-2xl font-bold text-green-600">{study.results.timeToHire}</p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                  <h3 className="font-semibold text-gray-900">Candidate Quality</h3>
                </div>
                <p className="text-2xl font-bold text-green-600">{study.results.candidateQuality}</p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Target className="w-6 h-6 text-green-600" />
                  <h3 className="font-semibold text-gray-900">Manager Satisfaction</h3>
                </div>
                <p className="text-2xl font-bold text-green-600">{study.results.hiringManagerSatisfaction}</p>
              </div>
            </div>
          </section>

          {/* Testimonial */}
          <section className="mb-12">
            <div className="bg-indigo-50 rounded-lg p-8">
              <Quote className="w-12 h-12 text-indigo-600 mb-4" />
              <blockquote className="text-xl text-gray-900 italic mb-6">
                "{study.testimonial.quote}"
              </blockquote>
              <div>
                <div className="font-medium text-gray-900">{study.testimonial.author}</div>
                <div className="text-gray-600">{study.testimonial.position}</div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Transform Your Hiring Process?</h2>
            <Link
              to="/demo"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Schedule a Demo
            </Link>
          </section>
        </div>
      </article>
    </>
  );
}