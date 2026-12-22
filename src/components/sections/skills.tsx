
import { useState } from 'react'
import {
  Code2,
  Layers3,
  Database,
  Wrench,
  BrainCircuit,
  Scale,
  Check,
  Filter,
  Info,
  X,
} from 'lucide-react'

const skillGroups = [
  {
    icon: Code2,
    title: 'Programming Languages',
    description: 'Languages used in application development.',
    skills: ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    icon: Layers3,
    title: 'Frameworks & Libraries',
    description: 'Technologies used to build web applications.',
    skills: ['React', 'Django', 'Django REST Framework', 'Tailwind CSS'],
  },
  {
    icon: Database,
    title: 'Databases & APIs',
    description: 'Data management and application communication.',
    skills: ['PostgreSQL', 'REST APIs', 'JSON', 'Axios'],
  },
  {
    icon: Wrench,
    title: 'Development Tools',
    description: 'Tools used throughout the development workflow.',
    skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'Postman'],
  },
  {
    icon: BrainCircuit,
    title: 'AI & Evaluation',
    description: 'Analytical assessment of AI-generated outputs.',
    skills: [
      'Prompt Analysis',
      'Factual Verification',
      'Instruction Adherence',
      'Reasoning Assessment',
      'Response Evaluation',
    ],
  },
  {
    icon: Scale,
    title: 'Professional Competencies',
    description: 'Transferable skills supporting technical work.',
    skills: [
      'Legal Research',
      'Analytical Writing',
      'Compliance Monitoring',
      'Policy Development',
      'Problem Solving',
      'Team Supervision',
    ],
  },
]

const skillDescriptions: Record<string, string> = {
  Python:
    'A versatile programming language used for backend development, automation, data processing, and application logic.',
  JavaScript:
    'A programming language that powers interactive behaviour and dynamic features in web applications.',
  TypeScript:
    'A typed superset of JavaScript that improves code reliability, maintainability, and development workflows.',
  HTML:
    'The markup language used to structure content and define the elements of web pages.',
  CSS:
    'The styling language used to control layouts, typography, colours, responsiveness, and visual presentation.',
  React:
    'A component-based JavaScript library for building interactive and reusable user interfaces.',
  Django:
    'A Python web framework used to build secure, structured, and maintainable backend applications.',
  'Django REST Framework':
    'A Django toolkit for building REST APIs, including serializers, authentication, permissions, and endpoints.',
  'Tailwind CSS':
    'A utility-first CSS framework for building responsive interfaces through reusable utility classes.',
  PostgreSQL:
    'A relational database system used to store, organise, query, and maintain structured application data.',
  'REST APIs':
    'Interfaces that allow applications to communicate through HTTP requests and structured responses.',
  JSON:
    'A lightweight data-interchange format commonly used to exchange structured information between applications.',
  Axios:
    'A JavaScript HTTP client used to send requests to APIs and handle their responses.',
  Git:
    'A version control system used to track code changes, manage branches, and collaborate on development.',
  GitHub:
    'A platform for hosting repositories, reviewing code, managing issues, and collaborating on software projects.',
  'VS Code':
    'A code editor used for writing, debugging, navigating, and managing application development projects.',
  Vite:
    'A frontend development and build tool that provides a fast development server and optimised production builds.',
  Postman:
    'An API development tool used to send requests, inspect responses, and test endpoint behaviour.',
  'Prompt Analysis':
    'Examining AI prompts to understand their objectives, constraints, context, and expected outputs.',
  'Factual Verification':
    'Checking generated responses against reliable information to identify unsupported or inaccurate claims.',
  'Instruction Adherence':
    'Assessing whether an AI response follows the user’s stated instructions, requirements, and restrictions.',
  'Reasoning Assessment':
    'Evaluating the logical consistency, calculations, assumptions, and conclusions within an AI response.',
  'Response Evaluation':
    'Reviewing AI-generated content for accuracy, relevance, completeness, clarity, and overall quality.',
  'Legal Research':
    'Identifying, interpreting, and analysing legislation, judicial authorities, and other relevant legal materials.',
  'Analytical Writing':
    'Communicating complex information through structured reasoning, clear explanations, and evidence-based arguments.',
  'Compliance Monitoring':
    'Reviewing processes and organisational activities to assess adherence to applicable policies and requirements.',
  'Policy Development':
    'Developing structured organisational policies, procedures, and guidelines to support consistent operations.',
  'Problem Solving':
    'Identifying problems, examining available information, and developing practical solutions.',
  'Team Supervision':
    'Coordinating work, monitoring performance, and supporting team members in achieving operational objectives.',
}

function Skills() {
  const [activeFilter, setActiveFilter] = useState('All Skills')
  const [activeSkill, setActiveSkill] = useState<string | null>(null)

  // Retains the last displayed explanation so the closing
  // animation can finish without the content disappearing.
  const [displayedSkills, setDisplayedSkills] = useState<
    Record<string, string>
  >({})

  const filters = [
    'All Skills',
    ...skillGroups.map((group) => group.title),
  ]

  const visibleGroups =
    activeFilter === 'All Skills'
      ? skillGroups
      : skillGroups.filter((group) => group.title === activeFilter)

  const totalSkills = skillGroups.reduce(
    (total, group) => total + group.skills.length,
    0,
  )

  const activateSkill = (groupTitle: string, skill: string) => {
    setDisplayedSkills((current) => ({
      ...current,
      [groupTitle]: skill,
    }))

    setActiveSkill(skill)
  }

  const closeSkill = () => {
    setActiveSkill(null)
  }

  return (
    <section
      id="skills"
      className="bg-[#D8C3A5] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C47758]">
            Technical & Professional Skills
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight text-[#30251F] sm:text-5xl">
            The tools and capabilities
            <span className="text-[#C47758]"> behind my work.</span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-[#766B61]">
            My skill set combines software development technologies,
            AI evaluation methods, analytical reasoning, and professional
            experience in research and compliance.
          </p>
        </div>

        {/* Skills overview */}
        <div className="mt-12 flex flex-wrap gap-4">
          <div className="rounded-xl border border-[#C47758]/20 bg-[#F7F2E8]/80 px-5 py-4">
            <p className="text-2xl font-bold text-[#30251F]">
              {skillGroups.length}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#766B61]">
              Skill Categories
            </p>
          </div>

          <div className="rounded-xl border border-[#C47758]/20 bg-[#F7F2E8]/80 px-5 py-4">
            <p className="text-2xl font-bold text-[#30251F]">
              {totalSkills}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#766B61]">
              Listed Skills
            </p>
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-14">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#795548]">
            <Filter size={17} />
            Explore by category
          </div>

          <div
            className="mt-5 flex flex-wrap gap-3"
            role="group"
            aria-label="Filter skills by category"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter)
                    closeSkill()
                  }}
                  aria-pressed={isActive}
                  className={`rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758] focus-visible:ring-offset-2 ${
                    isActive
                      ? 'border-[#30251F] bg-[#30251F] text-[#F7F2E8] shadow-md'
                      : 'border-[#B99E7D] bg-[#F7F2E8]/70 text-[#795548] hover:border-[#C47758] hover:bg-white'
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </div>

        {/* Skill cards */}
        <div
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
        >
          {visibleGroups.map((group) => {
            const Icon = group.icon
            const displayedSkill = displayedSkills[group.title]
            const isOpen = activeSkill === displayedSkill

            return (
              <div
                key={group.title}
                className="rounded-2xl border border-[#E5D9C9] bg-[#F7F2E8] p-7 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#C47758]/50 hover:shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-[#C47758]/10 p-3 text-[#C47758]">
                    <Icon size={24} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#30251F]">
                      {group.title}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#A65D40]">
                      {group.skills.length} skills
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-6 text-[#766B61]">
                  {group.description}
                </p>

                {/* Interactive skill buttons */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isActive = activeSkill === skill

                    return (
                      <button
                        key={skill}
                        type="button"
                       onMouseEnter={() =>
  activateSkill(group.title, skill)
}
onMouseLeave={() => {
  if (activeSkill === skill) {
    closeSkill()
  }
}}
onFocus={() =>
  activateSkill(group.title, skill)
}
                        onClick={() => {
                          if (isActive) {
                            closeSkill()
                          } else {
                            activateSkill(group.title, skill)
                          }
                        }}
                        aria-pressed={isActive}
                        aria-label={`${skill}: ${skillDescriptions[skill]}`}
                        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758] focus-visible:ring-offset-2 ${
                          isActive
                            ? 'scale-[1.03] border-[#C47758] bg-[#C47758] text-white shadow-md'
                            : 'border-[#E5D9C9] bg-white text-[#5F554D] hover:-translate-y-0.5 hover:border-[#C47758] hover:bg-[#EFE7DA] hover:text-[#A65D40]'
                        }`}
                      >
                        <Check size={13} />
                        {skill}
                      </button>
                    )
                  })}
                </div>

                {/* Smooth dropdown transition */}
                <div
                  className={`grid transition-[grid-template-rows,opacity,margin] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? 'mt-5 grid-rows-[1fr] opacity-100'
                      : 'mt-0 grid-rows-[0fr] opacity-0'
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="min-h-0 overflow-hidden">
                    {displayedSkill && (
                      <div
                        className={`rounded-xl border border-[#D8C3A5] bg-white p-4 shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? 'translate-y-0 scale-100'
                            : '-translate-y-2 scale-[0.98]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <Info
                              size={17}
                              className="shrink-0 text-[#C47758]"
                            />

                            <h4 className="text-sm font-bold text-[#30251F]">
                              {displayedSkill}
                            </h4>
                          </div>

                          <button
                            type="button"
                            onClick={closeSkill}
                            aria-label="Close skill explanation"
                            tabIndex={isOpen ? 0 : -1}
                            className="rounded-md p-1 text-[#766B61] transition-all duration-300 hover:rotate-90 hover:bg-[#F7F2E8] hover:text-[#C47758] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47758]"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        <p className="mt-3 text-sm leading-6 text-[#766B61]">
                          {skillDescriptions[displayedSkill]}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <p className="mt-5 text-xs text-[#A39483]">
                  
                </p>
              </div>
            )
          })}
        </div>

        {/* Skills disclaimer */}
        <div className="mt-12 rounded-2xl border border-[#C47758]/25 bg-[#F7F2E8]/70 p-6">
          <p className="text-sm leading-7 text-[#766B61]">
            <span className="font-bold text-[#A65D40]">
              Skills representation:
            </span>{' '}
            This list reflects technologies and competencies relevant to
            my current development work and practical learning. Individual
            tools should be included in job applications only where I can
            demonstrate working knowledge.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Skills
