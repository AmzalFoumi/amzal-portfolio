/**
 * Styled (human-facing) CV — intentionally HARDCODED, not data-driven.
 *
 * NOTE: This component does NOT read `src/data/*`, so the `showInStyledCv` flag
 * on projects/roles has no effect here. To add or remove an entry from the styled
 * CV, edit the JSX below by hand. (The ATS PDF, `CvAtsDynamic.tsx`, is the
 * data-driven one and honors the `showInAtsCv` flag.)
 *
 * A parallel data-driven version lives at `CvStyledDynamic.tsx` for future
 * evaluation — this file is kept as-is as the known-good rollback.
 */
export function CvStyledStatic() {
  return (
    <div className="cv-root">
      <div className="cv-page dot-grid p-10">
        <header className="border-b border-[var(--bg-border)] pb-4 mb-4 flex justify-between items-start gap-4">
          <div className="flex-1">
            <h1 className="text-4xl font-bold tracking-tight mb-1">
              Amzal Foumi
            </h1>
            <h2 className="text-sm font-medium text-[var(--accent-brand)] mb-2">
              Engineering Intern @ London Stock Exchange Group (LSEG) | Software
              Engineering across FinTech, Cloud &amp; Agentic AI | 2x AWS
              Certified
            </h2>
            <p className="text-sm text-muted max-w-2xl leading-relaxed">
              Engineering Intern at LSEG and final-year Software Engineering
              undergraduate at SLIIT (3.97 GPA, top 1% of batch). Focused on
              Software Engineering, Cloud, DevOps and Agentic AI, and leading
              technical teams as a volunteer at AIESEC in Sri Lanka.
            </p>
          </div>

          <div className="flex flex-col items-end gap-3 border-l border-[var(--bg-border)] pl-4 shrink-0">
            <div className="text-right text-xs font-mono flex flex-col gap-1.5">
              <a
                href="mailto:mohamedamzal6@gmail.com"
                className="hover:underline"
              >
                mohamedamzal6@gmail.com
              </a>
              <span>+94 70 158 8018</span>
              <span>Colombo, Sri Lanka</span>
            </div>

            <div className="flex gap-2 mt-1">
              <a
                href="https://amzal-portfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                title="Portfolio"
                className="flex flex-col items-center gap-1 group hover:-translate-y-0.5 transition-transform"
              >
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://amzal-portfolio.vercel.app/"
                  alt="Portfolio QR"
                  className="w-[42px] h-[42px] border border-[var(--bg-border)] rounded-[4px] p-0.5 mix-blend-multiply bg-white shadow-sm group-hover:border-[var(--accent-brand)]"
                  loading="lazy"
                />
                <span className="text-[0.5rem] font-mono text-muted uppercase group-hover:text-[var(--accent-brand)]">
                  Portfolio
                </span>
              </a>
              <a
                href="https://github.com/AmzalFoumi"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="flex flex-col items-center gap-1 group hover:-translate-y-0.5 transition-transform"
              >
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://github.com/AmzalFoumi"
                  alt="GitHub QR"
                  className="w-[42px] h-[42px] border border-[var(--bg-border)] rounded-[4px] p-0.5 mix-blend-multiply bg-white shadow-sm group-hover:border-[var(--accent-brand)]"
                  loading="lazy"
                />
                <span className="text-[0.5rem] font-mono text-muted uppercase group-hover:text-[var(--accent-brand)]">
                  GitHub
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/amzalfoumi/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="flex flex-col items-center gap-1 group hover:-translate-y-0.5 transition-transform"
              >
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://www.linkedin.com/in/amzalfoumi/"
                  alt="LinkedIn QR"
                  className="w-[42px] h-[42px] border border-[var(--bg-border)] rounded-[4px] p-0.5 mix-blend-multiply bg-white shadow-sm group-hover:border-[var(--accent-brand)]"
                  loading="lazy"
                />
                <span className="text-[0.5rem] font-mono text-muted uppercase group-hover:text-[var(--accent-brand)]">
                  LinkedIn
                </span>
              </a>
            </div>
          </div>
        </header>

        <div className="grid-layout">
          <div className="flex flex-col gap-4">
            <section>
              <h3 className="section-title">Work Experience</h3>

              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-sm">Engineering Intern</h4>
                  <span className="text-xs text-muted font-mono">
                    Nov 2026 - Present
                  </span>
                </div>
                <p className="text-xs text-muted mb-1">London Stock Exchange Group (LSEG), Malabe</p>
                <ul className="list-disc list-outside pl-4 text-xs space-y-1 text-gray-700">
                  <li>
                    Working on testing and on financial and exchange systems for
                    Millennium Exchange, LSEG&apos;s trading platform, using Java,
                    C++ and Python.
                  </li>
                  <li>
                    Contributing to an internal agentic development framework: using
                    it, refining it, and comparing how its variations perform with
                    coding harnesses such as GitHub Copilot.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h3 className="section-title">
                Technical Volunteering - AIESEC in Sri Lanka
              </h3>

              <div className="mb-3">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-sm">Technical Lead</h4>
                  <span className="text-xs text-muted font-mono">
                    Sep 2026 - Present
                  </span>
                </div>
                <ul className="list-disc list-outside pl-4 text-xs space-y-1 text-gray-700">
                  <li>
                    Overseeing multiple teams and projects, with ownership of
                    delivery, and stepping into development when needed.
                  </li>
                  <li>
                    Working with management on developer allocation, cloud resources,
                    cost, security and build-or-buy decisions.
                  </li>
                </ul>
              </div>

              <div className="mb-3">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-sm">Software Engineering Team Lead</h4>
                  <span className="text-xs text-muted font-mono">
                    Feb 2026 - Sep 2026
                  </span>
                </div>
                <ul className="list-disc list-outside pl-4 text-xs space-y-1 text-gray-700">
                  <li>
                    Led the team building a Finance dashboard with Supabase, React
                    and Recharts.
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-sm">Software Engineer - National Dev Team</h4>
                  <span className="text-xs text-muted font-mono">
                    Mar 2025 - Feb 2026
                  </span>
                </div>
                <ul className="list-disc list-outside pl-4 text-xs space-y-1 text-gray-700">
                  <li>
                    Developed and maintained production apps for the AIESEC network.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h3 className="section-title">Notable Projects</h3>

              <div className="mb-3">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-sm">AIsle</h4>
                  <div className="flex gap-2">
                    <a
                      href="https://github.com/AmzalFoumi/agentic-erp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono hover:underline text-[var(--accent-brand)]"
                    >
                      GitHub &#8599;
                    </a>
                  </div>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed mb-2">
                  Supermarket inventory ERP where the business logic is written
                  once and served through two front doors: a FastAPI HTTP API
                  for the Next.js manager UI, and an MCP server exposing the
                  same operations as tools an AI agent can call.{" "}
                  <strong>
                    Top 10 finalist from 700+ applicants, Ascentic AI Launch Pad
                    2026.
                  </strong>
                </p>
                <div className="flex flex-wrap gap-1">
                  <span className="tag">Python</span>
                  <span className="tag">FastAPI</span>
                  <span className="tag">MCP</span>
                  <span className="tag">AI Agents</span>
                  <span className="tag">PostgreSQL</span>
                  <span className="tag">Next.js</span>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-sm">Distributed Health</h4>
                  <div className="flex gap-2">
                    <a
                      href="https://github.com/Distributed-Health-System"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono hover:underline text-[var(--accent-brand)]"
                    >
                      GitHub &#8599;
                    </a>
                    <a
                      href="https://medium.com/@mohamedamzal6/system-design-from-minikube-to-eks-with-terraform-e024a54f4a5a"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono hover:underline text-[var(--accent-brand)]"
                    >
                      Article &#8599;
                    </a>
                  </div>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed mb-2">
                  Cloud-native healthcare platform built as microservices, with
                  AI symptom checking, appointments, telemedicine and report
                  management. Runs on Kubernetes (AWS EKS, provisioned via
                  Terraform) with a GitOps CD pipeline using GitHub Actions and
                  ArgoCD.
                </p>
                <div className="flex flex-wrap gap-1">
                  <span className="tag">Next.js</span>
                  <span className="tag">Nest.js</span>
                  <span className="tag">Kubernetes</span>
                  <span className="tag">AWS EKS</span>
                  <span className="tag">Terraform</span>
                  <span className="tag">ArgoCD</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-sm">Itinerary.ai</h4>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed mb-2">
                  AI-powered web app for tourists to generate, share, and book
                  travel itineraries. Achieved an A+ (Top 0.3% out of 1,500+
                  students) in the 2nd-year IT Project module.
                </p>
                <div className="flex flex-wrap gap-1">
                  <span className="tag">Next.js</span>
                  <span className="tag">Node.js</span>
                  <span className="tag">MongoDB</span>
                  <span className="tag">MinIO</span>
                </div>
              </div>
            </section>

            <section>
              <h3 className="section-title">Leadership &amp; Comm.</h3>
              <div className="text-xs text-gray-700 leading-relaxed">
                <p className="mb-2">
                  <strong>IR Manager, AIESEC in SLIIT</strong> (Jan 2026 - Present):
                  Managing 3 teams for Incoming Global Talent. Previously{" "}
                  <strong>IR Team Leader</strong> (Jan 2025 - Jan 2026). Awarded{" "}
                  <em>&ldquo;Best Performing iGT IR &amp; M Leader&rdquo;</em> at
                  Legacy 2025.
                </p>
                <p>
                  <strong>Core Competencies:</strong> Cross-Cultural Collaboration,
                  Stakeholder Management, Agile Team Leadership.
                </p>
              </div>
            </section>
          </div>

          <div className="flex flex-col gap-4">
            <section>
              <h3 className="section-title">Education</h3>
              <div>
                <h4 className="font-bold text-sm">
                  BSc IT (Software Engineering)
                </h4>
                <p className="text-xs font-medium mt-1">SLIIT</p>
                <p className="text-xs text-muted font-mono mb-2">
                  Oct 2023 - Nov 2027
                </p>

                <div className="bg-[var(--bg-base)] p-3 rounded-md border border-[var(--bg-border)]">
                  <div className="text-2xl font-bold text-[var(--accent-brand)] leading-none mb-1">
                    3.97{" "}
                    <span className="text-sm text-gray-500 font-normal">
                      GPA
                    </span>
                  </div>
                  <ul className="list-none text-xs space-y-1 text-gray-700">
                    <li className="flex items-start gap-1">
                      <span className="text-[var(--accent-brand)]">
                        &rsaquo;
                      </span>
                      Consistent Dean&apos;s List
                    </li>
                    <li className="flex items-start gap-1">
                      <span className="text-[var(--accent-brand)]">
                        &rsaquo;
                      </span>
                      Top 1% Merit Scholarship
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h3 className="section-title">Technical Skills</h3>

              <div className="mb-3">
                <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-2">
                  Languages &amp; Frameworks
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  <span className="tag">React</span>
                  <span className="tag">Next.js</span>
                  <span className="tag">Node.js</span>
                  <span className="tag">Express.js</span>
                  <span className="tag">Nest.js</span>
                  <span className="tag">TypeScript</span>
                  <span className="tag">Java</span>
                  <span className="tag">C++</span>
                  <span className="tag">Kotlin</span>
                  <span className="tag">Python</span>
                  <span className="tag">FastAPI</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-2">
                  Architecture &amp; Infrastructure
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  <span className="tag">Kubernetes</span>
                  <span className="tag">Docker</span>
                  <span className="tag">Amazon Web Services</span>
                  <span className="tag">Microservices</span>
                  <span className="tag">Domain Driven Design</span>
                  <span className="tag">MVC</span>
                  <span className="tag">GitOps</span>
                  <span className="tag">ArgoCD</span>
                  <span className="tag">Terraform</span>
                  <span className="tag">GitHub Actions</span>
                  <span className="tag">PostgreSQL</span>
                  <span className="tag">MongoDB</span>
                  <span className="tag">Supabase</span>
                </div>
              </div>
            </section>

            <section>
              <h3 className="section-title">Certifications</h3>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center gap-3">
                  <p className="text-xs text-gray-700 leading-relaxed">
                    <strong>AWS Certified AI Practitioner</strong> — Amazon Web
                    Services (Jul 2026)
                  </p>
                  <a
                    href="https://www.credly.com/badges/55eb817e-6eb4-4405-a18b-465476128171/public_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Verify credential"
                    className="flex flex-col items-center gap-1 group hover:-translate-y-0.5 transition-transform shrink-0"
                  >
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://www.credly.com/badges/55eb817e-6eb4-4405-a18b-465476128171/public_url"
                      alt="Certification verification QR"
                      className="w-[42px] h-[42px] border border-[var(--bg-border)] rounded-[4px] p-0.5 mix-blend-multiply bg-white shadow-sm group-hover:border-[var(--accent-brand)]"
                      loading="lazy"
                    />
                    <span className="text-[0.5rem] font-mono text-muted uppercase group-hover:text-[var(--accent-brand)]">
                      Verify
                    </span>
                  </a>
                </div>
                <div className="flex justify-between items-center gap-3">
                  <p className="text-xs text-gray-700 leading-relaxed">
                    <strong>AWS Certified Cloud Practitioner</strong> — Amazon
                    Web Services (Jul 2026)
                  </p>
                  <a
                    href="https://www.credly.com/badges/79ff4dec-c5ee-4cde-878f-08401d8325a4/public_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Verify credential"
                    className="flex flex-col items-center gap-1 group hover:-translate-y-0.5 transition-transform shrink-0"
                  >
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://www.credly.com/badges/79ff4dec-c5ee-4cde-878f-08401d8325a4/public_url"
                      alt="Certification verification QR"
                      className="w-[42px] h-[42px] border border-[var(--bg-border)] rounded-[4px] p-0.5 mix-blend-multiply bg-white shadow-sm group-hover:border-[var(--accent-brand)]"
                      loading="lazy"
                    />
                    <span className="text-[0.5rem] font-mono text-muted uppercase group-hover:text-[var(--accent-brand)]">
                      Verify
                    </span>
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
