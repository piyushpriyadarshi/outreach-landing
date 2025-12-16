import React from "react";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import { Container } from "@mui/material";

const members = [
  {
    id: 1,
    name: "Piyush Priyadarshi",
    role: "Manager",
    avatarUrl: "https://avatars.githubusercontent.com/u/43385182?v=4",
  },
  {
    id: 2,
    name: "Divyesh Mavadiya",
    role: "Lead Developer",
    avatarUrl:
      "https://avatars.githubusercontent.com/u/74129812?s=400&u=0a526e466bc8ebe3563e038c3631e4cbc7728922&v=4",
  },
];

const socials = [
  { name: "LinkedIn", icon: <LinkedInIcon />, color: "#0e76a8" },
  { name: "Twitter", icon: <TwitterIcon />, color: "#1DA1F2" },
  { name: "Facebook", icon: <FacebookIcon />, color: "#4267B2" },
  {
    name: "Instagram",
    icon: <InstagramIcon />,
    color: "#E1306C",
  },
];

type Member = {
  id: number;
  name: string;
  role: string;
  avatarUrl: string;
};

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
            <TextAnimate text="Who" className="text-blue-500" />
            <br />
            <div className="inline-flex space-x-2">
              <TextAnimate text="we" />
              <TextAnimate text="are" />
              <TextAnimate text="us?" />
            </div>
            <p className="mt-3 text-lg font-bold text-[30px]">
              Let&apos;s hire efficient people through <br /> our platform
            </p>
          </div>
        </Container>
      </div>

      <div className="text-center py-20">
        <p className="text-gray-500 uppercase">Dream team</p>
        <h3 className="text-3xl font-bold my-3">Great team is the key</h3>
        <p className="max-w-lg mx-auto text-gray-600">
          EasyHyre will provide you support if you have any problems, our
          support team will reply within a day and we also have detailed
          documentation.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-10">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
};

const MemberCard: React.FC<{ member: Member }> = ({ member }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg text-center p-6 w-60">
      <img
        src={member.avatarUrl}
        alt={member.name}
        className="w-full h-auto rounded-lg"
      />
      <h4 className="mt-4 font-semibold text-lg">{member.name}</h4>
      <p className="text-gray-500 text-sm mb-4">{member.role}</p>
      <div className="flex justify-center space-x-3">
        {socials.map((social) => (
          <a
            key={social.name}
            href="#"
            className="text-lg p-2 rounded-full hover:bg-opacity-10"
            style={{
              color: social.color,
              backgroundColor: `${social.color}10`,
            }}
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
