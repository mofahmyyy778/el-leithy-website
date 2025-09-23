import React from "react";
import { Calculator, Images, Sparkles } from "lucide-react";

const services = [
  { icon: <Calculator />, title: "Protective Coatings", desc: "Durable solutions for industrial use." },
  { icon: <Images />, title: "Surface Treatments", desc: "Enhancing resistance against harsh environments." },
  { icon: <Sparkles />, title: "Custom Finishing", desc: "Tailored solutions for unique projects." },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <div key={i} className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
              <div className="flex justify-center mb-4 text-blue-600">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
