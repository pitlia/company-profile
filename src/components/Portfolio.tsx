"use client";

import { motion } from "framer-motion";

const clients = [
    "Pertamina", "Telkom Indonesia", "Bank Rakyat Indonesia",
    "Mandiri", "BCA", "Unilever", "Gojek", "Tokopedia",
    "Traveloka", "Indofood", "Astra International"
];

export default function Portfolio() {
    return (
        <section id="portfolio" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6 mb-12 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Klien Kami</h2>
                <p className="text-slate-600">Dipercaya oleh perusahaan terkemuka di Indonesia.</p>
            </div>

            <div className="relative flex overflow-x-hidden group">
                <div className="flex animate-marquee whitespace-nowrap py-12">
                    {clients.concat(clients).map((client, idx) => (
                        <div
                            key={idx}
                            className="mx-8 text-2xl font-bold text-slate-300 hover:text-blue-600 transition-colors cursor-default"
                        >
                            {client}
                        </div>
                    ))}
                </div>

                <div className="flex absolute top-0 animate-marquee2 whitespace-nowrap py-12">
                    {clients.concat(clients).map((client, idx) => (
                        <div
                            key={idx}
                            className="mx-8 text-2xl font-bold text-slate-300 hover:text-blue-600 transition-colors cursor-default"
                        >
                            {client}
                        </div>
                    ))}
                </div>
            </div>

            {/* Tailwind config for marquee needed, but inline style works for simple loop or we add to global css.*/}
            {/* For simplicity without editing tailwind config too much, using framed motion might be easier or custom css in global */}

            <style jsx>{`
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee2 25s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0%); }
        }
      `}</style>
        </section>
    );
}
