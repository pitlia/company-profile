import { Facebook, Instagram, Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 py-16">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-2xl font-bold text-white mb-6">UMEDIATAMA</h2>
                        <p className="max-w-md leading-relaxed mb-6 text-slate-400">
                            PT Unggul Mediatama Indonesia berkomitmen memberikan solusi media dan teknologi terbaik untuk mendorong pertumbuhan bisnis Anda ke level berikutnya.
                        </p>
                        <div className="flex space-x-4">
                            {[Instagram, Linkedin, Facebook, Twitter].map((Icon, i) => (
                                <Link key={i} href="#" className="hover:text-white transition-colors">
                                    <Icon size={20} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-white mb-6">Tautan Cepat</h3>
                        <ul className="space-y-3">
                            {["Beranda", "Tentang Kami", "Layanan", "Portofolio", "Kontak"].map((item) => (
                                <li key={item}>
                                    <Link href={`#${item.toLowerCase().replace(" ", "-")}`} className="hover:text-blue-400 transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div id="contact">
                        <h3 className="text-lg font-bold text-white mb-6">Hubungi Kami</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="flex-shrink-0 text-blue-500" size={20} />
                                <span>Jl. Nyalabu Permai Gg. III,No:03 Pamekasan</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="flex-shrink-0 text-blue-500" size={20} />
                                <span>info@umediatama.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="flex-shrink-0 text-blue-500" size={20} />
                                <span>+62 21 5555 1234</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
                    <p>&copy; 2026 PT Unggul Mediatama Indonesia. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
