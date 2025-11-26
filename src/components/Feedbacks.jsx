import React from "react";
import { motion } from "framer-motion";

// PingPulse component for active timeline dot
const PingPulse = ({ size = 20, intensity = 1.5, duration = 2 }) => (
  <motion.div
    className="absolute rounded-full bg-gradient-to-r from-emerald-400 to-green-400"
    style={{
      width: size,
      height: size,
      top: "10%",
      left: "16%",
      transform: "translate(-50%, -50%)",
    }}
    animate={{ scale: [1, intensity, 1], opacity: [0.6, 0.2, 0.6] }}
    transition={{ repeat: Infinity, duration }}
  />
);

const ExperienceTimeline = () => {
  const experiences = [
    {
      year: "2025 - Present",
      role: "Senior Full-Stack MERN Developer",
      company: "Fiesta Consultants",
      description:
        "Leading frontend architecture and mentoring junior developers",
    },
    {
      year: "2024 - 2025",
      role: "Full Stack Developer",
      company: "Fiesta Consultants",
      description:
        "Developed end-to-end web applications using React, Node.js, Express, and MongoDB",
    },
    {
      year: "2023 - 2024",
      role: "UI/UX Designer & Developer",
      company: "Fiesta Consultants",
      description:
        "Designed user interfaces and implemented responsive web designs with modern CSS frameworks",
    },
    {
      year: "2022 - 2023",
      role: "Backend Developer",
      company: "Fiesta Consultants",
      description:
        "Built scalable back-end applications with Express, MongoDB, and Node.js, managing databases and APIs",
    },
    {
      year: "2021 - 2022",
      role: "Frontend Developer",
      company: "Fiesta Consultants",
      description:
        "Started career focusing on frontend technologies including React, JavaScript, and modern CSS",
    },
  ];

  const journey = [
    {
      year: "2022 - 2026",
      title: "BS in Computer Science",
      company: "University of Education Lahore, Multan Campus",
      description:
        "Focused on software development, data structures, algorithms, and web technologies. Graduated with honors.",
    },
    {
      year: "2020 - 2022",
      title: "ICS (Intermediate in Computer Science)",
      company: "Asif Saleem (AliPur) High School",
      description:
        "Studied subjects including Programming, Database Management, and Networking.",
    },
    {
      year: "2018 - 2020",
      title: "Matric in Science",
      company: "Asif Saleem (AliPur) High School",
      description:
        "Studied core subjects including Mathematics, Physics, Chemistry, and Biology.",
    },
  ];

  return (
    <div className="space-y-20 bg-gradient-to-br from-via-slate-900 via-slate-900  min-h-screen py-12">
      {/* Experience Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="group mt-20 p-8 rounded-3xl border border-indigo-700/50 bg-gradient-to-br from-indigo-900/40 to-slate-900/80 backdrop-blur-xl hover:border-emerald-400/70 text-slate-200 shadow-2xl shadow-indigo-900/20 transition-all duration-500 mx-auto max-w-6xl hover:shadow-emerald-500/20 hover:scale-[1.02] relative overflow-hidden"
      >
        {/* Animated background gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <h3 className="text-3xl font-bold mb-8 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-emerald-300 group-hover:via-green-300 group-hover:to-cyan-300 group-hover:bg-clip-text transition-all duration-500 relative z-10">
          Experience Timeline
        </h3>

        <div className="space-y-8 relative z-10">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              className="flex gap-6 relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              {/* Timeline dot with ping */}
              <div className="group/item flex flex-col items-center">
                <div className="relative flex items-center justify-center">
                  {idx === 0 && (
                    <>
                      <PingPulse size={12} intensity={1.3} duration={2.2} />
                      <PingPulse size={17} intensity={1.6} duration={2.8} />
                      <PingPulse size={20} intensity={2} duration={3.2} />
                    </>
                  )}

                  {/* Main dot */}
                  <motion.div
                    className="relative z-10 w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 shadow-lg shadow-emerald-400/20 group-hover/item:from-emerald-300 group-hover/item:to-green-300 group-hover/item:shadow-emerald-300/30 transition-all duration-300"
                    whileHover={{ scale: 1.3 }}
                  />
                </div>

                {/* Vertical line */}
                {idx < experiences.length - 1 && (
                  <div className="w-0.5 h-16 bg-gradient-to-b from-emerald-400/40 via-green-400/20 to-transparent group-hover/item:from-emerald-300 group-hover/item:via-green-300 mt-2 transition-all duration-300" />
                )}
              </div>

              {/* Timeline content */}
              <motion.div
                className="group/content pb-8 flex-1 p-6 rounded-2xl border border-indigo-600/30 hover:border-emerald-400/60 bg-gradient-to-br from-indigo-900/30 to-slate-800/50 backdrop-blur-lg text-slate-200 hover:bg-gradient-to-br hover:from-emerald-900/20 hover:to-slate-800/60 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 relative overflow-hidden"
                whileHover={{ y: -6, scale: 1.02 }}
              >
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-green-500/5 opacity-0 group-hover/content:opacity-100 transition-opacity duration-500" />
                
                <div className="text-sm font-mono font-bold text-emerald-400 group-hover/content:text-emerald-300 mb-2 transition-colors duration-300 relative z-10">
                  {exp.year}
                </div>
                <h4 className="text-xl font-bold mb-1 text-white group-hover/content:text-transparent group-hover/content:bg-gradient-to-r group-hover/content:from-emerald-300 group-hover/content:to-green-300 group-hover/content:bg-clip-text transition-all duration-500 relative z-10">
                  {exp.role}
                </h4>
                <p className="text-sm text-emerald-400/80 font-semibold mb-2 group-hover/content:text-emerald-300 transition-colors duration-300 relative z-10">
                  {exp.company}
                </p>
                <p className="text-sm text-slate-400 group-hover/content:text-slate-300 transition-colors duration-300 relative z-10 leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* My Journey Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="group mt-16 p-8 rounded-3xl border border-indigo-700/50 bg-gradient-to-br from-indigo-900/40 to-slate-900/80 backdrop-blur-xl hover:border-emerald-400/70 text-slate-200 shadow-2xl shadow-indigo-900/20 transition-all duration-500 mx-auto max-w-6xl hover:shadow-emerald-500/20 hover:scale-[1.02] relative overflow-hidden"
      >
        {/* Animated background gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <h3 className="text-3xl font-bold mb-8 text-center text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-emerald-300 group-hover:via-green-300 group-hover:to-cyan-300 group-hover:bg-clip-text transition-all duration-500 relative z-10">
          My Journey
        </h3>

        <div className="space-y-8 relative z-10">
          {journey.map((exp, idx) => (
            <motion.div
              key={idx}
              className="flex gap-6 relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              {/* Timeline dot with ping */}
              <div className="group/item flex flex-col items-center">
                <div className="relative flex items-center justify-center">
                  {idx === 0 && (
                    <>
                      <PingPulse size={12} intensity={1.3} duration={2.2} />
                      <PingPulse size={17} intensity={1.6} duration={2.8} />
                      <PingPulse size={20} intensity={2} duration={3.2} />
                    </>
                  )}

                  {/* Main dot */}
                  <motion.div
                    className="relative z-10 w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 shadow-lg shadow-emerald-400/20 group-hover/item:from-emerald-300 group-hover/item:to-green-300 group-hover/item:shadow-emerald-300/30 transition-all duration-300"
                    whileHover={{ scale: 1.3 }}
                  />
                </div>

                {/* Vertical line */}
                {idx < journey.length - 1 && (
                  <div className="w-0.5 h-16 bg-gradient-to-b from-emerald-400/40 via-green-400/20 to-transparent group-hover/item:from-emerald-300 group-hover/item:via-green-300 mt-2 transition-all duration-300" />
                )}
              </div>

              {/* Timeline content */}
              <motion.div
                className="group/content pb-8 flex-1 p-6 rounded-2xl border border-indigo-600/30 hover:border-emerald-400/60 bg-gradient-to-br from-indigo-900/30 to-slate-800/50 backdrop-blur-lg text-slate-200 hover:bg-gradient-to-br hover:from-emerald-900/20 hover:to-slate-800/60 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 relative overflow-hidden"
                whileHover={{ y: -6, scale: 1.02 }}
              >
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-green-500/5 opacity-0 group-hover/content:opacity-100 transition-opacity duration-500" />
                
                <div className="text-sm font-mono font-bold text-emerald-400 group-hover/content:text-emerald-300 mb-2 transition-colors duration-300 relative z-10">
                  {exp.year}
                </div>
                <h4 className="text-xl font-bold mb-1 text-white group-hover/content:text-transparent group-hover/content:bg-gradient-to-r group-hover/content:from-emerald-300 group-hover/content:to-green-300 group-hover/content:bg-clip-text transition-all duration-500 relative z-10">
                  {exp.title}
                </h4>
                <p className="text-sm text-emerald-400/80 font-semibold mb-2 group-hover/content:text-emerald-300 transition-colors duration-300 relative z-10">
                  {exp.company}
                </p>
                <p className="text-sm text-slate-400 group-hover/content:text-slate-300 transition-colors duration-300 relative z-10 leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ExperienceTimeline;