import { motion } from "framer-motion";
import { Mail, Linkedin, Send } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Send className="text-accent" size={20} />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Contact</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Let's Connect
          </h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-lg mx-auto">
            I'm always open to new opportunities, collaborations, and conversations. Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a
            href="mailto:marietteuwase@gmail.com"
            className="flex items-center gap-3 px-8 py-4 bg-card rounded-xl card-elevated border border-border hover:border-accent transition-colors group w-full sm:w-auto justify-center"
          >
            <Mail className="text-accent" size={20} />
            <span className="text-foreground font-medium group-hover:text-accent transition-colors">marietteuwase@gmail.com</span>
          </a>

          <a
            href="https://www.linkedin.com/in/uwase-manishimwe-mariette-51540032a/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 hero-gradient rounded-xl text-primary-foreground font-medium hover:opacity-90 transition-opacity w-full sm:w-auto justify-center"
          >
            <Linkedin size={20} />
            <span>LinkedIn Profile</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
