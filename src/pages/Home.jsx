import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowRight, Code2 } from "lucide-react";

const FEATURED_PROJECTS = [
  {
    title: "Kelola-Resto",
    description: "A restaurant cashier system with menu management and reporting.",
    image: "project/resto/1.png",
    alt: "Dashboard for the Kelola-Resto cashier system",
    technologies: ["Laravel", "PHP", "MySQL"],
  },
  {
    title: "Company Profile",
    description: "A company website with information pages and an admin dashboard.",
    image: "project/company/1.png",
    alt: "Company Profile website homepage",
    technologies: ["React", "Laravel", "JavaScript"],
  },
  {
    title: "Website Aspirasi",
    description: "A digital platform for students to share feedback with their school.",
    image: "project/aspirasi/1.png",
    alt: "Digital student aspiration website",
    technologies: ["Laravel", "PHP", "MySQL"],
  },
];

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="bg-gradient-to-br from-emerald-50 via-emerald-100 to-green-50 px-6 py-14 md:px-12 md:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="order-1 text-center md:text-left"
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-900/10 px-4 py-2 text-sm font-medium text-emerald-900">
              <Code2 size={16} aria-hidden="true" />
              Portfolio · Frontend Development
            </span>

            <h1 className="mb-3 text-5xl font-bold text-emerald-950 md:text-6xl">
              Radytia
            </h1>
            <h2 className="mb-5 text-2xl font-semibold text-emerald-700 md:text-3xl">
              Frontend Developer
            </h2>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-emerald-800">
              I build responsive web experiences with React, Tailwind CSS, and
              JavaScript, turning ideas into clear and useful interfaces.
            </p>

            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-6 py-3 font-medium text-white transition hover:bg-emerald-800"
              >
                View Projects
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="rounded-lg border border-emerald-900 px-6 py-3 font-medium text-emerald-900 transition hover:bg-emerald-900 hover:text-white"
              >
                Contact Me
              </Link>
            </div>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-2 mx-auto w-full max-w-sm"
          >
            <img
              src={`${import.meta.env.BASE_URL}radit.jpeg`}
              alt="Radytia, Frontend Developer"
              className="aspect-[4/5] w-full rounded-2xl border-4 border-white object-cover shadow-xl"
            />
          </motion.figure>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-semibold text-emerald-700">
                SELECTED WORK
              </p>
              <h2 className="text-3xl font-bold text-emerald-950">
                Projects I&apos;ve built
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-semibold text-emerald-800 transition hover:text-emerald-600"
            >
              All projects
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_PROJECTS.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="overflow-hidden rounded-lg border border-emerald-100 bg-white"
              >
                <img
                  src={`${import.meta.env.BASE_URL}${project.image}`}
                  alt={project.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
                <div className="p-5">
                  <h3 className="mb-2 text-xl font-semibold text-emerald-950">
                    {project.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-emerald-800">
                    {project.description}
                  </p>
                  <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-emerald-700">
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}