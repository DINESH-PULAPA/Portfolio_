import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';
import { HiArrowUp } from 'react-icons/hi';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1">
                        <a href="#home" className="text-2xl font-bold font-heading text-gradient mb-4 inline-block">
                            Portfolio
                        </a>
                        <p className="text-slate-400 leading-relaxed">
                            Crafting digital experiences with passion and precision.
                            Building the web, one pixel at a time.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-span-1 md:text-center">
                        <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase()}`}
                                        className="text-slate-400 hover:text-primary-400 transition-colors"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="col-span-1 md:text-right">
                        <h3 className="text-lg font-semibold text-white mb-6">Connect</h3>
                        <div className="flex gap-4 md:justify-end">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all duration-300">
                                <FaGithub size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300">
                                <FaLinkedin size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-all duration-300">
                                <FaTwitter size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm text-center md:text-left">
                        © {new Date().getFullYear()} Portfolio. All rights reserved.
                    </p>
                    <p className="text-slate-500 text-sm flex items-center gap-1">
                        Made with <FaHeart className="text-red-500" /> using React & Tailwind
                    </p>
                </div>
            </div>

            {/* Back to Top */}
            <button
                onClick={scrollToTop}
                className="absolute bottom-8 right-8 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-500 hover:-translate-y-1 transition-all duration-300 z-50"
                aria-label="Back to top"
            >
                <HiArrowUp size={20} />
            </button>
        </footer>
    );
};

export default Footer;
