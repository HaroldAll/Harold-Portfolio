
import {
  ArrowUpRight,
  Code2,
  Database,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react'

const projects = [
  {
    name: 'PayMII',
    category: 'Full-Stack SaaS Development',
    status: 'In Development',
    description:
      'A multi-tenant payroll automation and workforce management platform designed to help organisations manage employees, payroll operations, and workforce information.',
    features: [
      'Organisation registration and membership management',
      'Employee records and workforce management',
      'Role-based access control',
      'REST API development',
      'Automated backend testing',
    ],
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'PostgreSQL',
      'React',
      'TypeScript',
    ],
    icon: Wallet,
  },
]

const capabilities = [
  {
    icon: Database,
    title: 'Backend Architecture',
    description: 'Data models, APIs, serializers, and database integration.',
  },
  {
    icon: ShieldCheck,
    title: 'Access Control',
    description: 'Organisation memberships, permissions, and role-based security.',
  },
  {
    icon: Users,
    title: 'Workforce Management',
    description: 'Employee records, engagement categories, and profile management.',
  },
]

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#080d18] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
            Selected Projects
          </p>

          <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">
            Work that demonstrates
            <span className="text-blue-500"> practical execution.</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            I use practical projects to develop, test, and demonstrate my
            technical capabilities. Here is a closer look at my current
            featured project.
          </p>
        </div>

        {projects.map((project) => {
          const Icon = project.icon

          return (
            <div
              key={project.name}
              className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#101827]"
            >
              <div className="grid lg:grid-cols-[1fr_1fr]">
                <div className="p-8 sm:p-12">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                      {project.category}
                    </span>

                    <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
                      {project.status}
                    </span>
                  </div>

                  <div className="mt-10 flex items-center gap-4">
                    <div className="rounded-2xl bg-blue-500/15 p-4 text-blue-400">
                      <Icon size={32} />
                    </div>

                    <h3 className="text-4xl font-black text-white">
                      {project.name}
                    </h3>
                  </div>

                  <p className="mt-7 leading-8 text-slate-400">
                    {project.description}
                  </p>

                  <h4 className="mt-9 text-sm font-bold uppercase tracking-widest text-white">
                    Key Implementations
                  </h4>

                  <ul className="mt-5 space-y-4">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10 flex flex-wrap gap-3">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-center border-t border-white/10 bg-[#0c1422] p-8 sm:p-12 lg:border-l lg:border-t-0">
                  <div className="mb-8">
                    <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
                      Engineering Focus
                    </p>

                    <h4 className="mt-3 text-2xl font-bold text-white">
                      Building the foundations of a payroll platform.
                    </h4>
                  </div>

                  <div className="space-y-6">
                    {capabilities.map((capability) => {
                      const CapabilityIcon = capability.icon

                      return (
                        <div
                          key={capability.title}
                          className="flex items-start gap-4"
                        >
                          <div className="rounded-xl bg-white/5 p-3 text-blue-400">
                            <CapabilityIcon size={22} />
                          </div>

                          <div>
                            <h5 className="font-semibold text-white">
                              {capability.title}
                            </h5>

                            <p className="mt-2 text-sm leading-6 text-slate-400">
                              {capability.description}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-10 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5">
                    <p className="text-sm leading-7 text-slate-300">
                      PayMII is currently under active development. The
                      portfolio documents implemented functionality rather
                      than presenting the product as a launched service.
                    </p>
                  </div>

                  <a
                    href="https://github.com/HaroldAll/PayMII"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    View GitHub Projects
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          )
        })}

        <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
          <Code2 size={18} />
          More engineering and AI evaluation projects will be added.
        </div>
      </div>
    </section>
  )
}

export default Projects
