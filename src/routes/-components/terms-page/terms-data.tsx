import { contactEmail } from '#/site-contact'
import type { LegalSection } from '#/components/legal-document'

export const termsDocument = {
  title: 'Terms of Service',
  updatedAt: 'December 4, 2026',
  intro:
    'These Terms explain who can use GraceNexa and the responsibilities of churches, members, guests, and donors who use it.',
}

export const termsSections: LegalSection[] = [
  {
    id: 'agreement',
    title: 'Acceptance of These Terms',
    body: (
      <p>
        These Terms govern your use of GraceNexa’s website, web dashboard,
        mobile app, and related pages, including event registration and giving
        pages (together, the “Service”). By creating an account or using the
        Service, you agree to these Terms. If you accept on behalf of a church
        or ministry, you confirm that you have authority to agree on its behalf.
      </p>
    ),
  },
  {
    id: 'accounts',
    title: 'Eligibility and Accounts',
    body: (
      <>
        <p>
          To create a GraceNexa account, you must have reached the age of
          majority where you live. Provide accurate registration details, keep
          your account information current, and protect your credentials. Tell
          us promptly if you suspect unauthorized access to your account.
        </p>
        <p>
          Churches manage membership and permissions within their workspaces.
          Church administrators are responsible for assigning appropriate
          access, keeping permissions current, and removing access when someone
          leaves or changes roles. Use church records only for purposes your
          role authorizes.
        </p>
      </>
    ),
  },
  {
    id: 'data',
    title: 'Church Records and User Content',
    body: (
      <>
        <p>
          You retain any rights you hold in the records and content you submit,
          including documents, media, announcements, and prayer requests. You
          give GraceNexa limited, non-exclusive permission to store, process,
          display, and deliver that content as needed to operate, secure, and
          support the Service, including through providers that perform those
          functions for us.
        </p>
        <p>
          Submit only content you have the right to share. Churches are
          responsible for the accuracy and authorized use of their records,
          including providing any notices and obtaining any consent required to
          handle information about members, children, guests, and donors. Choose
          visibility settings with care. Other people may see material you
          publish to a church community or to the public.
        </p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable Use',
    body: (
      <>
        <p>
          You must use the Service lawfully and respect the rights of others.
        </p>
        <ul>
          <li>
            Do not harass, threaten, impersonate, exploit, or defraud anyone, or
            share content that unlawfully exposes another person’s private
            information.
          </li>
          <li>
            Do not post unlawful, abusive, or sexually exploitative material,
            infringe intellectual property rights, or use the Service to send
            spam.
          </li>
          <li>
            Do not bypass access controls, access accounts or records without
            permission, transmit malicious code, interfere with the Service, or
            collect other users’ data without authorization.
          </li>
          <li>Do not rent or resell access without our written permission.</li>
        </ul>
        <p>
          You can report harmful content or conduct using the contact address
          below. We may restrict or remove content that violates these Terms and
          restrict the accounts responsible for it.
        </p>
      </>
    ),
  },
  {
    id: 'events',
    title: 'Events and Volunteer Activities',
    body: (
      <p>
        The church or ministry that lists an event or volunteer activity manages
        it and sets its participation and registration rules. An RSVP may be
        subject to approval, capacity, or other conditions set by the organizer.
        Check your registration status and contact the organizer about
        attendance, accessibility, or changes to the activity.
      </p>
    ),
  },
  {
    id: 'subscriptions',
    title: 'Donations and Paid Services',
    body: (
      <>
        <p>
          Donations submitted through GraceNexa are directed to the church or
          organization identified on the giving page. Review the recipient,
          amount, currency, and any recurring payment terms before confirming.
          Payment providers such as Stripe and Zeffy may apply their own terms
          to checkout and payment processing.
        </p>
        <p>
          Contact the receiving organization about a donation, refund, recurring
          gift cancellation, or receipt. The organization determines whether it
          can issue a tax receipt, subject to applicable law. Tax treatment
          depends on the organization, the gift, and your circumstances.
        </p>
        <p>
          If your church purchases a GraceNexa plan under a separate agreement,
          that agreement sets the fees, billing, renewal, and cancellation terms
          for that plan, subject to applicable law.
        </p>
      </>
    ),
  },
  {
    id: 'privacy',
    title: 'Privacy',
    body: (
      <p>
        Our <a href="/privacy">Privacy Policy</a> explains how GraceNexa handles
        personal information, including church-managed records and requests to
        access or delete account information.
      </p>
    ),
  },
  {
    id: 'availability',
    title: 'Software and Service Availability',
    body: (
      <>
        <p>
          GraceNexa and its licensors retain their rights in the software,
          design, and branding. We give you limited, non-exclusive permission to
          use the Service for its intended church, community, and giving
          functions while you comply with these Terms. Third-party media and
          services may have their own terms.
        </p>
        <p>
          Features may change or be interrupted for maintenance, security, or
          provider outages. To the extent permitted by law, the Service is
          provided “as is” and “as available.” Churches should keep copies of
          records they are required to maintain.
        </p>
      </>
    ),
  },
  {
    id: 'limitations',
    title: 'Limitation of Liability',
    body: (
      <p>
        To the extent permitted by law, GraceNexa excludes liability for
        indirect or consequential losses arising from use of the Service. The
        rights and remedies described in section 12 still apply.
      </p>
    ),
  },
  {
    id: 'account-closure',
    title: 'Suspension and Account Closure',
    body: (
      <p>
        We may suspend or end access for a breach of these Terms, to protect the
        Service or its users, or to comply with law. You may stop using the
        Service at any time. For account deletion, follow the instructions in
        our <a href="/privacy">Privacy Policy</a>. Church-managed records may be
        retained for the reasons described there.
      </p>
    ),
  },
  {
    id: 'updates',
    title: 'Changes to These Terms',
    body: (
      <p>
        We post the current Terms on this page and update the date above. We
        will give notice of material changes through the Service or by email and
        obtain acceptance where required by law.
      </p>
    ),
  },
  {
    id: 'disputes',
    title: 'Your Legal Rights and Disputes',
    body: (
      <p>
        You keep any rights, protections, and remedies that applicable law makes
        mandatory. You can contact us to try to resolve a dispute. You may also
        bring a claim in any court or tribunal that has jurisdiction.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    body: (
      <p>
        For questions about these Terms or to report harmful content or conduct,
        email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
    ),
  },
]
