import React from 'react';
import TraceFooter from '../../../common/TraceFooter';

export default function Footer({ setActiveTab }) {
  return <TraceFooter onEventNavigate={setActiveTab} />;
}
