"use client";

import { motion } from "framer-motion";
import { Monitor, Megaphone, Laptop, Calendar } from "lucide-react";

const services = [
    {
        title: "Media Placement",
        description: "Solusi periklanan strategis di berbagai platform media cetak, digital, dan luar ruang (OOH).",
        icon: <Megaphone className="w-8 h-8 text-white" />,
        color: "bg-blue-600",
        cols: "md:col-span-2",
    },
    {
        title: "Software Development",
        description: "Pembuatan website, aplikasi mobile, dan sistem informasi custom sesuai kebutuhan bisnis.",
        icon: <Laptop className="w-8 h-8 text-white" />,
        color: "bg-slate-900",
        cols: "md:col-span-1",
    },
    {
        title: "Digital Marketing",
        description: "Strategi SEO, SEM, dan Social Media Management untuk meningkatkan brand awareness.",
        icon: <Monitor className="w-8 h-8 text-white" />,
        color: "bg-orange-500",
        cols: "md:col-span-1",
    },
    {
        title: "Event Organizer",
        description: "Perencanaan dan eksekusi event perusahaan, launching produk, dan aktivasi brand.",
        icon: <Calendar className="w-8 h-8 text-white" />,
        color: "bg-emerald-600",
        cols: "md:col-span-2",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Layanan Kami</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Solusi komprehensif untuk mendukung transformasi dan pertumbuhan bisnis Anda dari hulu ke hilir.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className={`${service.cols} group relative overflow-hidden rounded-3xl p-8 hover:shadow-xl transition-all duration-300 bg-white border border-slate-100`}
                        >
                            <div
                                className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}
                            >
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{service.description}</p>

                            <div className="absolute bottom-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                {service.icon}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
