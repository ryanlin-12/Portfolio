'use client';

import { motion } from 'framer-motion';
import Map from './components/Map';
import Project from './components/Project';

export default function Home() {
  return (
    <main className="bg-black text-white">
      <section className="min-h-screen flex flex-col justify-center items-center">
        <motion.h1 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-4xl font-bold mb-4"
        >
          Hi, I'm Ryan Lin👋
        </motion.h1>
        <p className="text-lg text-gray-400">
          Cool things are coming soon...
        </p>
      </section>

      {/* <Map/> */}
      <Project/>
    </main>
  );
}