import React from 'react';
import { Link } from 'react-router-dom';
import TraceFooter from '../../../../common/TraceFooter';

export default function Footer() {
  return (
    <TraceFooter
      description="Inspiring innovation across Sri Lanka. Empowering next-generation innovators to build sustainable ventures through deep tech, venture kitchens, and hands-on industrial entrepreneurship."
      linkTitle="Academy Programs"
      copyrightNote="(TRACE Innovation Academy, powered by T2T)"
    >
      <li><Link to="/programs/program-01">Innovation &amp; Design Thinking Masterclass</Link></li>
      <li><Link to="/programs/program-02">Pre-Incubation Program on Startup Innovation</Link></li>
      <li><Link to="/workshops">Workshops &amp; Masterclasses</Link></li>
    </TraceFooter>
  );
}
