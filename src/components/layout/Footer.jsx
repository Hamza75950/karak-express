import Image from "next/image";
import Link from "next/link";
import { Music2, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-500 py-10">
      <div className="border-t border-primary mt-8 pt-4 text-center text-sm text-gray-500"></div>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src="/logo.png" alt="Company Logo" width={40} height={40} />
            <span className="text-primary text-xl font-semibold">
              Karak Express
            </span>
          </div>
          <p className="text-sm text-gray-400">
            We provide high-quality services to help your business grow and
            connect with customers worldwide.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <Link href="https://www.tiktok.com" target="_blank">
              <Image
                src="/tik-tok.png"
                alt="Company Logo"
                width={25}
                height={25}
              />
            </Link>
            <Link href="https://www.instagram.com" target="_blank">
              {/* <Image className="hover:text-white cursor-pointer" /> */}
              <Image
                src="/instagram.png"
                alt="Company Logo"
                width={25}
                height={25}
              />
            </Link>
            <Link
              href="https://www.facebook.com"
              target="_blank"
              className="hover:text-white cursor-pointer"
            >
              <Image
                src="/facebook.png"
                alt="Company Logo"
                width={25}
                height={25}
              />
            </Link>
            <Link
              href="https://wa.me/1234567890"
              target="_blank"
              className="hover:text-white cursor-pointer"
            >
              <Image
                src="/whatsapp.png"
                alt="Company Logo"
                width={25}
                height={25}
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary mt-8 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Vertexa. All rights reserved.
      </div>
    </footer>
  );
}
