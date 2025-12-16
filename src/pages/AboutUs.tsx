import React from "react";
import { Container } from "@mui/material";


type Member = {
  id: number;
  name: string;
  role: string;
  avatarUrl: string;
};


const AboutUs: React.FC = () => {
  return (
    <div className="mt-12">
      <div
        className="relative bg-cover bg-center h-[560px] flex items-center text-left text-white px-10 "
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('https://cdn.easyhyre.co/icons/home-page/contact/hero.jpg')",
        }}
      >
        <Container>
          <div className="w-full max-w-5xl">
            <h1 className="text-4xl md:text-6xl font-bold text-blue-500">
              About EasyHyre
            </h1>
            <p className="mt-3 text-lg font-bold text-[30px]">
              EasyHyre is a next-generation hiring assessment platform designed
              to simplify and strengthen the recruitment process. We help
              organizations identify the right talent through intelligent,
              skill-based evaluations that go beyond resumes and gut feeling.
            </p>
          </div>
        </Container>
      </div>

      <div className="text-center py-20">
        <p className="text-gray-500 uppercase">Our Mission</p>
        <h3 className="text-3xl font-bold my-3">
          Our platform enables hiring teams to conduct customizable online
          assessments and streamline their interviews. With a focus on
          accuracy, efficiency, and fairness, EasyHyre ensures that every
          hiring decision is backed by real performance data.
        </h3>
        <p className="max-w-lg mx-auto text-gray-600">
          We’re here to support:
        </p>
        <ul className="max-w-lg mx-auto text-gray-600 list-disc list-inside">
          <li>Recruiters looking to hire faster and smarter</li>
          <li>Hiring managers wanting deeper candidate insights</li>
          <li>
            Companies aiming to build high-performing teams with confidence
          </li>
        </ul>
        <p className="max-w-lg mx-auto text-gray-600 mt-4">
          At EasyHyre, we believe great hiring should be effortless,
          insightful, and impactful.
        </p>
      </div>
    </div>
  );
};


export default AboutUs;
