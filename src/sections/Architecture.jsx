import { motion } from 'framer-motion';
import { Monitor, Waypoints, Server, Database, ArrowRight } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

const layers = [
  {
    index: '01',
    title: 'React Frontend',
    subtitle: 'Component-driven UI',
    icon: Monitor,
    items: ['Vite', 'Tailwind CSS', 'React Query'],
  },
  {
    index: '02',
    title: 'REST API Layer',
    subtitle: 'Express.js routing',
    icon: Waypoints,
    items: ['JWT Auth', 'Middleware', 'Validation'],
  },
  {
    index: '03',
    title: 'Node.js Backend',
    subtitle: 'MVC architecture',
    icon: Server,
    items: ['Controllers', 'Models', 'Services'],
  },
  {
    index: '04',
    title: 'Database Layer',
    subtitle: 'NoSQL & Relational SQL',
    icon: Database,
    items: ['MongoDB Atlas', 'PostgreSQL', 'MySQL'],
  },
];

const Architecture = () => {
  return (
    <section
      id="architecture"
      className="relative z-10 w-full py-24 lg:py-28 border-t border-white/[0.06] bg-[#0C0C0C]"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div {...fadeUp(0)} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="section-eyebrow mb-4">
              <span className="text-[#D71920]">03</span>
              <span>System Design</span>
            </div>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#F5F5F5]">
              How I architect full stack systems
              <span className="text-[#D71920]">.</span>
            </h2>
          </div>

          <p className="text-[0.92rem] text-[#A1A1AA] max-w-[380px] leading-relaxed">
            Clean separation of concerns, RESTful APIs, JWT-based authentication, and cloud-ready deployments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.07] border border-white/[0.07]">
          {layers.map((layer, idx) => {
            const Icon = layer.icon;
            return (
              <motion.div
                key={layer.index}
                {...fadeUp(0.06 * idx)}
                className="group relative bg-[#090909] hover:bg-[#121212] transition-colors duration-300 p-7 flex flex-col justify-between min-h-[240px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[0.7rem] tracking-[0.16em] text-[#D71920]">
                      {layer.index}
                    </span>
                    <div className="flex items-center gap-2 text-[#71717A] group-hover:text-[#F5F5F5] transition-colors">
                      <Icon size={18} strokeWidth={1.6} />
                      {idx < layers.length - 1 && (
                        <ArrowRight size={13} className="hidden lg:inline-block text-white/20 ml-1" />
                      )}
                    </div>
                  </div>

                  <h3 className="text-[1.06rem] font-semibold tracking-[-0.015em] text-[#F5F5F5]">
                    {layer.title}
                  </h3>
                  <p className="mt-1 font-mono text-[0.72rem] text-[#71717A]">
                    {layer.subtitle}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                  {layer.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[0.68rem] px-2 py-0.5 bg-[#141414] border border-white/[0.07] text-[#A1A1AA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Architecture;
