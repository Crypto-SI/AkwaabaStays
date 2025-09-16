
"use client";

import Logo from "./logo";
import { Twitter, Instagram, Linkedin, Send } from "lucide-react";
import React, { useState, useEffect } from 'react';

const Footer = () => {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const socialLinks = [
    { icon: Twitter, href: "#" },
    { icon: Instagram, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Send, href: "#" },
  ];

  const legalLinks = [
    { name: "Terms & Conditions", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Disclaimers", href: "#" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground pt-12 pb-24 sm:pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-primary-foreground/70">
              Own a piece of paradise. Tokenized chalets in Ghana.
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold font-headline text-lg text-accent">Contact</h4>
              <a href="mailto:contact@akwaabastays.com" className="mt-2 block text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                contact@akwaabastays.com
              </a>
            </div>
             <div>
              <h4 className="font-bold font-headline text-lg text-accent">Legal</h4>
              <ul className="mt-2 space-y-1">
                {legalLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold font-headline text-lg text-accent">Follow Us</h4>
              <div className="mt-2 flex items-center gap-4">
                {socialLinks.map((social, index) => (
                  <a key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-accent transition-colors">
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-foreground/20 pt-6 text-center text-sm text-primary-foreground/50">
          <p>&copy; {year} Akwaaba Stays. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
