// Full result of one student: info, subject-wise marks with bars, and the summary.
// Author: Abhay Pratap Singh

import { SUBJECTS, MAX_MARKS, PASS_MARKS } from '../services/studentService.js'

function StudentDetails({ student, onBack, onEdit, onDelete }) {
  const { result } = student

  // best subject, just to show something extra on the result card
  const best = SUBJECTS.reduce((top, subject) =>
    student.marks[subject.key] > student.marks[top.key] ? subject : top,
  )

  return (
    <section className="details">
      <button className="back-btn" onClick={onBack}>&larr; Back to all students</button>

      <div className="card details-header">
        <div>
          <h2>{student.name}</h2>
          <p className="muted">
            Roll No <span className="mono">{student.rollNo}</span> · {student.course} · Semester {student.semester}
          </p>
        </div>
        <div className="details-actions">
          <button className="btn ghost" onClick={onEdit}>Edit</button>
          <button className="btn danger" onClick={onDelete}>Delete</button>
        </div>
      </div>

      <div className="details-grid">
        <article className="card">
          <h3>Subject-wise Marks</h3>
          <ul className="subject-list">
            {SUBJECTS.map(({ key, label }) => {
              const mark = student.marks[key]
              const failed = mark < PASS_MARKS
              return (
                <li key={key} className={failed ? 'failed' : ''}>
                  <div className="subject-row">
                    <span>{label}</span>
                    <span className="mono">
                      {mark}/{MAX_MARKS}
                      {failed && <span className="pill fail tiny">Below {PASS_MARKS}</span>}
                    </span>
                  </div>
                  <div className="bar" aria-hidden="true">
                    <div className="bar-fill" style={{ width: `${(mark / MAX_MARKS) * 100}%` }} />
                    <div className="bar-pass-line" style={{ left: `${(PASS_MARKS / MAX_MARKS) * 100}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </article>

        <article className={`card summary ${result.passed ? 'is-pass' : 'is-fail'}`}>
          <h3>Result Summary</h3>
          <div className="summary-result">
            <span className="summary-grade">{result.grade}</span>
            <span className={`pill big ${result.passed ? 'pass' : 'fail'}`}>
              {result.passed ? 'PASS' : 'FAIL'}
            </span>
          </div>
          <dl>
            <div>
              <dt>Total marks</dt>
              <dd>{result.total} / {result.maxTotal}</dd>
            </div>
            <div>
              <dt>Percentage</dt>
              <dd>{result.percentage.toFixed(2)}%</dd>
            </div>
            <div>
              <dt>Best subject</dt>
              <dd>{best.label} ({student.marks[best.key]})</dd>
            </div>
          </dl>
          {!result.passed && (
            <p className="fail-note">
              Failed in: {result.failedSubjects.join(', ')}. Needs at least {PASS_MARKS} in every subject.
            </p>
          )}
        </article>
      </div>
    </section>
  )
}

export default StudentDetails
