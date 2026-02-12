import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Forage Virtual Experience – Certificate 1",
    issuer: "Forage",
    url: "https://www.theforage.com/completion-certificates/4nAmAbTbHbnGMNSyo/2ZFnEGEDKTQMtEv9C_4nAmAbTbHbnGMNSyo_68ffb8ce825c2b1710554b0a_1761834219501_completion_certificate.pdf",
  },
  {
    title: "Forage Virtual Experience – Certificate 2",
    issuer: "Forage",
    url: "https://www.theforage.com/completion-certificates/mfxGwGDp6WkQmtmTf/vcKAB5yYAgvemepGQ_mfxGwGDp6WkQmtmTf_68ffb8ce825c2b1710554b0a_1768483475950_completion_certificate.pdf",
  },
  {
    title: "Forage Virtual Experience – Certificate 3",
    issuer: "Forage",
    url: "https://www.theforage.com/completion-certificates/skoQmxqhtgWmKv2pm/p3xGFkpdot5H8NBih_skoQmxqhtgWmKv2pm_68ffb8ce825c2b1710554b0a_1768589100798_completion_certificate.pdf",
  },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Award className="text-accent" size={20} />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Certifications & Learning</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-10">
            Continuous Growth
          </h2>
        </motion.div>

        <div className="space-y-4">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center justify-between bg-card rounded-xl p-5 card-elevated border border-border group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg hero-gradient flex items-center justify-center shrink-0">
                  <Award className="text-primary-foreground" size={18} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
              <ExternalLink className="text-muted-foreground group-hover:text-accent transition-colors shrink-0" size={18} />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
