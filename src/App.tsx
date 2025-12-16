import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ErrorBoundary } from "./components/ErrorBoundary";
// import { ReviewsSlider } from "./components/ReviewsSlider";
import { Reviews } from "./pages/Reviews";

import { Privacy } from "./pages/Privacy";
import { Terms } from "./pages/Terms";
import { Security } from "./pages/Security";
import { Demo } from "./pages/Demo";
import { BlogPost } from "./pages/BlogPost";
import { BlogList } from "./pages/BlogList";
import { CaseStudy } from "./pages/CaseStudy";
import { Comparison } from "./pages/Comparison";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/Home";
import { ExitIntentPopup } from "./components/ExitIntentPopup";
import { FloatingCTA } from "./components/FloatingCTA";
import { ScrollRestoration } from "./components/ScrollRestoration";
import Pricing from "./pages/Pricing";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import FAQS from "./pages/Faqs";
import Assessment from "./pages/Assessment";
import Interview from "./pages/Interview";
import { CookiePolicy } from "./pages/CookiePolicy";

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <Router>
          <ScrollRestoration />
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/reviews" element={<Reviews />} />
                {/* <Route path="/products" element={<Products />} /> */}
                <Route path="/products/assessment" element={<Assessment />} />
                <Route path="/products/interviews" element={<Interview />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/security" element={<Security />} />
                <Route path="/demo" element={<Demo />} />
                <Route path="/blog" element={<BlogList />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/case-studies/:slug" element={<CaseStudy />} />
                <Route path="/comparison" element={<Comparison />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/faqs" element={<FAQS />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />
              </Routes>
            </main>
            <Footer />
            <ExitIntentPopup />
            <FloatingCTA />
          </div>
        </Router>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
