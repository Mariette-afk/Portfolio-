import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const EducationSection = () => {
  return (
    <section id="education" className="py-24 px-6 section-gradient">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="text-accent" size={20} />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Education</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-10">
            Academic Background
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-card rounded-2xl p-8 card-elevated border border-border"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl font-bold text-foreground">King David Academy</h3>
              <p className="text-accent font-semibold">BTEC Level 3 — Information Technology</p>
            </div>
            <span className="text-sm text-muted-foreground font-medium bg-secondary px-4 py-1.5 rounded-full w-fit">
              Grade 12 • Current
            </span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Pursuing a comprehensive IT curriculum covering computing fundamentals, digital systems, cybersecurity principles, and practical project-based learning. Developing both technical expertise and professional skills for the modern technology landscape.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
