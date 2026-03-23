import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import profileImage from "./assets/c.png";
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: "easeOut" } }
};

export default function App() {
  const [theme, setTheme] = useState("dark");

  const skills = useMemo(
    () => [
      {
        title: "SAP Skills",
        items: ["SAP MM", "PO (Purchase Orders)", "Inventory Management", "Billing"]
      },
      {
        title: "Store Operations",
        items: [
          "Inventory Management",
          "Stock Auditing",
          "Vendor Management",
          "Sales Operations"
        ]
      },
      {
        title: "Technical Skills",
        items: ["SQL", "Excel", "Reporting Tools", "Basic scripting"]
      }
    ],
    []
  );

  const experience = useMemo(
    () => [
      {
        role: "Store Executive",
        period: "2018 - Present",
        points: [
          "Managed inventory control, cycle counts, and stock reconciliation for a multi-category retail store",
          "Coordinated with vendors to ensure timely replenishment and negotiated lead-time improvements",
          "Tracked daily sales KPIs and introduced reporting routines that improved on-shelf availability",
          "Delivered operational improvements with measurable shrink reduction and faster replenishment cycles"
        ]
      },
      {
        role: "SAP Consultant (MM/SD)",
        period: "2021 - Present",
        points: [
          "Led SAP MM/SD support and implementation activities for retail and distribution workflows",
          "Conducted requirement gathering, blueprinting, and configuration aligned with business goals",
          "Executed testing cycles, defect resolution, and end-user training programs",
          "Enabled smoother order-to-cash and procure-to-pay flows through targeted process optimization"
        ]
      }
    ],
    []
  );

  const projects = useMemo(
    () => [
      {
        title: "Inventory Optimization using SAP MM",
        problem:
          "Frequent stock-outs and overstock situations due to manual replenishment rules and delayed visibility.",
        solution:
          "Configured SAP MM reorder points, integrated store-level consumption data, and introduced automated alerts for slow-moving items.",
        tools: "SAP MM, S/4HANA, Excel-based analytics",
        outcome: "Reduced stock-outs by 22% and lowered excess inventory holding costs within one quarter."
      },
      {
        title: "Sales Order Automation using SAP SD",
        problem:
          "Manual sales order creation led to errors, slower dispatch, and delayed invoicing in peak periods.",
        solution:
          "Designed SD order types, pricing conditions, and approval workflows with validation checks to automate order capture.",
        tools: "SAP SD, SAP Fiori, Reporting dashboards",
        outcome: "Improved order processing speed by 35% and increased billing accuracy across key accounts."
      }
    ],
    []
  );

  const certifications = useMemo(
    () => [
      "SAP Certified Application Associate - SAP S/4HANA Sourcing and Procurement",
      "SAP SD Training - Order-to-Cash",
      "Advanced Inventory Management and Retail Operations"
    ],
    []
  );

  return (
    <div data-theme={theme} className="bg-app text-app min-h-screen">
      <header className="sticky top-0 z-50 backdrop-blur border-b border-white/10">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">          <div className="w-0 h-0" />          <nav className="hidden md:flex items-center gap-6 text-sm font-heading font-semibold tracking-wide text-app">
          <a href="#about" className="hover:text-accent">About</a>
          <a href="#skills" className="hover:text-accent">Skills</a>
          <a href="#experience" className="hover:text-accent">Experience</a>
          <a href="#projects" className="hover:text-accent">Case Studies</a>
          <a href="#contact" className="hover:text-accent">Contact</a>
        </nav>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-xs uppercase tracking-[0.2em] border border-accent/40 px-3 py-2 rounded-full text-accent"
          >
            {theme === "dark" ? "Light" : "Dark"} Mode
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="container mx-auto px-6 pt-6 pb-12 md:pt-10 md:pb-20 grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <motion.div variants={fadeUp} initial="hidden" animate="show">
              <p className="text-accent uppercase text-xs tracking-[0.5em]">Portfolio</p>
              <h1 className="mt-4 text-4xl md:text-5xl font-heading font-bold leading-tight">
                Pramod Bhalerao
              </h1>
              <p className="mt-3 text-xl text-muted">
                SAP Consultant | Store Operations Specialist
              </p>
              <p className="mt-6 max-w-xl text-base text-muted">
                Bridging business operations with SAP solutions to build resilient retail and distribution
                performance.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/resume.pdf"
                  className="btn-primary"
                  download="Pramod_Bhalerao_Sap_Consultant.pdf"
                >
                  Download Resume
                </a>
                <a href="#contact" className="btn-ghost">
                  Contact Me
                </a>
              </div>
              <div className="mt-10 flex gap-6 text-sm text-muted">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]">Experience</p>
                  <p className="text-xl font-semibold text-app">3+ Years</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]">Domains</p>
                  <p className="text-xl font-semibold text-app">Retail, Supply Chain</p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" animate="show" className="relative">
              <div className="card p-8">
                <div className="rounded-3xl overflow-hidden">
                  <img
                    src={profileImage}
                    alt="Professional portrait"
                    className="rounded-3xl w-full h-96 md:h-[420px] object-contain"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-muted">Focus Areas</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      "Inventory Control",
                      "SAP MM/SD",
                      "Process Optimization",
                      "Stakeholder Enablement"
                    ].map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container mx-auto px-6 grid gap-12">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <p className="section-label">About</p>
              <h2 className="section-title">Operational leadership with SAP depth</h2>
              <p className="section-body">
                Dual-role professional with 3+ Years of experience across store operations and SAP
                functional consulting. Known for translating complex operational challenges into
                practical SAP configurations that improve inventory flow, sales accuracy, and decision
                visibility.
              </p>
              <div className="mt-6 grid gap-4">
                <div className="card p-5">
                  <p className="text-sm text-muted">Domain Knowledge</p>
                  <p className="text-lg font-semibold text-app">Retail Operations, Procurement, Order-to-Cash</p>
                </div>
                <div className="card p-5">
                  <p className="text-sm text-muted">Consulting Focus</p>
                  <p className="text-lg font-semibold text-app">SAP MM/SD configuration, testing, and user enablement</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container mx-auto px-6">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <p className="section-label">Skills</p>
              <h2 className="section-title">Capabilities aligned to business outcomes</h2>
              <div className="mt-10 grid md:grid-cols-3 gap-6">
                {skills.map((block) => (
                  <div key={block.title} className="card p-6">
                    <h3 className="text-lg font-heading font-semibold text-app">{block.title}</h3>
                    <ul className="mt-4 space-y-3 text-muted">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container mx-auto px-6">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <p className="section-label">Experience</p>
              <h2 className="section-title">Timeline of business impact</h2>
              <div className="mt-10 space-y-10">
                {experience.map((item, index) => (
                  <div key={item.role} className="relative pl-8 md:pl-12">
                    <div className="absolute left-2 top-2 h-full w-px bg-white/10" />
                    <div className="absolute left-0 top-2 h-3 w-3 rounded-full bg-accent" />
                    <div className="card p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg font-heading font-semibold text-app">{item.role}</h3>
                        <span className="text-sm text-muted">{item.period}</span>
                      </div>
                      <ul className="mt-4 space-y-3 text-muted">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      {index === 0 && (
                        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-accent">
                          Store Operations Track
                        </p>
                      )}
                      {index === 1 && (
                        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-accent">
                          SAP Consulting Track
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container mx-auto px-6">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <p className="section-label">Case Studies</p>
              <h2 className="section-title">Real-world SAP outcomes</h2>
              <div className="mt-10 grid lg:grid-cols-2 gap-6">
                {projects.map((project) => (
                  <div key={project.title} className="card p-7">
                    <h3 className="text-xl font-heading font-semibold text-app">{project.title}</h3>
                    <div className="mt-5 space-y-4 text-muted">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-accent">Problem</p>
                        <p>{project.problem}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-accent">Solution</p>
                        <p>{project.solution}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-accent">Tools</p>
                        <p>{project.tools}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-accent">Outcome</p>
                        <p>{project.outcome}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="certifications" className="section">
          <div className="container mx-auto px-6">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <p className="section-label">Certifications</p>
              <h2 className="section-title">Validated expertise</h2>
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                {certifications.map((cert) => (
                  <div key={cert} className="card p-6">
                    <p className="text-app font-semibold">{cert}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
        <section id="contact" className="section">
          <div className="container mx-auto px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-12">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <p className="section-label">Contact</p>
              <h2 className="section-title">Let us solve operational challenges together</h2>
              <p className="section-body">
                Open to consulting opportunities, operational improvement projects, and SAP support
                engagements. Reach out directly and your email app will open immediately.
              </p>
              <div className="mt-6 space-y-4 text-muted">
                <p>
                  Phone:{" "}
                  <a className="hover:text-accent" href="tel:+918830951567">
                    +918830951567
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="card p-8 space-y-5"
            >
              <h3 className="text-xl font-heading font-semibold text-app">Email me directly</h3>
              <p className="text-muted">
                Click below to open your email app with my address already filled in.
              </p>
              <a
                href="mailto:pramodbhalerao2001@gmail.com"
                className="btn-primary w-full text-center"
              >
                Email Pramod
              </a>
              <p className="text-xs text-muted">
                Prefer LinkedIn? Connect at{" "}
                <a
                  className="hover:text-accent"
                  href="https://www.linkedin.com/in/pramod-bhalerao0202/"
                  target="_blank"
                  rel="noreferrer"
                >
                  pramod-bhalerao
                </a>
                .
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p>© 2026 Pramod Bhalerao. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}















