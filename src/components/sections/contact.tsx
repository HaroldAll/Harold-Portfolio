
import { useState, type FormEvent } from 'react'
import {
  MapPin,
  ArrowUpRight,
  MessageSquare,
  Mail,
  Phone,
  Code2,
  BriefcaseBusiness,
  Send,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

const contactMethods = [
  {
    label: 'Email',
    value: 'haroldosagiede@gmail.com',
    href: 'mailto:haroldosagiede@gmail.com',
    icon: Mail,
  },
  {
    label: 'Phone / WhatsApp',
    value: '+234 812 602 1600',
    href: 'https://wa.me/2348126021600',
    icon: Phone,
  },
  {
    label: 'GitHub',
    value: 'github.com/HaroldAll',
    href: 'https://github.com/HaroldAll',
    icon: Code2,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/harold-osagiede',
    href: 'https://www.linkedin.com/in/harold-osagiede/',
    icon: BriefcaseBusiness,
  },
]

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: '',
  })

  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')

  const [feedback, setFeedback] = useState('')

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (formData.botcheck) {
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

    if (!accessKey) {
      setStatus('error')
      setFeedback(
        'The contact form is not configured yet. Please use the email link instead.',
      )
      return
    }

    setStatus('loading')
    setFeedback('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio enquiry from ${formData.name}`,
          from_name: 'Harold Osagiede Portfolio',
          botcheck: formData.botcheck,
        }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setStatus('success')
        setFeedback(
          'Your message has been sent successfully. I will get back to you.',
        )

        setFormData({
          name: '',
          email: '',
          message: '',
          botcheck: '',
        })
      } else {
        throw new Error(
          result.message || 'Unable to send your message. Please try again.',
        )
      }
    } catch (error) {
      setStatus('error')
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
      )
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#30251F] px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#795548]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8C3A5]/20 bg-[#795548]/20 px-4 py-2">
              <MessageSquare size={15} className="text-[#D99576]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D8C3A5]">
                Get in touch
              </span>
            </div>

            <h2 className="max-w-xl font-serif text-4xl font-semibold leading-tight text-[#F7F2E8] sm:text-5xl lg:text-6xl">
              Let's discuss your next project.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#D8C3A5]/80">
              I am open to opportunities involving software development,
              AI evaluation, product development, and technology-focused
              collaboration. If you have a project or opportunity worth
              discussing, feel free to reach out.
            </p>

            <div className="mt-10 flex items-center gap-3 text-sm text-[#D8C3A5]/80">
              <MapPin size={18} className="text-[#D99576]" />
              <span>Nigeria · Open to remote opportunities</span>
            </div>

            <a
              href="mailto:haroldosagiede@gmail.com"
              className="mt-10 inline-flex items-center gap-3 rounded-md bg-[#C47758] px-7 py-4 font-bold text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#B66A4C]"
            >
              Send me an email
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {contactMethods.map((method) => {
              const Icon = method.icon

              return (
                <a
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group rounded-2xl border border-[#D8C3A5]/15 bg-[#3B2D25] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#C47758]/60"
                >
                  <div className="mb-6 inline-flex rounded-xl bg-[#795548]/40 p-3 text-[#D99576] transition-colors group-hover:bg-[#C47758]/20">
                    <Icon size={23} />
                  </div>

                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D8C3A5]/60">
                    {method.label}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="break-all text-sm font-semibold text-[#F7F2E8]">
                      {method.value}
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-[#D99576] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-20 grid gap-10 rounded-3xl border border-[#D8C3A5]/20 bg-[#3B2D25] p-6 sm:p-9 lg:grid-cols-2 lg:p-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D99576]">
              Send an enquiry
            </p>

            <h3 className="mt-4 text-3xl font-semibold text-[#F7F2E8]">
              Have something in mind?
            </h3>

            <p className="mt-5 leading-8 text-[#D8C3A5]/75">
              Share a little information about your project, collaboration
              or opportunity. Your message will be delivered directly to
              my email.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-semibold text-[#F7F2E8]"
              >
                Your name
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                maxLength={100}
                autoComplete="name"
                placeholder="Enter your name"
                className="w-full rounded-xl border border-[#D8C3A5]/20 bg-[#30251F] px-4 py-3 text-sm text-white placeholder:text-[#D8C3A5]/40 outline-none transition focus:border-[#C47758] focus:ring-2 focus:ring-[#C47758]/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-semibold text-[#F7F2E8]"
              >
                Email address
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                maxLength={254}
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#D8C3A5]/20 bg-[#30251F] px-4 py-3 text-sm text-white placeholder:text-[#D8C3A5]/40 outline-none transition focus:border-[#C47758] focus:ring-2 focus:ring-[#C47758]/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-semibold text-[#F7F2E8]"
              >
                Your message
              </label>

              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-y rounded-xl border border-[#D8C3A5]/20 bg-[#30251F] px-4 py-3 text-sm text-white placeholder:text-[#D8C3A5]/40 outline-none transition focus:border-[#C47758] focus:ring-2 focus:ring-[#C47758]/20"
              />
            </div>

            <div
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
            >
              <label htmlFor="contact-botcheck">Leave this field empty</label>
              <input
                id="contact-botcheck"
                type="text"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                value={formData.botcheck}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#C47758] px-6 py-4 font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#B66A4C] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C3A5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3B2D25]"
            >
              {status === 'loading' ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Sending message...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send message
                </>
              )}
            </button>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-3 rounded-xl p-4 text-sm leading-6 ${
                  status === 'success'
                    ? 'bg-green-500/10 text-green-200'
                    : 'bg-red-500/10 text-red-200'
                }`}
              >
                {status === 'success' ? (
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                ) : (
                  <AlertCircle size={19} className="mt-0.5 shrink-0" />
                )}
                <span>{feedback}</span>
              </div>
            )}
          </form>
        </div>

        <div className="mt-24 border-t border-[#D8C3A5]/15 pt-8">
          <p className="text-center text-sm text-[#D8C3A5]/50">
            Building thoughtfully. Evaluating critically. Improving continuously.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
