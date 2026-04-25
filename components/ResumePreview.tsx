
export default function ResumePreview({ form, matched }: { form: any; matched: string[] }) {
  function highlightKeywords(text: string) {
    if (!text) return "";
    if (matched.length === 0) return text;
    
    const pattern = new RegExp(`\\b(${matched.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "gi");
    const parts = text.split(pattern);
    
    return parts.map((part, i) => 
      matched.some((k) => k.toLowerCase() === part.toLowerCase()) ? (
        <mark key={i} className="bg-purple-100 text-purple-800 px-0.5 rounded font-semibold">{part}</mark>
      ) : part
    );
  }

  const renderBulletPoints = (text: string) => {
    if (!text) return null;
    return text
      .split(/[\.\n]+/)
      .filter(Boolean)
      .map((d, i) => (
        <li key={i}>{highlightKeywords(d.trim())}.</li>
      ));
  };

  return (
    <div className="resume-preview-container">
      <style>{`
        .resume-preview-container {
          width: 595px;
          min-height: 842px;
          background: white;
          color: black;
          padding: 0.4in 0.5in;
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.3;
          font-size: 10pt;
          box-shadow: 0 0 40px rgba(0,0,0,0.6);
          transform: scale(0.85);
          transform-origin: top center;
          box-sizing: border-box;
          text-align: left;
        }
        
        .header { text-align: center; margin-bottom: 8pt; }
        .name { font-size: 18pt; font-weight: bold; margin-bottom: 2pt; text-transform: uppercase; }
        .role-title { font-size: 10pt; margin-bottom: 4pt; }
        .contact-line { 
          font-size: 9pt; 
          color: #333; 
          display: flex; 
          justify-content: center; 
          flex-wrap: wrap; 
          gap: 8pt; 
        }
        .contact-line span, .contact-line a { text-decoration: none; color: inherit; }
        
        h2 {
          font-size: 11pt; font-weight: bold; color: rgb(46, 116, 181);
          border-bottom: 1.5pt solid rgb(46, 116, 181);
          padding-bottom: 1pt; margin: 12pt 0 4pt; text-transform: uppercase;
        }
        
        .dated-entry { margin-bottom: 6pt; }
        .entry-row { display: flex; justify-content: space-between; font-size: 10pt; }
        .entry-row.header-row { font-weight: bold; }
        .entry-row.sub-row { font-style: italic; color: #444; margin-bottom: 1pt; }
        
        ul { margin: 2pt 0 4pt 0; padding-left: 14pt; list-style-type: disc; }
        li { margin-bottom: 1pt; }
        
        .project-item { margin-bottom: 6pt; list-style: none; }
        .project-main { font-weight: bold; }
        .project-tech { font-weight: normal; }
        .project-desc { margin-top: 2pt; }
        
        .skills-table { width: 100%; border-collapse: collapse; font-size: 10pt; }
        .skills-table td { vertical-align: top; padding: 2pt 0; }
        .skills-key { font-weight: bold; width: 100pt; }
        
        p { margin: 0 0 6pt; text-align: justify; }
        
        mark {
          background-color: rgba(146, 87, 255, 0.1);
          color: #6d28d9;
          border-bottom: 1px solid rgba(109, 40, 217, 0.3);
          font-weight: 600;
          padding: 0 2px;
        }
      `}</style>

      <div className="header">
        <div className="name">{form.name || 'Candidate Name'}</div>
        <div className="role-title">{form.experience?.[0]?.role || 'Full Stack Developer'}</div>
        <div className="contact-line">
          <span>{form.experience?.[0]?.location || 'Location'}</span>
          {form.contactNumber && <span>{form.contactNumber}</span>}
          {form.email && <a href={`mailto:${form.email}`}>{form.email}</a>}
          {form.socialLinks?.map((sl: any, i: number) => {
            if (!sl.link) return null;
            const display = sl.link.replace(/^(https?:\/\/)?(www\.)?/, '').replace(/\/$/, '');
            return <a key={i} href={sl.link} target="_blank" rel="noreferrer">{sl.label || display}</a>;
          })}
        </div>
      </div>

      <h2>PROFESSIONAL SUMMARY</h2>
      <p>{highlightKeywords(form.summary || 'Summary not provided.')}</p>

      <h2>PROFESSIONAL EXPERIENCE</h2>
      {form.experience?.length > 0 ? (
        form.experience.map((exp: any, i: number) => (
          <div key={i} className="dated-entry">
            <div className="entry-row header-row">
              <span>{exp.company}</span>
              <span>{exp.startDate} -- {exp.endDate}</span>
            </div>
            <div className="entry-row sub-row">
              <span>{exp.role}</span>
              <span>{exp.location}</span>
            </div>
            <ul>
              {renderBulletPoints(exp.description)}
            </ul>
          </div>
        ))
      ) : (
        <p>No experience listed.</p>
      )}

      <h2>EDUCATION</h2>
      {form.education?.length > 0 ? (
        form.education.map((edu: any, i: number) => (
          <div key={i} className="dated-entry">
            <div className="entry-row header-row">
              <span>{edu.institution}</span>
              <span>{edu.startYear} -- {edu.endYear}</span>
            </div>
            <div className="entry-row sub-row">
              <span>{edu.degree}</span>
              <span>{edu.location || ''}</span>
            </div>
          </div>
        ))
      ) : (
        <p>No education listed.</p>
      )}

      {form.projects?.length > 0 && (
        <>
          <h2>PROJECTS</h2>
          <ul style={{ paddingLeft: 0 }}>
            {form.projects.map((p: any, i: number) => (
              <li key={i} className="project-item">
                <div className="project-main">
                  • {p.title} 
                  {p.technologies?.length > 0 && <span className="project-tech"> — {p.technologies.join(', ')}</span>}
                </div>
                <ul className="project-desc">
                  {renderBulletPoints(p.description)}
                </ul>
              </li>
            ))}
          </ul>
        </>
      )}

      <h2>TECHNICAL SKILLS</h2>
      <table className="skills-table">
        <tbody>
          <tr>
            <td className="skills-key">Technical Stack</td>
            <td>{form.skills?.join(', ') || 'None listed'}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}