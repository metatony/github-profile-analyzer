import { Separator } from "../ui/separator";
import { Instagram, LinkedinIcon, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import NewsLetterForm from "../forms/news-letter-form";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#1F1F1F]">
      <section className="bg-white dark:bg-[#1F1F1F] container mx-auto px-4 max-w-300 scroll-mt-32.5 lg:scroll-mt-37.5">
        {/* Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 justify-items-center py-19">
          {/* our address section */}
          <div className="space-y-3 w-full ">
            <h3 className="footer-header-text mb-5">Our Contact Info</h3>
            <div className="flex flex-col paragraph-text gap-1.5 md:gap-2.5">
              <p className="paragraph-text">+(0) 123456789</p>

              <p className="paragraph-text">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim
                nemo architecto sed corporis eum ex ratione?
              </p>

              <p className="paragraph-text">info@mail.com</p>

              <div className="mt-5 flex items-center gap-4">
                {/* email */}
                <a
                  href="mailto:info@mail.com"
                  aria-label="ACME"
                  className="hover:opacity-80 transition"
                >
                  <Mail className="text-[#59B233] dark:text-[#FCC200] w-4 h-4" />
                </a>

                {/* address */}
                <a
                  href="googlemaps link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View address on Google Maps"
                  className="hover:opacity-80 transition"
                >
                  <MapPin className="text-[#59B233] dark:text-[#FCC200] w-4 h-4" />
                </a>

                {/* Phone */}
                <a
                  href="tel:+2347056221950"
                  aria-label="Call ACME"
                  className="hover:opacity-80 transition"
                >
                  <Phone className="text-[#59B233] dark:text-[#FCC200] w-4 h-4" />
                </a>

                {/* LinkedIn */}
                <a
                  href="linkedin link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit ACME on LinkedIn"
                  className="hover:opacity-80 transition"
                >
                  <LinkedinIcon className="text-[#59B233] dark:text-[#FCC200] w-4 h-4" />
                </a>

                {/* Instagram */}
                <a
                  href="instagram link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit ACME on Instagram"
                  className="hover:opacity-80 transition"
                >
                  <Instagram className="text-[#59B233] dark:text-[#FCC200] w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* quick links section */}
          <div className="w-full">
            <h3 className="footer-header-text mb-5">Quick Links</h3>
            <div className="flex flex-col paragraph-text gap-1.5 md:gap-2.5">
              <a href="#about" className="cursor-pointer">
                About Us
              </a>
              <a href="#services" className="cursor-pointer">
                Our Services
              </a>
              <a href="#contact" className="cursor-pointer">
                Contact Us
              </a>
              <a href="#motivation" className="cursor-pointer">
                Motivation
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col w-full space-y-4 ">
            <h3 className="footer-header-text">Get The Latest News From Us</h3>
            <p className="paragraph-text">
              Subscribe to our newsletter to stay updated on the latest news and
              offers.
            </p>
            {/* form */}
            <div
              className="w-full max-w-md"
              aria-label="subscribe to newsletter"
            >
              <NewsLetterForm />
            </div>
          </div>
        </div>

        {/* Copyright */}
      </section>
      <Separator />
      <div className="w-full py-5 paragraph-text text-xs container mx-auto px-4 max-w-300 ">
        <p>© 2026 ACME. All rights reserved.</p>
      </div>
    </footer>
  );
}
