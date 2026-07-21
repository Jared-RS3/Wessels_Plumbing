import {
  PHONE_DISPLAY,
  PHONE_TEL,
  EMAIL,
  LAST_UPDATED,
  COMPANY,
  AIRTABLE_FORM_URL,
} from '../data.js'

/* Privacy policy, written against POPIA (Act 4 of 2013) and ECTA s43.
   Content is deliberately kept in sync with what the site actually does:
   one quote form (service / name / phone / suburb) submitted through Airtable,
   Google Fonts, and outbound tel / mailto / WhatsApp links. No cookies, no
   analytics. If you add analytics or a chat widget, update §3 and §5. */
export default function PrivacyPolicy() {
  return (
    <main className="legal" id="top">
      <div className="container">
        <span className="eyebrow">Legal</span>
        <h1 className="legal__title">Privacy Policy</h1>
        <p className="legal__meta">
          Last updated: {LAST_UPDATED} · Applies to wesselsplumbing.co.za and all
          enquiries made through this website.
        </p>

        <div className="legal__body">
          <p className="legal__intro">
            {COMPANY.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) respects your privacy.
            This policy explains what personal information we collect when you use this
            website or contact us, why we collect it, who we share it with, how long we
            keep it, and the rights you have over it under the Protection of Personal
            Information Act 4 of 2013 (&ldquo;POPIA&rdquo;).
          </p>

          <h2>1. Who is responsible for your information</h2>
          <p>
            {COMPANY.legalName} is {COMPANY.status}, trading in Cape Town, the Eastern
            Cape and East London, and is the <strong>responsible party</strong> for the
            personal information described in this policy.
          </p>
          <ul>
            <li><strong>Registered name:</strong> {COMPANY.legalName}</li>
            <li><strong>Trading name:</strong> {COMPANY.tradingName}</li>
            {COMPANY.regNumber && (
              <li><strong>Registration number:</strong> {COMPANY.regNumber}</li>
            )}
            {COMPANY.vatNumber && (
              <li><strong>VAT number:</strong> {COMPANY.vatNumber}</li>
            )}
            <li>
              <strong>Information Officer:</strong>{' '}
              {COMPANY.infoOfficer || `The director of ${COMPANY.legalName}`}
            </li>
            <li><strong>Email:</strong> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><strong>Phone:</strong> <a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
            {COMPANY.address && (
              <li><strong>Address for legal notices:</strong> {COMPANY.address}</li>
            )}
            <li><strong>Service area:</strong> Cape Town, the Eastern Cape and East London, South Africa</li>
          </ul>

          <h2>2. Personal information we collect</h2>
          <p>We only collect what we need in order to quote and do the work.</p>
          <h3>2.1 Information you give us directly</h3>
          <ul>
            <li>
              <strong>Through the quote form on this site:</strong> the service you need,
              your name, your contact number, your suburb, and your confirmation that we
              may contact you about the enquiry. The form is provided by Airtable, and
              section 4 explains what happens to those details.
            </li>
            <li>
              <strong>When you phone, WhatsApp or email us:</strong> your name, phone
              number, email address, physical address of the job, and whatever you tell us
              about the plumbing problem.
            </li>
            <li>
              <strong>When we quote or invoice you:</strong> the job address, work
              performed, and payment or banking reference details.
            </li>
          </ul>
          <h3>2.2 Information collected automatically</h3>
          <p>
            We do not run analytics, advertising pixels or any other tracking technology on
            this website, and we do not build a profile of you.
          </p>
          <p>
            Our hosting provider and the font provider described in section 5 automatically
            receive your IP address and basic browser information as a normal part of
            delivering the page to you. We do not use this to identify you.
          </p>
          <p>
            The embedded Airtable quote form may set its own cookies or similar storage
            inside the form itself. Airtable uses these to keep the form working and to
            prevent abuse, not to advertise to you. If you would rather avoid them, phone or
            WhatsApp us on <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> instead of using the form.
          </p>
          <h3>2.3 Special personal information and children</h3>
          <p>
            We do not knowingly collect special personal information (such as health,
            religious or biometric information) or the personal information of children
            under 18. Our services are directed at property owners and managers. If you
            believe a child has given us personal information, contact us and we will
            delete it.
          </p>

          <h2>3. Why we process your information, and on what lawful basis</h2>
          <table className="legal__table">
            <thead>
              <tr><th>Purpose</th><th>Lawful basis under POPIA</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Responding to your quote request and calling you back</td>
                <td>Your consent, and steps taken at your request before entering a contract (s11(1)(a) and s11(1)(b))</td>
              </tr>
              <tr>
                <td>Scheduling, dispatching a plumber and carrying out the work</td>
                <td>Performance of our contract with you (s11(1)(b))</td>
              </tr>
              <tr>
                <td>Quoting, invoicing and taking payment</td>
                <td>Performance of our contract with you (s11(1)(b))</td>
              </tr>
              <tr>
                <td>Issuing Certificates of Compliance and keeping the required job records</td>
                <td>Compliance with a legal obligation (s11(1)(c))</td>
              </tr>
              <tr>
                <td>Honouring our workmanship guarantee and handling complaints or disputes</td>
                <td>Our legitimate interests (s11(1)(f))</td>
              </tr>
              <tr>
                <td>Keeping tax and accounting records</td>
                <td>Compliance with a legal obligation (s11(1)(c))</td>
              </tr>
            </tbody>
          </table>
          <p>
            We do not send marketing messages to people who have not asked for them, and we
            do not sell, rent or trade your personal information to anyone.
          </p>

          <h2>4. What happens when you submit the quote form</h2>
          <p>
            The quote form is built and hosted by <strong>Airtable</strong> (Formagrid,
            Inc., United States) and is embedded in this page. When you press submit, the
            details you typed are sent to Airtable and saved in our private enquiry base,
            where only we can see them. Airtable acts as our <strong>operator</strong> under
            section 20 of POPIA: it processes the information on our instruction and under a
            written agreement, and it may not use it for its own purposes.
          </p>
          <p>
            Airtable also records the technical details that come with any web submission,
            such as your IP address and the time of the submission, in order to run the
            service and to block spam. Because Airtable stores this information on servers
            outside South Africa, section 6 below explains the basis for that transfer.
          </p>
          <p>
            The form asks you to tick a consent box before it will send anything. We use the
            details only to contact you about that enquiry and to quote on the work, and we
            do not add you to a marketing list. You can withdraw your consent at any time by
            emailing <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, and we will delete the enquiry
            unless we still need it for a job, an invoice or a legal record described in
            section 7.
          </p>
          <p>
            If you would rather not use the form, you are welcome to phone or WhatsApp us on{' '}
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> instead.
          </p>
          {!AIRTABLE_FORM_URL && (
            /* Safety net: this paragraph disappears the moment the Airtable embed
               is switched on in data.js, so the policy can never overstate what
               the live site does. */
            <p>
              While the Airtable form is being set up, the form on the home page simply
              confirms your request in your browser and does not send your details anywhere.
              Please phone or WhatsApp us so that we can help you.
            </p>
          )}

          <h2>5. Third parties who may process your information</h2>
          <p>
            We keep the number of third parties to a minimum. Those we do rely on act as
            operators on our behalf, or as independent responsible parties under their own
            privacy policies:
          </p>
          <ul>
            <li>
              <strong>Airtable (Formagrid, Inc.).</strong> Hosts the quote form and stores
              the enquiries submitted through it, as our operator. See{' '}
              <a href="https://www.airtable.com/company/privacy" target="_blank" rel="noopener noreferrer">
                airtable.com/company/privacy
              </a>.
            </li>
            <li>
              <strong>Website hosting (Netlify).</strong> Serves this website and processes
              server logs, including your IP address, for security and delivery.
            </li>
            <li>
              <strong>Google Fonts.</strong> The typefaces on this site are loaded from
              Google&rsquo;s servers, which means Google receives your IP address when the
              page loads. Google does not set cookies for this.
            </li>
            <li>
              <strong>WhatsApp / Meta.</strong> If you choose to message us via a WhatsApp
              link, your message is handled by WhatsApp under Meta&rsquo;s privacy policy.
            </li>
            <li>
              <strong>Email provider.</strong> Emails you send us, and any quote enquiries
              forwarded to us, are stored in our business mailbox.
            </li>
            <li>
              <strong>Suppliers and subcontractors.</strong> Where a job needs a specialist
              or a part delivered to site, we share only the minimum needed, such as a
              delivery address and contact number.
            </li>
            <li>
              <strong>Accountants, insurers and legal advisors.</strong> Where required for
              tax, an insurance claim or a dispute.
            </li>
          </ul>

          <h2>6. Cross-border transfers</h2>
          <p>
            Some of the providers above (notably Airtable, our host, Google Fonts and
            WhatsApp) store or process information on servers outside South Africa, mainly
            in the United States and the European Union. Where that happens we rely on
            section 72 of POPIA, which permits a transfer where the recipient is bound by an
            agreement or by laws that give an adequate level of protection comparable to
            POPIA, where the transfer is necessary to perform our contract with you, or
            where you have consented to it. Our agreement with Airtable includes the
            standard data protection terms it offers to customers.
          </p>

          <h2>7. How long we keep your information</h2>
          <ul>
            <li>
              <strong>Enquiries that do not become jobs:</strong> up to 12 months, then
              deleted from our Airtable enquiry base and our mailbox.
            </li>
            <li>
              <strong>Customer and job records, quotes and invoices:</strong> at least 5
              years, as required by the Tax Administration Act and the Companies Act.
            </li>
            <li>
              <strong>Certificates of Compliance and related records:</strong> for the
              period required by the applicable plumbing and municipal regulations.
            </li>
            <li>
              <strong>Records relating to a dispute or claim:</strong> until the matter is
              finally resolved and the prescription period has run.
            </li>
          </ul>
          <p>We delete or de-identify personal information once these periods have passed.</p>

          <h2>8. How we protect your information</h2>
          <p>
            We take reasonable, appropriate technical and organisational measures as required
            by section 19 of POPIA. This website is served over HTTPS, our Airtable enquiry
            base is private and protected by a password and two factor authentication,
            access to our mailbox and job records is limited to the people who need it, and
            we do not keep customer information on unsecured devices. No system is completely
            secure, but if a security compromise affects your personal information we will
            notify you and the Information Regulator as required by section 22 of POPIA.
          </p>

          <h2>9. Your rights</h2>
          <p>Under POPIA you have the right to:</p>
          <ul>
            <li>ask whether we hold personal information about you, and request a copy of it;</li>
            <li>ask us to correct or update information that is inaccurate or out of date;</li>
            <li>ask us to delete information we no longer have a lawful reason to keep;</li>
            <li>object, on reasonable grounds, to our processing of your information;</li>
            <li>withdraw your consent at any time, where we relied on consent;</li>
            <li>not receive unsolicited direct marketing, and to opt out at any time; and</li>
            <li>complain to the Information Regulator.</li>
          </ul>
          <p>
            To exercise any of these rights, email{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or phone{' '}
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>. We will respond within a reasonable
            time, and generally within 30 days. We may need to confirm your identity first.
            Formal access requests under the Promotion of Access to Information Act 2 of
            2000 (&ldquo;PAIA&rdquo;) must be made on Form 2, available from the Information
            Regulator&rsquo;s website.
          </p>

          <h2>10. Complaints to the Information Regulator</h2>
          <p>
            If you are not satisfied with how we have handled your personal information, you
            may lodge a complaint with:
          </p>
          <p className="legal__block">
            <strong>The Information Regulator (South Africa)</strong><br />
            JD House, 27 Stiemens Street, Braamfontein, Johannesburg, 2001<br />
            PO Box 31533, Braamfontein, Johannesburg, 2017<br />
            General enquiries:{' '}
            <a href="mailto:enquiries.IR@justice.gov.za">enquiries.IR@justice.gov.za</a><br />
            Complaints:{' '}
            <a href="mailto:complaints.IR@justice.gov.za">complaints.IR@justice.gov.za</a><br />
            <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">
              inforegulator.org.za
            </a>
          </p>

          <h2>11. Links to other websites</h2>
          <p>
            This site links to third-party platforms such as WhatsApp and social media. We
            are not responsible for their content or privacy practices, and we encourage you
            to read their privacy policies before sharing information with them.
          </p>

          <h2>12. Changes to this policy</h2>
          <p>
            We may update this policy from time to time to reflect changes in how we work or
            in the law. The date at the top of this page shows when it was last revised.
            Material changes will be highlighted on this page.
          </p>

          <h2>13. Contact us</h2>
          <p>
            Questions about this policy or about the information we hold about you:
          </p>
          <p className="legal__block">
            <strong>{COMPANY.legalName}</strong><br />
            {COMPANY.address && <>{COMPANY.address}<br /></>}
            Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
            Phone: <a href={PHONE_TEL}>{PHONE_DISPLAY}</a><br />
            Hours: Monday to Sunday, 24/7 emergency cover
          </p>

          <p className="legal__foot">
            <a href="/">&larr; Back to Wessels Plumbing</a>
          </p>
        </div>
      </div>
    </main>
  )
}
