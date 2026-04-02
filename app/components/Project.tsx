'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    title: "Carbon Calculator",
    desc: "Building material emission analysis",
  },
  {
    title: "Map Visualization",
    desc: "Interactive geo data dashboard",
  },
];

export default function Project() {
  return (
    <section className="w-300 h-full bg-gray-900 text-white py-20 px-8">

      {/* 標題 */}
      <h2 className="text-3xl font-bold mb-10">
        My Projects
      </h2>

      {/* 卡片區 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {projects.map((project, index) => (
          <motion.div 
            
            // 進場動畫
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}

            // hover動畫
            whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(255, 255, 255, 0.2)" }}

            className="bg-gray-800 p-6 rounded-lg shadow-lg cursor-pointer mb-6"
          >
            <h3 className="text-xl font-bold mb-2">
              {project.title}
            </h3>
            <p className="text-gray-400">
              {project.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}