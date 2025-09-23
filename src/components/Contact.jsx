import React from "react";
import { Mail, Phone, Instagram, Facebook } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
        <div className="flex flex-col md:flex-row justify-center gap-10">
          <div className="flex items-center gap-3">
            <Mail className="text-blue-600" /> <span>info@elleithy.com</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-blue-600" /> <span>+20 123 456 789</span>
          </div>
          <div className="flex items-center gap-3">
            <Instagram className="text-pink-600" /> <span>@elleithy_coatings</span>
          </div>
          <div className="flex items-center gap-3">
            <Facebook className="text-blue-700" /> <span>/elleithy</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
