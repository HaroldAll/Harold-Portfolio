
import {
  Code2,
  Layers3,
  Database,
  Wrench,
  BrainCircuit,
  Scale,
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

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#080d18] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
            Technical & Professional Skills
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl">
            The tools and capabilities
            <span className="text-blue-500"> behind my work.</span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-slate-400">
            My skill set combines software development technologies,
            AI evaluation methods, analytical reasoning, and professional
            experience in research and compliance.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = group.icon

            return (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-[#101827] p-7 transition hover:-translate-y-1 hover:border-blue-500/40"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {group.title}
                  </h3>
                </div>

                <p className="mt-5 text-sm leading-6 text-slate-400">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-6">
          <p className="text-sm leading-7 text-slate-400">
            <span className="font-bold text-amber-300">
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
