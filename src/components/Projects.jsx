import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaShoppingCart, FaTasks, FaCloudSun } from 'react-icons/fa';

const Projects = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'A modern e-commerce solution with cart, checkout, and payment integration.',
            icon: <FaShoppingCart />,
            color: 'from-blue-500 to-cyan-500',
            tags: ['React', 'Node.js', 'MongoDB'],
            liveLink: '#',
            githubLink: '#',
        },
        {
            title: 'Task Management App',
            description: 'Collaborative task manager with real-time updates and team features.',
            icon: <FaTasks />,
            color: 'from-purple-500 to-pink-500',
            tags: ['React', 'Tailwind'],
            liveLink: '#',
            githubLink: '#',
        },
        {
            title: 'Weather Dashboard',
            description: 'Beautiful weather app with forecasts, maps, and location-based data.',
            icon: <FaCloudSun />,
            color: 'from-yellow-400 to-orange-500',
            tags: ['JavaScript', 'API', 'CSS'],
            liveLink: '#',
            githubLink: '#',
        },
    ];

    return (
        <section id="projects" className="bg-slate-950 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        A showcase of my recent work and creative endeavors.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-primary-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/10"
                        >
                            {/* Animated Header/Visual */}
                            <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${project.color} bg-opacity-10 group-hover:bg-opacity-20 transition-all duration-500`}>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.div
                                        whileHover={{ scale: 1.2, rotate: 5 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                        className="text-white/80 text-6xl drop-shadow-lg"
                                    >
                                        {project.icon}
                                    </motion.div>
                                </div>

                                {/* Overlay Pattern */}
                                <div className="absolute inset-0 opacity-20 bg-[url('/grid.svg')] bg-center"></div>

                                {/* Links Overlay */}
                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20 backdrop-blur-sm">
                                    <a
                                        href={project.liveLink}
                                        className="p-3 bg-white text-slate-900 rounded-full hover:bg-primary-50 transition-colors transform hover:scale-110 shadow-lg"
                                        title="View Live"
                                    >
                                        <FaExternalLinkAlt />
                                    </a>
                                    <a
                                        href={project.githubLink}
                                        className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 transition-colors transform hover:scale-110 shadow-lg border border-slate-600"
                                        title="View Code"
                                    >
                                        <FaGithub size={20} />
                                    </a>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 text-xs font-medium text-primary-300 bg-primary-900/30 rounded-full border border-primary-500/20"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
