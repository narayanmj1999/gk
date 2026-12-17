class JobAlertWidget extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const title = this.getAttribute('title') || 'Latest Job Alerts';
    const color = this.getAttribute('color') || '#0f766e';
    const limit = parseInt(this.getAttribute('limit') || '5', 10);

    // Update this list whenever you have new jobs
    const jobs = [
      {
        role: 'SSC CGL Notification',
        org: 'Staff Selection Commission',
        location: 'All India',
        lastDate: '15 Jan 2027',
        tag: 'NEW',
        url: 'https://example.com/ssc-cgl'
      },
      {
        role: 'Junior Engineer (Civil)',
        org: 'State Public Works Dept',
        location: 'Karnataka',
        lastDate: '22 Jan 2027',
        tag: 'GOVT',
        url: 'https://example.com/je-civil'
      },
      {
        role: 'Frontend Web Developer',
        org: 'TechCorp Solutions',
        location: 'Bengaluru / Remote',
        lastDate: '30 Jan 2027',
        tag: 'PRIVATE',
        url: 'https://example.com/frontend-dev'
      }
    ].slice(0, limit);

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
        .list {
          divide-y: 1px solid #f3f4f6;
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
          <span>${title}</span>
          <span class="pulse" title="Live updates"></span>
        </div>
        <div class="list">
          ${jobs.map(job => `
            <div class="job-item">
              <div class="top-row">
                <p class="role">${job.role}</p>
                <span class="badge">${job.tag}</span>
              </div>
              <div class="meta">${job.org} &bull; ${job.location}</div>
              <div class="footer-row">
                <span class="date">Last Date: ${job.lastDate}</span>
                <a class="apply-btn" href="${job.url}" target="_blank" rel="noopener">Apply</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}

customElements.define('job-alert-widget', JobAlertWidget);
