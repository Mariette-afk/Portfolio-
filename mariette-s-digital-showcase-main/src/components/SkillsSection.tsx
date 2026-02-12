import { motion } from "framer-motion";
import { Zap, Shield, Monitor, MessageSquare, Users, Lightbulb } from "lucide-react";

const skills = [
  { icon: Monitor, label: "IT Fundamentals", description: "Hardware, software, and system administration" },
  { icon: Zap, label: "Computing", description: "Programming logic, data structures, and algorithms" },
  { icon: Shield, label: "Cybersecurity Basics", description: "Network security, encryption, and threat analysis" },
  { icon: MessageSquare, label: "Communication", description: "Clear, professional, and confident articulation" },
  { icon: Users, label: "Teamwork", description: "Collaborative problem-solving and leadership" },
  { icon: Lightbulb, label: "Problem-Solving", description: "Analytical thinking and creative solutions" },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Zap className="text-accent" size={20} />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Skills</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            What I Bring to the Table
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 card-elevated border border-border text-center"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl hero-gradient flex items-center justify-center">
                <skill.icon className="text-primary-foreground" size={22} />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{skill.label}</h3>
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
