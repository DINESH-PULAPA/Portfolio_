import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const CodeTerminal = () => {
    const [text, setText] = useState('');
    const fullText = `const developer = {
  name: "Dinesh",
  role: "Full Stack Dev",
  skills: [
    "React", "Node.js",
    "UI/UX", "Bootstrap"
  ],
  hardWorker: true,
  quickLearner: true,
  hireable: function() {
    return this.hardWorker && this.quickLearner;
  }
};`;

    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setText(fullText.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(interval);
            }
        }, 30);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full max-w-md mx-auto bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-800 font-mono text-sm md:text-base">
            <div className="bg-slate-800 px-4 py-2 flex gap-2 items-center">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="ml-2 text-slate-400 text-xs">developer.js</div>
            </div>
            <div className="p-6 text-slate-300 min-h-[300px]">
                <pre className="whitespace-pre-wrap">
                    <code className="language-javascript">
                        {text.split('\n').map((line, i) => (
                            <div key={i} className="flex">
                                <span className="text-slate-600 mr-4 select-none">{i + 1}</span>
                                <span dangerouslySetInnerHTML={{
                                    __html: line
                                        .replace(/const|var|let|function|return|this/g, '<span class="text-purple-400">$&</span>')
                                        .replace(/true|false/g, '<span class="text-orange-400">$&</span>')
                                        .replace(/"[^"]*"/g, '<span class="text-green-400">$&</span>')
                                        .replace(/[\[\]{}().,:]/g, '<span class="text-slate-400">$&</span>')
                                        .replace(/name|role|skills|hardWorker|quickLearner|hireable/g, '<span class="text-blue-400">$&</span>')
                                }} />
                            </div>
                        ))}
                        <motion.span
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="inline-block w-2 h-4 bg-primary-400 ml-1 align-middle"
                        />
                    </code>
                </pre>
            </div>
        </div>
    );
};

const About = () => {
    return (
        <section id="about" className="bg-slate-950 py-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        About <span className="text-gradient">Me</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Animated Terminal */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                            <CodeTerminal />
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-semibold mb-6 text-white">
                            Passionate Developer & <span className="text-primary-400">UI/UX Enthusiast</span>
                        </h3>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            I'm a passionate developer and designer with a love for creating beautiful,
                            functional, and user-friendly digital experiences. With expertise in modern
                            web technologies, I bring ideas to life through clean code and stunning design.
                        </p>
                        <p className="text-slate-400 mb-8 leading-relaxed">
                            My journey in tech started with curiosity and has evolved into a career
                            dedicated to crafting innovative solutions. I specialize in front-end
                            development, UI/UX design, and creating seamless user experiences.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 glass rounded-xl text-center hover:bg-white/5 transition-colors">
                                <h4 className="text-3xl font-bold text-gradient mb-1">3+</h4>
                                <p className="text-sm text-slate-500">Years Exp</p>
                            </div>
                            <div className="p-4 glass rounded-xl text-center hover:bg-white/5 transition-colors">
                                <h4 className="text-3xl font-bold text-gradient mb-1">100%</h4>
                                <p className="text-sm text-slate-500">Satisfaction</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
