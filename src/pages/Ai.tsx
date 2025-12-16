import React from 'react';

const Ai = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">easyhyre AI</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 p-4 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                We have AI capability to create MCQ, coding and bulk questions for now.
              </h2>
              <p className="text-gray-600">
                We will add support for creating tests and automated video interviews in coming days.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Ai;
