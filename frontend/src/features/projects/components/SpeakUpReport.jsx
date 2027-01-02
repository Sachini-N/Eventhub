import React, { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, MessageSquare } from 'lucide-react';
import { resolveApiUrl } from '../../../services/apiCache';

const endpoint = resolveApiUrl('/api/settings/content/speakup-report');

function publicLink(value, isForm = false) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return '';
    if (isForm && !(url.hostname === 'forms.gle' ||
      (url.hostname === 'docs.google.com' && url.pathname.startsWith('/forms/')))) return '';
    return url.href;
  } catch {
    return '';
  }
}

const DEFAULT_FEEDBACK_URL = 'https://forms.gle/m5Aj2yAHWWBaqxwS7';
const DEFAULT_FEEDBACK_DESCRIPTION =
  "This feedback form aims to gather insights from members of Sri Lanka's research and innovation community. Please share your experiences and suggestions openly.";

export function SpeakUpReport() {
  const [links, setLinks] = useState({
    reportUrl: '',
    feedbackUrl: DEFAULT_FEEDBACK_URL,
  });

  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint, { signal: controller.signal, cache: 'no-store' })
      .then((response) => response.json())
      .then((result) => {
        if (!result.success) throw new Error();
        setLinks({
          reportUrl: publicLink(result.data?.reportUrl),
          feedbackUrl: publicLink(result.data?.feedbackUrl, true) || DEFAULT_FEEDBACK_URL,
        });
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <section className="speakup-report" aria-labelledby="speakup-report-title">
      <div>
        <span className="section-label">Public consultation</span>
        <h2 id="speakup-report-title">Final Report &amp; Feedback</h2>
        <p>{DEFAULT_FEEDBACK_DESCRIPTION}</p>
      </div>
      <div className="speakup-actions">
        {links.reportUrl && (
          <a className="btn-primary" href={links.reportUrl} target="_blank" rel="noopener noreferrer">
            <FileText size={18} /> View final report <ArrowUpRight size={16} />
          </a>
        )}
        {links.feedbackUrl && (
          <a className="btn-primary" href={links.feedbackUrl} target="_blank" rel="noopener noreferrer">
            <MessageSquare size={18} /> Feedback Form <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </section>
  );
}
