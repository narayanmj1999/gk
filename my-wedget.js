class JobAlertWidget extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  async connectedCallback() {
    const title = this.getAttribute('title') || 'Latest Job Alerts';
    const color = this.getAttribute('color') || '#0f766e';
    const limit = parseInt(this.getAttribute('limit') || '5', 10);
    const feedUrl =
      this.getAttribute('src-json') ||
      new URL('./jobs.json', import.meta.url).href;

    this.renderShell(title, color, `<div class="status">Loading live job alerts...</div>`);

    try {
      const bustUrl = `${feedUrl}${feedUrl.includes('?') ? '&' : '?'}t=${Date.now()}`;
      const res = await fetch(bustUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      const jobs = Array.isArray(data) ? data.slice(0, limit) : [];

      if (jobs.length === 0) {
        this.renderShell(title, color, `<div class="status">No job alerts available right now.</div>`);
        return;
      }

      const itemsHtml = jobs
        .map(
          (job) => `
            <div class="job-item">
              <div class="top-row">
                <p class="role">${this.escapeHtml(job.role)}</p>
                <span class="badge">${this.escapeHtml(job.tag || 'JOB')}</span>
              </div>
              <div class="meta">${this.escapeHtml(job.org)} &bull; ${this.escapeHtml(job.location)}</div>
              <div class="footer-row">
                <span class="date">Last Date: ${this.escapeHtml(job.lastDate)}</span>
                <a class="apply-btn" href="${this.escapeAttr(job.url)}" target="_blank" rel="noopener">Apply</a>
              </div>
            </div>
          `
        )
        .join('');

      this.renderShell(title, color, `<div class="list">${itemsHtml}</div>`);
    } catch (err) {
      this.renderShell(title, color, `<div class="status">Could not load job alerts.</div>`);
    }
  }

  renderShell(title, color, bodyHtml) {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: system-ui, -apple-system, sans-serif;
          max-width: 360px;
        }
        .card {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        }
        .header {
          background: ${color};
          color: #ffffff;
          padding: 12px 16px;
          font-size: 16px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .pulse {
          width: 8px;
          height: 8px;
          background: #fbbf24;
          border-radius: 50%;
          animation: blink 1.4s infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .status {
          padding: 16px;
          font-size: 13px;
          color: #4b5563;
        }
        .job-item {
          padding: 12px 16px;
          border-bottom: 1px solid #f3f4f6;
        }
        .job-item:last-child {
          border-bottom: none;
        }
        .top-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 8px;
        }
        .role {
          font-size: 14px;
          font-weight: 600;
          color: #111827;
          margin: 0;
        }
        .badge {
          font-size: 10px;
          font-weight: 700;
          background: #fef3c7;
          color: #92400e;
          padding: 2px 6px;
          border-radius: 4px;
          white-space: nowrap;
        }
        .meta {
          font-size: 12px;
          color: #4b5563;
          margin: 4px 0 8px 0;
        }
        .footer-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .date {
          font-size: 11px;
          color: #dc2626;
          font-weight: 600;
        }
        .apply-btn {
          text-decoration: none;
          background: ${color};
          color: #ffffff;
          font-size: 12px;
          font-weight: 600;
          padding: 5px 10px;
          border-radius: 6px;
        }
        .apply-btn:hover {
          opacity: 0.9;
        }
      </style>

      <div class="card">
        <div class="header">
          <span>${this.escapeHtml(title)}</span>
          <span class="pulse" title="Live updates"></span>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  escapeHtml(value = '') {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  escapeAttr(value = '') {
    const trimmed = String(value).trim();
    if (/^https?:\/\//i.test(trimmed)) return this.escapeHtml(trimmed);
    return '#';
  }
}

customElements.define('job-alert-widget', JobAlertWidget);
