import { motion } from "framer-motion";
import { Atom, BookOpen, Palette, Code2, Zap, Globe, Puzzle, Users, Clock, RefreshCw } from "lucide-react";

const SKILL_GROUPS = [
  {
    name: "Frontend",
    skills: [
      { name: "React", icon: Atom },
      { name: "Tailwind CSS", icon: Palette },
      { name: "JavaScript", icon: Zap },
      { name: "HTML/CSS", icon: Globe },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Laravel", icon: BookOpen },
      { name: "PHP", icon: Code2 },
    ],
  },
];

const SOFT_SKILLS = [
  { name: "Problem Solving", icon: Puzzle, description: "Analytical thinking & creative solutions" },
  { name: "Team Collaboration", icon: Users, description: "Effective communication & teamwork" },
  { name: "Time Management", icon: Clock, description: "Prioritization & deadline oriented" },
  { name: "Adaptability", icon: RefreshCw, description: "Quick learner & flexible mindset" },
];

const STUDY = [
  {
    school: "SMKN 64 Jakarta",
    major: "Rekayasa Perangkat Lunak",
    year: "2023 – 2026",
    description: "Focused on web development, software engineering, and UI/UX design principles.",
    status: "Current Student",
  },
];


export default function About() {
  return (
    <>
      {/* ABOUT INTRO WITH GRADIENT */}
      <section className="min-h-[60vh] px-6 md:px-24 py-20 bg-gradient-to-br from-emerald-50 via-emerald-100 to-green-50 relative overflow-hidden flex items-center">
        {/* Background Decoration */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-emerald-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 bg-emerald-900/10 text-emerald-900 rounded-full text-sm font-medium">
              <span className="inline-flex items-center gap-2">
                <Code2 size={16} aria-hidden="true" />
                Get to know me
              </span>
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600">
              About Me
            </span>
          </h1>

          <p className="text-emerald-800 leading-relaxed text-lg mb-4">
            Hi, I'm <span className="font-bold text-emerald-900">Radytia</span>, a passionate frontend
            developer who enjoys building clean, responsive, and user-friendly
            web interfaces that make a difference.
          </p>

          <p className="text-emerald-800 leading-relaxed text-lg">
            I focus on <span className="font-semibold">React</span>, <span className="font-semibold">Tailwind CSS</span>, and modern <span className="font-semibold">JavaScript</span> while caring
            about performance, accessibility, and UI/UX best practices. Currently expanding my skills in full-stack development with Laravel.
          </p>
        </motion.div>
      </section>


      {/* STUDY / EDUCATION */}
      <section className="py-20 px-6 md:px-24 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-emerald-900">
              Education & Study
            </h2>
            <p className="text-center text-emerald-700 mb-12 max-w-2xl mx-auto">
              My academic journey in software engineering
            </p>
          </motion.div>

          <div className="space-y-6">
            {STUDY.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-emerald-600 hover:shadow-xl transition"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-xl text-emerald-900 mb-1">
                      {item.school}
                    </h3>
                    <p className="text-emerald-700 font-medium">
                      {item.major}
                    </p>
                  </div>
                  <div className="mt-3 md:mt-0 flex flex-col items-start md:items-end gap-2">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
                      {item.status}
                    </span>
                    <span className="text-emerald-600 font-semibold">
                      {item.year}
                    </span>
                  </div>
                </div>
                <p className="text-emerald-800 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section className="py-20 px-6 md:px-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-emerald-900">
              Technical Skills
            </h2>
            <p className="text-center text-emerald-700 mb-12 max-w-2xl mx-auto">
              Technologies and tools I work with daily
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-w-4xl mx-auto">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="border-t border-emerald-200 pt-4"
              >
                <h3 className="font-semibold text-emerald-900 mb-3">
                  {group.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3 py-2 bg-emerald-50 border border-emerald-100 rounded-lg text-sm font-medium text-emerald-800"
                    >
                      <skill.icon size={18} aria-hidden="true" />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOFT SKILLS */}
      <section className="py-20 px-6 md:px-24 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-emerald-900">
              Soft Skills
            </h2>
            <p className="text-center text-emerald-700 mb-12 max-w-2xl mx-auto">
              Beyond code - skills that make me a better team player
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SOFT_SKILLS.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-xl text-center shadow-lg hover:shadow-xl transition transform hover:-translate-y-2 border border-emerald-100"
              >
                <div className="mb-4 flex justify-center">
                  <skill.icon size={48} className="text-emerald-700" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-emerald-900 mb-2 text-lg">
                  {skill.name}
                </h3>
                <p className="text-sm text-emerald-700 leading-relaxed">
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}