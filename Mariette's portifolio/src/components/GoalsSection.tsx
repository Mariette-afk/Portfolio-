import { motion } from "framer-motion";
import { Target } from "lucide-react";

const GoalsSection = () => {
  return (
    <section id="goals" className="py-24 px-6 section-gradient">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Target className="text-accent" size={20} />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Career Goals</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
            Where I'm Headed
          </h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed text-base md:text-lg">
            <p>
              My long-term vision is to become a cybersecurity professional — someone who protects organizations and individuals from digital threats. I'm fascinated by how security systems work, and I want to be at the forefront of defending the digital world.
            </p>
            <p>
              In the near term, I plan to pursue a degree in Computer Science or Cybersecurity at a leading university. I'm actively seeking scholarships and opportunities that will allow me to deepen my technical knowledge while gaining real-world experience through internships and entry-level IT roles.
            </p>
            <p>
              Ultimately, I aspire to contribute to Rwanda's growing tech ecosystem and beyond — building secure systems, mentoring the next generation of IT professionals, and proving that passion and hard work can take you anywhere.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GoalsSection;
