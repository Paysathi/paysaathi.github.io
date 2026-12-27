import { comparisonSection } from '../data/siteContent';

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#059669" />
      <path d="M5.5 10.5L8.5 13.5L14.5 7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#EEF5FA" />
      <path d="M7 7L13 13M13 7L7 13" stroke="#8FB4C7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ComparisonSection() {
  const { overline, heading, rows, disclaimer } = comparisonSection;
  const columns = ['Takkada', 'Biz Analyst', 'Livekeeping'];

  return (
    <section className="comparison-section" id="comparison">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{overline}</span>
          <h2 className="section-title">{heading}</h2>
        </div>
        <div className="comparison-table-wrapper">
          {/* Explicit roles: phones lay the rows out as a grid (styles.css). */}
          <table className="comparison-table comparison-table--ticks" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <th className="comparison-th comparison-th--feature" scope="col" role="columnheader">Feature</th>
                {columns.map((col) => (
                  <th
                    key={col}
                    className={`comparison-th comparison-th--col${col === 'Takkada' ? ' comparison-th--takkada' : ''}`}
                    scope="col"
                    role="columnheader"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {rows.map((row, i) => (
                <tr key={i} className="comparison-row" role="row">
                  <th className="comparison-td comparison-td--feature" scope="row" role="rowheader">{row.feature}</th>
                  {columns.map((col) => (
                    <td key={col} className="comparison-td comparison-td--value" role="cell">
                      {row[col] ? <CheckIcon /> : <CrossIcon />}
                      <span className="sr-only">{row[col] ? 'Yes' : 'No'}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="comparison-disclaimer">{disclaimer}</p>
      </div>
    </section>
  );
}

export default ComparisonSection;
