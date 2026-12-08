import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout from '../components/LegalLayout';
import Seo from '../components/Seo';
import { breadcrumb } from '../data/seo';
import { business } from '../data/site';

const sections = [
  {
    id: 'overview',
    title: 'Overview',
    body: (
      <p>
        {business.name} respects your privacy. This policy explains what information we collect through this website and our showroom, how we use it, and your
        choices. It is written to follow India's Digital Personal Data Protection Act, 2023.
      </p>
    ),
  },
  {
    id: 'collect',
    title: 'Information we collect',
    body: (
      <ul>
        <li><strong>Details you give us:</strong> your name, phone number, location and project requirements when you send an enquiry, call or message us.</li>
        <li><strong>Purchase details:</strong> billing and delivery information needed to complete an order.</li>
        <li><strong>Basic technical data:</strong> a cookie-consent preference stored in your browser. This website does not run its own accounts, payments or advertising trackers.</li>
      </ul>
    ),
  },
  {
    id: 'whatsapp',
    title: 'Enquiries via WhatsApp',
    body: (
      <p>
        Our enquiry forms do not store your details on this website. When you press "Send on WhatsApp", your message opens in WhatsApp and is sent only when you
        tap send. WhatsApp (Meta) processes it under its own privacy policy.
      </p>
    ),
  },
  {
    id: 'use',
    title: 'How we use it',
    body: (
      <ul>
        <li>to answer your enquiry and share prices, availability and quotes;</li>
        <li>to process orders, deliveries, returns and warranty claims;</li>
        <li>to keep records required by tax and accounting laws.</li>
      </ul>
    ),
  },
  {
    id: 'sharing',
    title: 'Sharing',
    body: (
      <p>
        We do not sell your personal information. We share it only with delivery partners and manufacturers where needed to fulfil your order or warranty claim, or
        when required by law.
      </p>
    ),
  },
  {
    id: 'third-party',
    title: 'Third-party services',
    body: (
      <p>
        Pages on this website embed Google Maps and link to WhatsApp, Instagram and Facebook. When you use these, the providers may collect data under their own
        policies. Fonts are loaded from Google Fonts.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    body: (
      <p>
        We use local browser storage only to remember that you have seen our cookie notice. Embedded services such as Google Maps may set their own cookies. You can
        clear or block cookies in your browser settings.
      </p>
    ),
  },
  {
    id: 'retention',
    title: 'Retention & security',
    body: (
      <p>
        We keep enquiry details only as long as needed to help you, and order records for the period required by law. We take reasonable measures to protect the
        information we hold.
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: (
      <p>
        You can ask us to access, correct or delete the personal information we hold about you, or withdraw consent for us to contact you. Call or WhatsApp{' '}
        <a href={business.phoneHref}>{business.phoneDisplay}</a>, or visit our showroom.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy from time to time; the latest version will always be on this page. See also our <Link to="/terms">Terms &amp; Conditions</Link>.
      </p>
    ),
  },
];

const Privacy = () => (
  <>
    <Seo
      title="Privacy Policy"
      path="/privacy"
      description="How Lamar Home Gallery collects, uses and protects your information when you visit our website, send an enquiry on WhatsApp or buy from our Perinthalmanna showroom."
      jsonLd={breadcrumb([{ name: 'Privacy Policy', path: '/privacy' }])}
    />
    <LegalLayout eyebrow="Legal" title="Privacy Policy" updated="7 December 2026" sections={sections} />
  </>
);

export default Privacy;
