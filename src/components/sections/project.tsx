
import { useState } from 'react'
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Database,
  ShieldCheck,
  Users,
  Wallet,
  CheckCircle2,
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

const technologyDetails: Record<string, string> = {
  Python: 'Used for backend application development and business logic.',
  Django: 'Provides the backend web framework and application structure.',
  'Django REST Framework':
    'Supports API development, serializers, and endpoint implementation.',
  PostgreSQL: 'Provides relational database storage for application data.',
  React: 'Used to build the interactive user interface.',
  TypeScript: 'Adds static typing to the frontend application.',
}

function Projects() {
  const [selectedTechnology, setSelectedTechnology] = useState<string | null>(
    null,
  )
  const [showDetails, setShowDetails] = useState(false)

  return (
    <section
      id="projects"
      className="bg-[#EFE7DA] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C47758]">
            Selected Projects
          </p>

          <h2 className="mt-5 text-4xl font-semibold text-[#30251F] sm:text-5xl">
            Work that demonstrates
            <span className="text-[#C47758]">
              {' '}practical execution.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#766B61]">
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
              className="mt-14 overflow-hidden rounded-3xl border border-[#D8C3A5] bg-white shadow-xl shadow-[#30251F]/5 transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#30251F]/10"
            >
              <div className="grid lg:grid-cols-[1fr_1fr]">
                <div className="p-8 sm:p-12">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="rounded-full border border-[#C47758]/25 bg-[#C47758]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#795548]">
                      {project.category}
                    </span>

                    <span className="inline-flex items-center gap-2 rounded-full border border-[#D8C3A5] bg-[#EFE7DA] px-3 py-2 text-xs font-semibold text-[#795548]">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-[#C47758]" />
                      {project.status}
                    </span>
                  </div>

                  <div className="mt-10 flex items-center gap-4">
                    <div className="rounded-2xl bg-[#C47758]/10 p-4 text-[#C47758]">
                      <Icon size={32} />
                    </div>

                    <h3 className="text-4xl font-semibold text-[#30251F]">
                      {project.name}
                    </h3>
                  </div>

                  <p className="mt-7 leading-8 text-[#766B61]">
                    {project.description}
                  </p>

                  <h4 className="mt-9 text-sm font-bold uppercase tracking-widest text-[#30251F]">
                    Key Implementations
                  </h4>

                  <ul className="mt-5 space-y-4">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-[#766B61]"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-1 shrink-0 text-[#C47758]"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-[#30251F]">
                      Technology Stack
                    </h4>

                    <p className="mt-2 text-xs leading-5 text-[#766B61]">
                      Select a technology to explore its role in the project.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">
                      {project.technologies.map((technology) => {
                        const isSelected = selectedTechnology === technology

                        return (
                          <button
                            key={technology}
                            type="button"
                            onClick={() =>
                              setSelectedTechnology(
                                isSelected ? null : technology,
                              )
                            }
                            aria-pressed={isSelected}
                            className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758] focus-visible:ring-offset-2 ${
                              isSelected
                                ? 'border-[#C47758] bg-[#C47758] text-white shadow-md'
                                : 'border-[#E5D9C9] bg-[#F7F2E8] text-[#795548] hover:border-[#C47758] hover:bg-[#EFE7DA]'
                            }`}
                          >
                            {technology}
                          </button>
                        )
                      })}
                    </div>

                    {selectedTechnology && (
                      <div className="mt-5 rounded-xl border border-[#D8C3A5] bg-[#F7F2E8] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-bold text-[#30251F]">
                            {selectedTechnology}
                          </p>

                          <button
                            type="button"
                            onClick={() => setSelectedTechnology(null)}
                            className="text-xs font-semibold text-[#C47758] hover:text-[#795548]"
                          >
                            Clear
                          </button>
                        </div>

                        <p className="mt-2 text-sm leading-6 text-[#766B61]">
                          {technologyDetails[selectedTechnology]}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-center border-t border-[#E5D9C9] bg-[#F7F2E8] p-8 sm:p-12 lg:border-l lg:border-t-0">
                  <div className="mb-8">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#C47758]">
                      Engineering Focus
                    </p>

                    <h4 className="mt-3 text-2xl font-semibold text-[#30251F]">
                      Building the foundations of a payroll platform.
                    </h4>
                  </div>

                  <div className="space-y-6">
                    {capabilities.map((capability) => {
                      const CapabilityIcon = capability.icon

                      return (
                        <div
                          key={capability.title}
                          className="flex items-start gap-4 rounded-xl p-2 transition-colors duration-200 hover:bg-white/70"
                        >
                          <div className="rounded-xl bg-[#C47758]/10 p-3 text-[#C47758]">
                            <CapabilityIcon size={22} />
                          </div>

                          <div>
                            <h5 className="font-semibold text-[#30251F]">
                              {capability.title}
                            </h5>

                            <p className="mt-2 text-sm leading-6 text-[#766B61]">
                              {capability.description}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-8 rounded-2xl border border-[#D8C3A5] bg-white p-5">
                    <p className="text-sm leading-7 text-[#766B61]">
                      PayMII is currently under active development. The
                      portfolio documents implemented functionality rather
                      than presenting the product as a launched service.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowDetails(!showDetails)}
                    aria-expanded={showDetails}
                    className="mt-6 flex w-full items-center justify-between rounded-xl border border-[#D8C3A5] bg-white px-5 py-4 text-left text-sm font-semibold text-[#795548] transition hover:border-[#C47758] hover:text-[#C47758] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758]"
                  >
                    {showDetails
                      ? 'Hide development overview'
                      : 'Explore development overview'}

                    <ChevronDown
                      size={19}
                      className={`transition-transform duration-300 ${
                        showDetails ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showDetails && (
                    <div className="mt-4 rounded-xl border border-[#E5D9C9] bg-white p-5">
                      <p className="text-sm font-bold text-[#30251F]">
                        Current development scope
                      </p>

                      <ul className="mt-4 space-y-3 text-sm leading-6 text-[#766B61]">
                        <li>
                          <span className="font-semibold text-[#795548]">
                            Organisation module:
                          </span>{' '}
                          registration, membership, and role management.
                        </li>
                        <li>
                          <span className="font-semibold text-[#795548]">
                            Employee module:
                          </span>{' '}
                          worker profiles, engagement records, and employee
                          management endpoints.
                        </li>
                        <li>
                          <span className="font-semibold text-[#795548]">
                            Quality assurance:
                          </span>{' '}
                          automated backend tests and application checks.
                        </li>
                      </ul>
                    </div>
                  )}

                  <a
                    href="https://github.com/HaroldAll/PayMII"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 font-semibold text-[#C47758] transition hover:gap-3 hover:text-[#795548] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758]"
                  >
                    View GitHub Project
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          )
        })}

        <div className="mt-8 flex items-center gap-3 text-sm text-[#766B61]">
          <Code2 size={18} />
          More engineering and AI evaluation projects will be added.
        </div>
      </div>
    </section>
  )
}

export default Projects
