import { motion } from "framer-motion";
import { User } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <User className="text-accent" size={20} />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">About Me</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
            Who I Am
          </h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed text-base md:text-lg">
            <p>
              I'm Mariette, a Grade 12 student at King David Academy in Rwanda, currently pursuing my BTEC Level 3 in Information Technology. From the moment I first explored how computers work behind the scenes, I knew technology was my calling.
            </p>
            <p>
              I'm deeply passionate about IT and cybersecurity — understanding how systems are built, secured, and optimized drives my curiosity every day. Whether it's diving into networking fundamentals, exploring digital security, or working on hands-on IT projects, I bring discipline, focus, and genuine enthusiasm to everything I do.
            </p>
            <p>
              Beyond the technical side, I pride myself on being a strong communicator and team player. I believe that great technology is built through collaboration, and I'm always eager to learn from others while sharing what I know. My goal is to combine my technical skills with my interpersonal strengths to make a meaningful impact in the IT industry.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
