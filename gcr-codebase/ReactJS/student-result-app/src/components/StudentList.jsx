// Shows every student in a table with search, a pass/fail filter and action buttons.
// Author: Abhay Pratap Singh

import { useState } from 'react'

function StudentList({ students, onAdd, onView, onEdit, onDelete }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all') // 'all' | 'pass' | 'fail'

  // summary numbers for the cards at the top (always for the whole class)
  const passCount = students.filter((s) => s.result.passed).length
  const average = students.length
    ? (students.reduce((sum, s) => sum + s.result.percentage, 0) / students.length).toFixed(1)
    : '0.0'
  const topper = students.reduce(
    (best, s) => (!best || s.result.percentage > best.result.percentage ? s : best),
    null,
  )

  // search by name or roll number, then apply the pass/fail filter
  const term = search.trim().toLowerCase()
  const visible = students.filter((s) => {
    const matchesSearch =
      !term || s.name.toLowerCase().includes(term) || s.rollNo.toLowerCase().includes(term)
    const matchesFilter =
      filter === 'all' || (filter === 'pass' ? s.result.passed : !s.result.passed)
    return matchesSearch && matchesFilter
  })

  if (students.length === 0) {
    return (
      <section className="card empty-state">
        <h2>No students yet</h2>
        <p>Add your first student to start tracking results.</p>
        <button className="btn" onClick={onAdd}>+ Add Student</button>
      </section>
    )
  }

  return (
    <section>
      <div className="stats">
        <article className="stat card">
          <span className="stat-label">Total Students</span>
          <span className="stat-value">{students.length}</span>
        </article>
        <article className="stat card">
          <span className="stat-label">Passed</span>
          <span className="stat-value pass-text">
            {passCount}
            <small> / {students.length}</small>
          </span>
        </article>
        <article className="stat card">
          <span className="stat-label">Class Average</span>
          <span className="stat-value">{average}%</span>
        </article>
        <article className="stat card">
          <span className="stat-label">Topper</span>
          <span className="stat-value stat-name" title={topper?.name}>{topper?.name}</span>
          <span className="stat-sub">{topper?.result.percentage}%</span>
        </article>
      </div>

      <div className="card">
        <div className="toolbar">
          <input
            type="search"
            placeholder="Search by name or roll number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search students"
          />
          <div className="segmented" role="group" aria-label="Filter by result">
            {['all', 'pass', 'fail'].map((option) => (
              <button
                key={option}
                className={filter === option ? 'active' : ''}
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
              >
                {option === 'all' ? 'All' : option === 'pass' ? 'Passed' : 'Failed'}
              </button>
            ))}
          </div>
        </div>

        <p className="result-count">
          Showing {visible.length} of {students.length} students
        </p>

        {visible.length === 0 ? (
          <p className="no-match">No students match your search.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Course</th>
                  <th className="num">Total</th>
                  <th className="num">%</th>
                  <th>Grade</th>
                  <th>Result</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((s) => (
                  <tr key={s.id}>
                    <td className="mono" data-label="Roll No">{s.rollNo}</td>
                    <td className="name-cell">
                      <button className="link-btn" onClick={() => onView(s.id)}>{s.name}</button>
                    </td>
                    <td className="muted" data-label="Course">{s.course} · Sem {s.semester}</td>
                    <td className="num" data-label="Total">{s.result.total}/{s.result.maxTotal}</td>
                    <td className="num" data-label="Percentage">{s.result.percentage.toFixed(2)}</td>
                    <td data-label="Grade"><span className={`grade grade-${s.result.grade.replace('+', 'plus')}`}>{s.result.grade}</span></td>
                    <td data-label="Result">
                      <span className={`pill ${s.result.passed ? 'pass' : 'fail'}`}>
                        {s.result.passed ? 'Pass' : 'Fail'}
                      </span>
                    </td>
                    <td className="actions">
                      <button className="btn small ghost" onClick={() => onView(s.id)}>View</button>
                      <button className="btn small ghost" onClick={() => onEdit(s.id)}>Edit</button>
                      <button className="btn small danger-ghost" onClick={() => onDelete(s)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default StudentList
