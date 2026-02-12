import { motion } from "framer-motion";
import { FolderOpen } from "lucide-react";

const projects = [
  {
    title: "Network Security Audit Simulation",
    description: "Conducted a simulated security audit on a local network setup, identifying vulnerabilities and documenting recommendations for improved protection.",
    tags: ["Cybersecurity", "Networking", "Documentation"],
  },
  {
    title: "IT Help Desk System Design",
    description: "Designed a ticketing workflow for an IT support environment, mapping user requests through triage, resolution, and feedback stages.",
    tags: ["IT Support", "Workflow Design", "UX"],
  },
  {
    title: "Digital Portfolio Website",
    description: "Built this personal portfolio to showcase academic achievements, technical skills, and career aspirations using modern web technologies.",
    tags: ["Web Development", "Design", "Personal Branding"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6 section-gradient">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <FolderOpen className="text-accent" size={20} />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Projects</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            What I've Been Working On
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 card-elevated border border-border flex flex-col"
            >
              <div className="w-10 h-10 rounded-lg hero-gradient flex items-center justify-center mb-4">
                <FolderOpen className="text-primary-foreground" size={18} />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-3">{project.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
