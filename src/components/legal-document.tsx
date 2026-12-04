import type { ReactNode } from 'react'

export type LegalSection = {
  id: string
  title: string
  body: ReactNode
}

type LegalDocumentProps = {
  title: string
  updatedAt: string
  intro: string
  sections: LegalSection[]
}

export function LegalDocument({
  title,
  updatedAt,
  intro,
  sections,
}: LegalDocumentProps) {
  return (
    <div className="bg-white text-brand-dark">
      <header className="relative border-b border-brand-blue/10 bg-brand-blue/[0.025] pt-32 pb-14 sm:pt-36 sm:pb-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(0_64_205/0.12),transparent_36%)]"
        />
        <div className="page-shell relative">
          <p className="text-sm font-extrabold text-brand-blue">
            Last updated {updatedAt}
          </p>
          <h1 className="mt-4 text-4xl leading-tight font-extrabold text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-brand-dark/75 sm:text-lg sm:leading-8">
            {intro}
          </p>
        </div>
      </header>

      <div className="page-shell grid gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
        <nav
          aria-labelledby="legal-contents"
          className="rounded-xl border border-brand-blue/10 bg-brand-blue/[0.03] p-5 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto"
        >
          <h2
            id="legal-contents"
            className="px-2 text-sm font-extrabold text-brand-blue"
          >
            On this page
          </h2>
          <ol className="mt-3 grid gap-1 text-sm">
            {sections.map(({ id, title: sectionTitle }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex min-h-10 items-center rounded-lg px-2 py-2 font-semibold text-brand-dark/75 no-underline hover:bg-white hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  {sectionTitle}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid min-w-0 gap-5 lg:col-start-1 lg:row-start-1">
          {sections.map(({ id, title: sectionTitle, body }) => (
            <section
              key={id}
              aria-labelledby={id}
              className="min-w-0 rounded-xl border border-brand-blue/10 bg-white p-5 shadow-[0_16px_38px_rgb(0_14_53/0.06)] sm:p-7"
            >
              <h2
                id={id}
                className="scroll-mt-28 text-xl leading-snug font-extrabold sm:text-2xl"
              >
                {sectionTitle}
              </h2>
              <div className="mt-4 grid gap-4 text-base leading-8 wrap-break-word text-brand-dark/75 [&_a]:font-semibold [&_a]:text-brand-blue [&_a]:underline [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
