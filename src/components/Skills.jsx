import { motion } from 'framer-motion';
import { FaReact, FaJs, FaNodeJs, FaGitAlt, FaMobileAlt, FaPalette } from 'react-icons/fa';
import { SiTailwindcss, SiBootstrap } from 'react-icons/si';

const Skills = () => {
    const skills = [
        { name: 'React', icon: <FaReact />, color: 'text-blue-400', level: 90 },
        { name: 'JavaScript', icon: <FaJs />, color: 'text-yellow-400', level: 95 },
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400', level: 92 },
        { name: 'Node.js', icon: <FaNodeJs />, color: 'text-green-500', level: 85 },
        { name: 'Bootstrap', icon: <SiBootstrap />, color: 'text-purple-600', level: 85 },
        { name: 'UI/UX Design', icon: <FaPalette />, color: 'text-purple-400', level: 85 },
        { name: 'Git & GitHub', icon: <FaGitAlt />, color: 'text-orange-500', level: 88 },
        { name: 'Responsive', icon: <FaMobileAlt />, color: 'text-pink-500', level: 95 },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="bg-slate-900 py-20 relative">
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        My <span className="text-gradient">Skills</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        A curated list of technologies and tools I use to build performant and scalable applications.
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                >
                    {skills.map((skill) => (
                        <motion.div
                            key={skill.name}
                            variants={item}
                            className="glass-card p-6 rounded-2xl group hover:-translate-y-2 transition-transform duration-300"
                        >
                            <div className={`text-4xl mb-4 ${skill.color} transform group-hover:scale-110 transition-transform duration-300`}>
                                {skill.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-2">{skill.name}</h3>
                            <div className="w-full bg-slate-700/50 rounded-full h-1.5 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                                ></motion.div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
