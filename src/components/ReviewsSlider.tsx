import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, Linkedin, Quote } from 'lucide-react';
import { Review } from '../types/review';

interface ReviewsSliderProps {
  reviews: Review[];
}

export function ReviewsSlider({ reviews }: ReviewsSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const homePageReviews = reviews.filter(review => review.showOnHomePage);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === homePageReviews.length - 1 ? 0 : prevIndex + 1
    );
  }, [homePageReviews.length]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? homePageReviews.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Trusted by Engineering Leaders
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Discover why top tech companies choose EasyHyre for their technical assessments
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div className="relative h-[400px]">
              {homePageReviews.map((review, index) => (
                <div
                  key={review.id}
                  className={`absolute w-full transition-all duration-500 ${
                    index === currentIndex 
                      ? 'opacity-100 translate-x-0' 
                      : index < currentIndex 
                        ? 'opacity-0 -translate-x-full' 
                        : 'opacity-0 translate-x-full'
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-xl p-8 mx-auto max-w-3xl">
                    <Quote className="h-12 w-12 text-indigo-500 mb-6" />
                    <p className="text-xl text-gray-700 mb-6 italic">
                      "{review.feedback}"
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {review.photoUrl ? (
                          <img
                            src={review.photoUrl}
                            alt={review.name}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-2xl text-indigo-700">
                              {review.name[0]}
                            </span>
                          </div>
                        )}
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900">
                            {review.name}
                          </h3>
                          <p className="text-gray-600">
                            {review.position} at {review.company}
                          </p>
                        </div>
                      </div>
                      <a
                        href={review.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:text-indigo-800"
                      >
                        <Linkedin className="w-6 h-6" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <ArrowRight className="w-6 h-6 text-gray-600" />
          </button>

          <div className="flex justify-center mt-8 gap-2">
            {homePageReviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-indigo-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}