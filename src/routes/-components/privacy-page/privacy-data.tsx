import { contactEmail } from '#/site-contact'
import type { LegalSection } from '#/components/legal-document'

export const privacyDocument = {
  title: 'Privacy Policy',
  updatedAt: 'December 4, 2026',
  intro:
    'This policy explains how GraceNexa handles personal information on its website, web dashboard, mobile app, and related registration and giving pages.',
}

export const privacySections: LegalSection[] = [
  {
    id: 'information',
    title: 'Information We Collect',
    body: (
      <>
        <p>
          We receive information from you, your church and its authorized
          representatives, and connected services such as donation providers. We
          also collect technical information when you use GraceNexa. The
          information we collect depends on the features you and your church
          use.
        </p>
        <ul>
          <li>
            <strong>Website inquiries.</strong> When you email GraceNexa about
            sales, support, or partnerships, we receive your email address,
            message, and any other details you choose to share.
          </li>
          <li>
            <strong>Accounts and profiles.</strong> We collect your name, email
            address, and password when you sign up. We store a password hash and
            record your email verification status. Your profile may also include
            a phone number, mailing address, date of birth, and profile image.
          </li>
          <li>
            <strong>Church, household, and event records.</strong> These can
            include church affiliations, membership status and roles, household
            details, department and volunteer assignments, RSVPs, attendance and
            check-in records. A guest may provide a name, email address, phone
            number, party size, or registration notes without creating an
            account.
          </li>
          <li>
            <strong>Prayer requests, content, and communications.</strong> We
            process prayer requests and responses, announcements, messages,
            media, support requests, and related activity. Church affiliation
            can reveal religious beliefs. Prayer requests may also contain
            health, family, or other sensitive information you choose to share.
          </li>
          <li>
            <strong>Giving records.</strong> These may include donor name and
            contact details, billing or receipt address, donation amount,
            currency, date, fund, payment status and references, and receipt
            history. Churches can enter or import offline and provider records,
            including supporting documents.
          </li>
          <li>
            <strong>Sessions, devices, and diagnostics.</strong> We collect
            information such as IP address, browser or device details, session
            and account identifiers, security and audit activity, and error and
            performance data. When push notifications are enabled, we use an app
            installation identifier, device platform, and push token.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How We Use Your Information',
    body: (
      <ul>
        <li>Create and secure accounts, verify email, and recover access.</li>
        <li>
          Help churches manage membership, households, events, attendance,
          volunteers, pastoral care, content, and communications.
        </li>
        <li>
          Record and reconcile donations, provide giving history, and prepare
          receipts and financial reports.
        </li>
        <li>
          Send invitations, confirmations, reminders, and account or service
          messages, and respond to support requests.
        </li>
        <li>
          Troubleshoot errors, understand service performance, detect abuse,
          maintain audit records, and meet legal obligations.
        </li>
      </ul>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies, Device Storage, and Analytics',
    body: (
      <>
        <p>
          The web dashboard uses session cookies to keep you signed in. The
          dashboard and app use browser or device storage for preferences such
          as appearance and your selected church. The mobile app stores sign-in
          tokens using secure device storage. You can clear browser data through
          your browser settings. Clearing session cookies can sign you out.
        </p>
        <p>
          We use Google Analytics on the web and Firebase Analytics (Google
          Analytics for Firebase) in the mobile app to understand how people use
          GraceNexa. Google Tag Manager manages analytics tags on the web.
          Analytics may include page visits, app opens, interactions, session
          information, approximate location, and browser or device details.
          Google Analytics may use browser cookies and Firebase Analytics may
          use identifiers associated with an app installation.
        </p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who Can See Your Information',
    body: (
      <>
        <p>
          Churches decide what information to enter about their members,
          families, guests, volunteers, and donors and how to use it for church
          activities. GraceNexa processes these records to provide the service.
          Churches are responsible for giving their communities any required
          notices and obtaining any required consent.
        </p>
        <p>
          Access within a church depends on the person’s role and the feature’s
          visibility settings. Private prayer requests can be seen by the author
          and people with permission to read private requests. Requests shared
          with the church community can be seen by church members. The anonymous
          option hides your displayed identity from other viewers, while
          GraceNexa keeps the request linked to your account. Details you write
          may still identify you. Information a church publishes publicly, such
          as event listings or media, can be seen by people outside the church.
        </p>
        <p>
          The service providers that receive information depend on the features
          and integrations in use.
        </p>
        <ul>
          <li>
            <strong>Hosting and storage providers</strong> that run the website
            and API, store records, and serve files.
          </li>
          <li>
            <strong>Resend</strong> to deliver email. It receives recipient
            addresses and the content needed to send each message.
          </li>
          <li>
            <strong>Expo and mobile platform delivery services</strong> to
            deliver push notifications using device tokens and notification
            data.
          </li>
          <li>
            <strong>Sentry</strong> for crash, error, and performance
            monitoring. Diagnostic reports can include device or app details,
            request information, and account identifiers.
          </li>
          <li>
            <strong>Google</strong> to provide web and mobile analytics and
            manage website tags. Google explains how it handles this data in its{' '}
            <a href="https://policies.google.com/technologies/partner-sites">
              information about data from sites and apps that use its services
            </a>
            .
          </li>
          <li>
            <strong>Stripe and Zeffy</strong> when a church uses them for
            giving. The payment provider collects your payment details.
            GraceNexa receives donation records such as donor and receipt
            details, transaction references, amounts, and payment status.
          </li>
          <li>
            <strong>Embedded media providers such as YouTube</strong> when you
            load their content. They can receive your IP address, browser or
            device details, and playback activity under their own policies.
          </li>
        </ul>
        <p>
          We may also disclose information as required by law. When you use
          third-party checkout or media features, the provider’s privacy policy
          explains how it handles information it collects directly.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'Data Retention',
    body: (
      <p>
        How long we keep information depends on the type of record, the purpose
        for keeping it, and applicable obligations. Account and church records
        may be kept while needed to provide the service. Financial and receipt
        records may need to be kept for tax, accounting, or audit purposes.
        Security records may need to be kept to investigate abuse or resolve
        disputes. A request to delete your account may be handled separately
        from a request to delete records maintained by a church.
      </p>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    body: (
      <p>
        GraceNexa uses password hashing, session controls, and role-based access
        controls to protect personal information and manage access to church
        records.
      </p>
    ),
  },
  {
    id: 'account-deletion',
    title: 'Your Privacy Choices and Account Deletion',
    body: (
      <>
        <p>
          You can update available profile fields in GraceNexa and manage push
          notification permissions in your device settings. Depending on
          applicable law, you may also request access to or a copy of your
          information, ask for a correction or deletion, or withdraw consent
          where processing relies on your consent.
        </p>
        <p>
          To request deletion of your GraceNexa account and associated personal
          information, email{' '}
          <a
            href={`mailto:${contactEmail}?subject=GraceNexa%20account%20deletion`}
          >
            {contactEmail}
          </a>{' '}
          with the email address associated with your account. We may need to
          verify your identity before acting on a request. For church-managed
          records, such as attendance, family, or giving records, you can also
          contact your church directly. Records that must be kept for the
          purposes described above may be retained after account deletion.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children’s Privacy',
    body: (
      <p>
        GraceNexa accounts are intended for people who have reached the age of
        majority where they live. Churches may enter information about children
        in family, membership, event, or attendance records. If you are a parent
        or guardian with a question about a child’s information, contact the
        church that manages the record or reach us using the details below.
      </p>
    ),
  },
  {
    id: 'transfers',
    title: 'International Data Transfers',
    body: (
      <p>
        GraceNexa and its service providers may store or process information
        outside your province, state, or country. Information processed abroad
        may be subject to the laws of the place where it is processed.
      </p>
    ),
  },
  {
    id: 'updates',
    title: 'Changes to This Policy',
    body: (
      <p>
        We post updates on this page and revise the date above. We may also
        notify you about material changes through GraceNexa or by email.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    body: (
      <p>
        For privacy questions, concerns, or requests about your personal
        information, contact GraceNexa at{' '}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
    ),
  },
]
