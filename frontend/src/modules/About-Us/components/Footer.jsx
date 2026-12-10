import React from 'react';
import TraceFooter from '../../../common/TraceFooter';
import { FOOTER_ABOUT_LINKS, FOOTER_CONTACT } from '../data/aboutData';

const phoneNumbers = [{ label: FOOTER_CONTACT.phone, href: 'tel:' + FOOTER_CONTACT.phone.replace(/\s+/g, '') }];

export default function Footer() {
  return (
    <TraceFooter
      description="Established in 2013 in Maradana, Colombo, TRACE Sri Lanka is the catalyst for the nation’s technology renaissance, uniting government, academia, enterprises, and startups in one innovation ecosystem."
      phoneNumbers={phoneNumbers}
      linkTitle="About Us"
    >
      {FOOTER_ABOUT_LINKS.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}
    </TraceFooter>
  );
}
