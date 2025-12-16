import { useState } from "react";
import { Linkedin, Send, Search, X, Star, Filter, ChevronDown, ThumbsUp, Building, Briefcase, User, Link, MessageSquare } from "lucide-react";
import { reviews } from "../data/reviews";
import { SEO } from "../components/SEO";

export function Reviews() {
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({
    company: "",
    position: "",
  });
  const [showFilters, setShowFilters] = useState(false);

  // Get unique companies and positions for filters
  const companies = [...new Set(reviews.map((review) => review.company))];
  const positions = [...new Set(reviews.map((review) => review.position))];

  const filteredReviews = reviews.filter((review) => {
    const matchesCompany =
      !filters.company || review.company === filters.company;
    const matchesPosition =
      !filters.position || review.position === filters.position;
    return matchesCompany && matchesPosition;
  });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle review submission logic here
    setShowForm(false);
  };

  return (
    <>
      <SEO
        title="Customer Reviews & Success Stories"
        description="Read success stories from engineering leaders who have transformed their hiring process with EasyHyre's  assessment platform."
        canonical="https://easyhyre.com/reviews"
        type="article"
      />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-indigo-700 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Success Stories from Enterprise Leaders
              </h1>
              <p className="text-xl opacity-90 mb-8">
                See how leading companies transform their  hiring processes with EasyHyre
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center px-6 py-3 text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-700 shadow-md transition-all"
              >
                <Send className="w-5 h-5 mr-2" />
                Share Your Success Story
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-1">{reviews.length}+</div>
              <div className="text-gray-600">Success Stories</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-1">97%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-1">500+</div>
              <div className="text-gray-600">Enterprise Users</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-1">4.9</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>

          {/* Filter Button (Mobile) */}
          <div className="md:hidden mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex items-center">
                <Filter className="w-5 h-5 text-gray-500 mr-2" />
                <span>Filter Reviews</span>
              </div>
              <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${showFilters ? 'transform rotate-180' : ''}`} />
            </button>
          </div>

          {/* Filters */}
          <div className={`bg-white rounded-xl shadow-sm p-6 mb-8 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="flex items-center mb-4">
              <Filter className="w-5 h-5 text-indigo-600 mr-2" />
              <h2 className="text-lg font-medium">Filter Testimonials</h2>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company
                </label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <select
                    value={filters.company}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, company: e.target.value }))
                    }
                    className="w-full py-2.5 pl-10 pr-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="">All Companies</option>
                    {companies.map((company) => (
                      <option key={company} value={company}>
                        {company}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Position
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <select
                    value={filters.position}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        position: e.target.value,
                      }))
                    }
                    className="w-full py-2.5 pl-10 pr-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="">All Positions</option>
                    {positions.map((position) => (
                      <option key={position} value={position}>
                        {position}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results count */}
          <div className="flex items-center justify-between mb-8">
            <div className="text-sm text-gray-600">
              Showing <span className="font-semibold">{filteredReviews.length}</span> testimonials
              {(filters.company || filters.position) && " with selected filters"}
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="hidden md:inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              <Send className="w-4 h-4 mr-2" />
              Share Your Experience
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredReviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all border border-gray-100"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    {review.photoUrl ? (
                      <img
                        src={review.photoUrl}
                        alt={review.name}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center">
                        <span className="text-xl font-medium text-indigo-700">
                          {review.name[0]}
                        </span>
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-gray-900">
                        {review.name}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {review.position} at {review.company}
                      </p>
                      <div className="flex mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={16} 
                            className="text-yellow-400 fill-yellow-400" 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{review.feedback}"</p>
                  <div className="flex items-center justify-between">
                    <a
                      href={review.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                    >
                      <Linkedin className="w-4 h-4 mr-1.5" />
                      Connect
                    </a>
                    <button className="inline-flex items-center text-gray-500 hover:text-gray-700 text-sm">
                      <ThumbsUp className="w-4 h-4 mr-1.5" />
                      Helpful
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Modal for submitting review */}
          {showForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl max-w-lg w-full p-0 shadow-xl">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <h2 className="text-xl font-bold text-gray-900">Share Your Success Story</h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-gray-400 hover:text-gray-500 focus:outline-none p-1 rounded-full hover:bg-gray-100"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <form onSubmit={handleSubmitReview} className="p-6">
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="text"
                          required
                          placeholder="John Smith"
                          className="pl-10 py-2.5 block w-full rounded-lg border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Position
                        </label>
                        <div className="relative">
                          <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="text"
                            required
                            placeholder="CTO"
                            className="pl-10 py-2.5 block w-full rounded-lg border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Company
                        </label>
                        <div className="relative">
                          <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="text"
                            required
                            placeholder="Acme Inc."
                            className="pl-10 py-2.5 block w-full rounded-lg border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        LinkedIn URL
                      </label>
                      <div className="relative">
                        <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="url"
                          required
                          placeholder="https://linkedin.com/in/johnsmith"
                          className="pl-10 py-2.5 block w-full rounded-lg border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Your Experience with EasyHyre
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-3 text-gray-400" size={18} />
                        <textarea
                          required
                          rows={4}
                          placeholder="Share how EasyHyre helped improve your hiring process..."
                          className="pl-10 py-2.5 block w-full rounded-lg border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your Rating
                      </label>
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <button
                            key={rating}
                            type="button"
                            className="p-1 focus:outline-none"
                          >
                            <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm"
                    >
                      Submit Review
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}