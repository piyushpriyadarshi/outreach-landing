import React from "react";
import { Link } from "react-router-dom";
import { Linkedin } from "lucide-react";

export function Footer() {
  const navigation = {
    product: [
      { name: "Assessment", href: "/products/assessment" },
      { name: "Interview", href: "/products/interviews" },
      { name: "Pricing", href: "/pricing" },
      { name: "Reviews", href: "/reviews" },
      // { name: "Documentation", href: "/docs" },
    ],
    company: [
      { name: "About", href: "/about" },
      // { name: "Blog", href: "/blog" },
      // { name: "Careers", href: "/careers" },
      // { name: "Press", href: "/press" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookie-policy" },
      { name: "Security", href: "/security" },
    ],
    social: [
      { name: "X", href: "https://twitter.com/easyhyre", icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x-twitter"> <path d="M8,2H3L16.7,22h5.1L8,2z"/> <line x1="2.3" y1="22.1" x2="10.2" y2="12.8"/> <line x1="19.8" y1="2" x2="13.3" y2="9.6"/> </svg> },
      { name: "LinkedIn", href: "https://www.linkedin.com/company/easyhyre/", icon: Linkedin },
    ],
  };

  return (
    <footer className="bg-gray-900" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg">
                {/* <Code2 */}
                <img src="https://easyhyrecdn.b-cdn.net/icons/easyhyre_logo_512x512.png"
                alt="Logo"
                width={100}
                height={100}
                style={{'width':'3rem','height':'3rem'}}
                className="h-6 w-6 text-white" />
              </div>
              {/* <span className="text-xl font-bold text-gray-900">EasyHyre</span> */}
            </div>
            <p className="text-sm leading-6 text-gray-300">
              Making hiring efficient, fair, and reliable for
              companies worldwide.
            </p>
            <div className="flex space-x-6">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-400 hover:text-gray-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">
                  Product
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.product.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        className="text-sm leading-6 text-gray-300 hover:text-white"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white">
                  Company
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.company.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        className="text-sm leading-6 text-gray-300 hover:text-white"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-6 text-white">
                Legal
              </h3>
              <ul role="list" className="mt-6 space-y-4">
                {navigation.legal.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className="text-sm leading-6 text-gray-300 hover:text-white"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-gray-400">
            &copy; {new Date().getFullYear()} EasyHyre. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
