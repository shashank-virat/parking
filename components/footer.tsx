import React from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Info,
  FileText,
  Shield,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gradient-to-t from-gray-900 to-black pt-16 pb-8 px-4 sm:px-6 lg:px-8 text-gray-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
          {/* Contact Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            </div>
            <div className="space-y-2">
              <p className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4" />
                +1 (555) 123-4567
              </p>
              <p className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4" />
                support@findmyparking.com
              </p>
              <p className="flex items-center gap-2 hover:text-white transition-colors">
                <MapPin className="h-4 w-4" />
                123 Parking Lane, City
              </p>
            </div>
          </div>

          {/* Resources Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="h-6 w-6 text-green-400" />
              <h3 className="text-lg font-semibold text-white">Resources</h3>
            </div>
            <div className="space-y-2">
              <a
                href="#"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Info className="h-4 w-4" />
                About Us
              </a>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Shield className="h-4 w-4" />
                Privacy Policy
              </a>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <FileText className="h-4 w-4" />
                Terms of Service
              </a>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-4 col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="h-6 w-6 text-purple-400" />
              <h3 className="text-lg font-semibold text-white">Newsletter</h3>
            </div>
            <p className="mb-4">
              Get updates about new features and special offers
            </p>
            <div className="flex gap-2">
              <Input
                placeholder="Enter your email"
                className="bg-gray-800 border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
              />
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-lg px-6 py-2 transition-all">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Facebook className="h-6 w-6" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Twitter className="h-6 w-6" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Instagram className="h-6 w-6" />
            </a>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} FindMyParking. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
