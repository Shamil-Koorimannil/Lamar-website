import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout from '../components/LegalLayout';
import Seo from '../components/Seo';
import { breadcrumb } from '../data/seo';
import { business } from '../data/site';

const addr = `${business.address.street}, ${business.address.locality}, ${business.address.region} ${business.address.postalCode}`;

const sections = [
  {
    id: 'about',
    title: 'About these terms',
    body: (
      <>
        <p>
          These Terms &amp; Conditions apply to your use of this website and to purchases made from {business.name} ("Lamar", "we", "us"), located at {addr}, India.
          By using this website or buying from our showroom, you agree to these terms.
        </p>
      </>
    ),
  },
  {
    id: 'website',
    title: 'Use of this website',
    body: (
      <>
        <p>This website is provided to showcase our products and showroom. You agree not to:</p>
        <ul>
          <li>use the website for any unlawful purpose or in a way that could damage, disable or impair it;</li>
          <li>copy, reproduce or reuse our logos, photographs, text or design without our written permission;</li>
          <li>attempt to gain unauthorised access to any part of the website or its systems.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'products',
    title: 'Product information & images',
    body: (
      <>
        <p>
          We take care to display products accurately. However, tiles, natural-finish surfaces and sanitary ware can vary in shade, tone, texture and veining between
          production batches, and colours may look different on screens. Images on this website are for illustration only.
        </p>
        <p>We strongly recommend viewing products in our showroom and checking the batch, shade and size before purchase.</p>
      </>
    ),
  },
  {
    id: 'prices',
    title: 'Prices, quotes & availability',
    body: (
      <>
        <ul>
          <li>Prices are not listed on this website. Prices shared by phone, WhatsApp or in the showroom are in Indian Rupees and include or exclude GST as stated on the quote.</li>
          <li>Quotations are valid for the period stated on them, or 7 days if no period is stated, and are subject to stock availability.</li>
          <li>Prices from manufacturers may change without notice; we will confirm the final price before you pay.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'orders',
    title: 'Orders & payment',
    body: (
      <>
        <p>
          An order is confirmed only when we issue an invoice or order confirmation and receive the agreed payment or advance. For special-order or imported items
          we may require an advance, which may be non-refundable once the order is placed with the manufacturer.
        </p>
      </>
    ),
  },
  {
    id: 'delivery',
    title: 'Delivery & handover',
    body: (
      <>
        <ul>
          <li>Delivery dates are estimates. We will keep you informed of any delay but are not liable for delays caused by manufacturers, transport or events outside our control.</li>
          <li>Please ensure safe access to the unloading point. Delivery charges, if any, will be quoted in advance.</li>
          <li>Inspect goods at the time of delivery. Breakage, shortage or visible defects must be reported before or at handover and noted on the delivery document.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'returns',
    title: 'Returns & exchanges',
    body: (
      <>
        <ul>
          <li>Unused, undamaged goods in their original, unopened packaging may be returned or exchanged within 7 days of delivery with the original invoice, at our discretion.</li>
          <li>Cut, laid, fixed, installed or used items, special-order items, clearance stock and products from a different batch cannot be returned.</li>
          <li>Returned goods may be subject to a handling and transport charge. Refunds or credit notes are issued after inspection.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'warranty',
    title: 'Warranty',
    body: (
      <>
        <p>
          Many products carry the manufacturer's warranty. Warranty claims are handled according to the manufacturer's terms; we will help you raise and follow up the
          claim. Warranties do not cover damage from incorrect installation, misuse, hard water, chemicals or normal wear and tear.
        </p>
      </>
    ),
  },
  {
    id: 'installation',
    title: 'Installation',
    body: (
      <>
        <p>
          Unless agreed in writing, installation is carried out by your own contractor. Please check every tile and fitting before installation; we cannot accept
          claims for shade or size variation once products are fixed. Follow manufacturer guidelines for laying, grouting and fitting.
        </p>
      </>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <>
        <p>
          To the extent permitted by law, our liability for any claim relating to a product is limited to the price you paid for that product. We are not liable for
          indirect or consequential losses, including labour, installation or removal costs.
        </p>
      </>
    ),
  },
  {
    id: 'third-party',
    title: 'Third-party links',
    body: (
      <>
        <p>
          This website links to WhatsApp, Instagram, Facebook and Google Maps. These services are run by third parties and their own terms and privacy policies apply.
        </p>
      </>
    ),
  },
  {
    id: 'law',
    title: 'Governing law',
    body: (
      <>
        <p>These terms are governed by the laws of India. Courts at Perinthalmanna, Kerala shall have jurisdiction over any dispute.</p>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Changes & contact',
    body: (
      <>
        <p>We may update these terms from time to time. The latest version will always be on this page.</p>
        <p>
          Questions? Call <a href={business.phoneHref}>{business.phoneDisplay}</a>, visit us at {addr}, or see our <Link to="/contact">contact page</Link>. Also read
          our <Link to="/privacy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
];

const Terms = () => (
  <>
    <Seo
      title="Terms & Conditions"
      path="/terms"
      description="Terms and conditions for using the Lamar Home Gallery website and buying tiles and sanitary ware from our Perinthalmanna showroom: prices, orders, delivery, returns and warranty."
      jsonLd={breadcrumb([{ name: 'Terms & Conditions', path: '/terms' }])}
    />
    <LegalLayout eyebrow="Legal" title="Terms & Conditions" updated="7 December 2026" sections={sections} />
  </>
);

export default Terms;
