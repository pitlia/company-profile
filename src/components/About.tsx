"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, TrendingUp } from "lucide-react";

const features = [
    {
        icon: <Award className="w-6 h-6 text-blue-600" />,
        title: "Profesional & Berpengalaman",
        description: "Tim ahli dengan pengalaman bertahun-tahun di industri media dan teknologi.",
    },
    {
        icon: <Users className="w-6 h-6 text-orange-500" />,
        title: "Pendekatan Client-Centric",
        description: "Kami mendengarkan kebutuhan Anda dan memberikan solusi yang disesuaikan.",
    },
    {
        icon: <TrendingUp className="w-6 h-6 text-green-500" />,
        title: "Hasil Terukur",
        description: "Strategi yang berorientasi pada data dan ROI yang nyata untuk bisnis Anda.",
    },
];

export default function About() {
    return (
        <section id="about" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                            Tentang Kami
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-6">
                            PT Unggul Mediatama Indonesia adalah mitra strategis Anda dalam menghadapi tantangan era digital. Kami bergerak di bidang periklanan, pengembangan perangkat lunak, dan pemasaran digital.
                        </p>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            Dengan komitmen terhadap kualitas dan inovasi, kami membantu brand lokal maupun multinasional untuk mencapai audiens yang tepat dan memaksimalkan potensi bisnis mereka.
                        </p>

                        <div className="grid gap-4">
                            {["Inovasi Berkelanjutan", "Tim Kreatif & Hndal", "Jaringan Luas"].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="text-blue-600 flex-shrink-0" />
                                    <span className="text-slate-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <div className="grid gap-6">
                        {features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="p-6 rounded-2xl border border-slate-100 bg-slate-50 hover:shadow-lg transition-shadow"
                            >
                                <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center shadow-sm mb-4">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                                <p className="text-slate-600">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
