import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "@/components/landing/logo";
import { siteConfig } from "@/lib/site-config";

const contactEmail = "mk0641137@gmail.com";
const effectiveDate = "2026-10-22";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How DeepHour collects, uses, stores, and protects information, plus your rights and how to contact the service provider.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    type: "article",
    url: "/privacy-policy",
    siteName: siteConfig.name,
    title: "Privacy Policy · DeepHour",
    description:
      "How DeepHour collects, uses, stores, and protects information, plus your rights and how to contact the service provider.",
  },
};

function EmailLink() {
  return (
    <a
      href={`mailto:${contactEmail}`}
      className="font-medium text-forest underline decoration-forest/30 underline-offset-4 transition-colors duration-300 hover:decoration-forest"
    >
      {contactEmail}
    </a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-ink/10 pt-9 first:border-t-0 first:pt-0">
      <h2
        id={id}
        className="font-serif text-[clamp(1.45rem,2.4vw,1.9rem)] leading-tight tracking-[-0.01em] text-ink"
      >
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[0.95rem] leading-[1.85] text-ink/80">{children}</div>
    </section>
  );
}

function PolicyList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2.5 pl-1">
      {items.map((item, index) => (
        <li key={index} className="relative pl-5">
          <span
            aria-hidden="true"
            className="absolute left-0 top-[0.72em] size-1.5 -translate-y-1/2 rounded-full bg-sage"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
        <div className="container-page flex h-[var(--nav-height)] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="DeepHour home"
            className="shrink-0 transition-opacity duration-300 hover:opacity-75"
          >
            <Logo markSize={28} />
          </Link>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[0.82rem] font-medium text-muted transition-colors duration-300 hover:text-ink"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Back to home
          </Link>
        </div>
      </header>

      <main className="container-page flex-1 py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">Legal · Privacy</span>
              <h1 className="mt-5 font-serif text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.02em] text-ink">
                Privacy <span className="italic text-forest">Policy</span>
              </h1>
              <p className="mt-5 max-w-[21rem] text-[0.95rem] leading-[1.8] text-muted">
                A plain-language record of what DeepHour collects, why, and the choices you keep.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper-bright px-3.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-forest" />
                Effective {effectiveDate}
              </span>

              <div className="mt-8 border-t border-ink/10 pt-6">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                  Contact
                </p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="group mt-3 flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-paper-bright px-4 py-3 transition-colors duration-300 hover:border-forest/40 hover:bg-cream"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-forest/8 text-forest"
                    >
                      <Mail className="size-3.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.66rem] uppercase tracking-[0.14em] text-muted">
                        Email
                      </span>
                      <span className="block truncate text-[0.84rem] font-medium text-ink transition-colors duration-300 group-hover:text-forest">
                        {contactEmail}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                  />
                </a>
              </div>
            </div>
          </div>

          <article className="lg:col-span-7 lg:col-start-6">
            <div className="rounded-[1.6rem] border border-ink/10 bg-paper-bright p-6 shadow-frame sm:p-10">
              <div className="space-y-9">
                <p className="text-[1.02rem] leading-[1.85] text-ink">
                  This privacy policy applies to the DeepHour app for mobile devices, together with any
                  related services operated by Mohit Kumar (collectively, the &quot;Application&quot;).
                  Mohit Kumar is hereby referred to as the &quot;Service Provider&quot;.
                </p>

                <Section id="information-collection" title="Information Collection and Use">
                  <p>
                    The Application collects information when you download and use it. This information
                    may include information such as
                  </p>
                  <PolicyList
                    items={[
                      "Your device's Internet Protocol address",
                      "The pages of the Application that you visit, the time and date of your visit, the time spent on those pages",
                      "The time spent on the Application",
                      "your mobile operating system you use",
                    ]}
                  />
                </Section>

                <Section id="cookies" title="Cookies and tracking technologies">
                  <p>
                    The Application or its third-party SDKs may use cookies, SDKs, pixels, and similar
                    technologies to support functionality, analytics, or service delivery. Where required
                    by applicable law, the Service Provider will obtain consent before using non-essential
                    tracking technologies.
                  </p>
                </Section>

                <Section id="your-rights" title="Your Rights">
                  <p>
                    You may request access to, correction of, or deletion of your personal data held by
                    the Service Provider. To exercise these rights, or to withdraw consent where
                    processing is based on consent, contact the Service Provider at <EmailLink />.
                  </p>
                </Section>

                <Section
                  id="california-privacy-rights"
                  title="Your California privacy rights (CCPA/CPRA)"
                >
                  <p>
                    If you are a California resident, you have the right to know what personal
                    information is collected, the right to delete personal information, the right to opt
                    out of the sale or sharing of personal information, and the right to non-discrimination
                    for exercising these rights. To exercise your CCPA/CPRA rights, contact the Service
                    Provider at <EmailLink />.
                  </p>
                  <p>
                    The Service Provider may use the information you provide to send important
                    information, required notices, and, where permitted by law, marketing communications.
                  </p>
                  <p>
                    For a better experience while using the Application, the Service Provider may require
                    you to provide certain personally identifiable information, including but not limited
                    to Not collected. The information the Service Provider requests will be retained and
                    used as described in this privacy policy.
                  </p>
                </Section>

                <Section id="third-party-access" title="Third Party Access">
                  <p>
                    Only aggregated, anonymized data is periodically transmitted to external services to
                    aid the Service Provider in improving the Application and their service. The Service
                    Provider may share your information with third parties in the ways that are described
                    in this privacy statement.
                  </p>
                </Section>

                <Section id="international-data-transfers" title="International Data Transfers">
                  <p>
                    The Service Provider or its third-party service providers may transfer personal data
                    to countries outside your country of residence, including outside the European
                    Economic Area (EEA). Where applicable law requires safeguards for international
                    transfers, the Service Provider will use appropriate mechanisms.
                  </p>
                  <PolicyList
                    items={[
                      "Standard Contractual Clauses (SCCs) approved by the European Commission",
                      "Adequacy decisions or other legally recognized transfer mechanisms",
                      "Your consent, where required and legally permitted",
                    ]}
                  />
                  <p>
                    Data protection laws in other countries may differ from those in your jurisdiction.
                    Where required by law, the Service Provider will apply appropriate safeguards and
                    obtain any consent required for the transfer.
                  </p>
                  <p>
                    Please note that the Application utilizes third-party services that have their own
                    Privacy Policy about handling data. Below are the links to the Privacy Policy of the
                    third-party service providers used by the Application:
                  </p>
                  <PolicyList
                    items={[
                      <a
                        key="expo"
                        href="https://expo.io/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-forest underline decoration-forest/30 underline-offset-4 transition-colors duration-300 hover:decoration-forest"
                      >
                        Expo
                      </a>,
                    ]}
                  />
                  <p>
                    The Service Provider may disclose User Provided and Automatically Collected
                    Information:
                  </p>
                  <PolicyList
                    items={[
                      "as required by law, such as to comply with a subpoena, or similar legal process;",
                      "when they believe in good faith that disclosure is necessary to protect their rights, protect your safety or the safety of others, investigate fraud, or respond to a government request;",
                      "with their trusted services providers who work on their behalf, do not have an independent use of the information the Service Provider discloses to them, and have agreed to adhere to the rules set forth in this privacy statement.",
                    ]}
                  />
                </Section>

                <Section id="opt-out-rights" title="Opt-Out Rights">
                  <p>
                    You can stop further collection of information from your mobile device by uninstalling
                    the Application. Uninstalling will stop the Application from collecting data from your
                    device, but it does not automatically delete information that has already been
                    transmitted to the Service Provider or to third parties.
                  </p>
                  <p>
                    To request deletion of your personal data, to withdraw consent, or to exercise any of
                    your rights, contact the Service Provider at <EmailLink />.
                  </p>
                </Section>

                <Section id="data-retention" title="Data Retention Policy">
                  <p>
                    The Service Provider retains personal data based on its necessity for the stated
                    purposes:
                  </p>
                  <PolicyList
                    items={[
                      "User Provided Data: Retained for the duration of your use of the Application plus 12 months thereafter, unless longer retention is required by law",
                      "Automatically Collected Data: Retained for up to 24 months from collection, unless longer retention is required for legal compliance",
                      "Aggregated and Anonymized Data: Retained indefinitely as it no longer identifies you",
                      "Data required for legal compliance: Retained as long as required by applicable law",
                    ]}
                  />
                  <p>
                    You may request deletion of your personal data, subject to any legal obligation to
                    retain it. If you want the Service Provider to delete User Provided Data submitted
                    through the Application, please contact them at <EmailLink />. Please note that some
                    User Provided Data may be required for the Application to function properly.
                  </p>
                </Section>

                <Section id="children" title="Children">
                  <p>
                    The Application is not intended for children under 18 years of age, or such higher
                    age as required by applicable law. The Service Provider does not knowingly solicit
                    data from children or market the Application to them.
                  </p>
                  <p>
                    Where parental or guardian consent is required under applicable law, the Application
                    is not intended for use without that consent. The Service Provider does not knowingly
                    collect personally identifiable information from children under 18 years of age in
                    violation of applicable law. In the event the Service Provider discovers that a child
                    has provided personal information, the Service Provider will immediately delete this
                    from their servers. If you are a parent or guardian and you are aware that your child
                    has provided the Service Provider with personal information, please contact the
                    Service Provider (<EmailLink />) so that they will be able to take the necessary
                    actions.
                  </p>
                </Section>

                <Section id="security" title="Security">
                  <p>
                    The Service Provider is concerned about safeguarding the confidentiality of your
                    information. The Service Provider provides physical, electronic, and procedural
                    safeguards to protect information the Service Provider processes and maintains.
                  </p>
                </Section>

                <Section id="data-breach-notification" title="Data Breach Notification">
                  <p>
                    If a data breach occurs that affects your personal data, the Service Provider will
                    notify you in accordance with applicable legal requirements, including, where
                    required, providing information about the nature of the breach and the steps being
                    taken to address it.
                  </p>
                </Section>

                <Section id="changes" title="Changes">
                  <p>
                    The Service Provider may update this Privacy Policy from time to time. The Service
                    Provider will notify you of material changes by posting the updated Privacy Policy
                    with an effective date. Where required by law, the Service Provider will seek your
                    consent to material changes before they take effect.
                  </p>
                  <p>
                    Previous versions of this Privacy Policy will be maintained and made available upon
                    request by contacting the Service Provider at <EmailLink />.
                  </p>
                  <p>This privacy policy is effective as of {effectiveDate}</p>
                </Section>

                <Section id="your-consent" title="Your Consent">
                  <p>
                    Where processing is based on consent, you provide that consent by affirmatively
                    opting in to the relevant feature or action. You may withdraw consent at any time
                    without affecting processing carried out before withdrawal. Processing based on other
                    lawful bases is carried out as described above.
                  </p>
                </Section>

                <Section id="contact-us" title="Contact Us">
                  <p>
                    If you have any questions regarding privacy while using the Application, or have
                    questions about the practices, please contact the Service Provider via email at{" "}
                    <EmailLink />.
                  </p>
                </Section>
              </div>

              <div className="mt-10 border-t border-ink/10 pt-6 text-[0.78rem] leading-relaxed text-muted">
                <p>
                  This privacy policy page was generated by{" "}
                  <a
                    href="https://app-privacy-policy-generator.nisrulz.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-muted/30 underline-offset-4 transition-colors duration-300 hover:text-ink hover:decoration-ink/40"
                  >
                    App Privacy Policy Generator
                  </a>
                </p>
              </div>
            </div>
          </article>
        </div>
      </main>

      <footer className="border-t border-ink/10">
        <div className="container-page flex flex-col gap-3 py-7 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 DeepHour. All rights reserved.</p>
          <Link href="/" className="transition-colors duration-300 hover:text-ink">
            Back to home
          </Link>
        </div>
      </footer>
    </div>
  );
}
