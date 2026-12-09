// One form for both adding and editing a student.
// If initialStudent is passed we are editing, otherwise adding.
// Author: Abhay Pratap Singh

import { useState } from 'react'
import { SUBJECTS, MAX_MARKS, calculateResult } from '../services/studentService.js'

// turns a student (or nothing) into the string values the inputs need
function toFormValues(student) {
  const marks = {}
  SUBJECTS.forEach(({ key }) => {
    marks[key] = student ? String(student.marks?.[key] ?? '') : ''
  })

  return {
    name: student?.name ?? '',
    rollNo: student?.rollNo ?? '',
    course: student?.course ?? '',
    semester: student?.semester ?? '',
    marks,
  }
}

function validate(values, takenRollNos) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Name is required.'
  else if (values.name.trim().length < 3) errors.name = 'Name must be at least 3 characters.'

  const roll = values.rollNo.trim()
  if (!roll) errors.rollNo = 'Roll number is required.'
  else if (takenRollNos.includes(roll.toLowerCase())) errors.rollNo = 'This roll number is already used.'

  if (!values.course.trim()) errors.course = 'Course is required.'

  const sem = Number(values.semester)
  if (!values.semester) errors.semester = 'Semester is required.'
  else if (!Number.isInteger(sem) || sem < 1 || sem > 8) errors.semester = 'Semester must be 1 to 8.'

  SUBJECTS.forEach(({ key }) => {
    const raw = values.marks[key]
    const mark = Number(raw)
    if (raw === '') errors[key] = 'Required.'
    else if (!Number.isFinite(mark) || mark < 0 || mark > MAX_MARKS) errors[key] = `Enter 0 to ${MAX_MARKS}.`
  })

  return errors
}

function StudentForm({ initialStudent, takenRollNos, onSubmit, onCancel }) {
  const isEdit = Boolean(initialStudent)
  const [values, setValues] = useState(() => toFormValues(initialStudent))
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [saving, setSaving] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    // clear the error for this field as soon as the user edits it
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleMarkChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, marks: { ...prev.marks, [name]: value } }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitError('')

    const found = validate(values, takenRollNos)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    // convert the string inputs into the shape stored in db.json
    const marks = {}
    SUBJECTS.forEach(({ key }) => {
      marks[key] = Number(values.marks[key])
    })

    const student = {
      name: values.name.trim(),
      rollNo: values.rollNo.trim().toUpperCase(),
      course: values.course.trim(),
      semester: String(Number(values.semester)),
      marks,
    }

    setSaving(true)
    try {
      await onSubmit(student)
      // on success App switches the view, so this component unmounts
    } catch (err) {
      setSubmitError(err.message)
      setSaving(false)
    }
  }

  // live preview of the result while typing (empty marks count as 0)
  const preview = calculateResult(values.marks)
  const allMarksFilled = SUBJECTS.every(({ key }) => values.marks[key] !== '')

  return (
    <section className="card form-card">
      <h2>{isEdit ? `Edit ${initialStudent.name}` : 'Add New Student'}</h2>
      <p className="muted">All marks are out of {MAX_MARKS}. A student needs 33 in every subject to pass.</p>

      {submitError && <div className="notice error" role="alert">{submitError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Student info</legend>
          <div className="form-grid">
            <Field label="Full name" name="name" value={values.name} error={errors.name} onChange={handleChange} autoComplete="off" />
            <Field label="Roll number" name="rollNo" value={values.rollNo} error={errors.rollNo} onChange={handleChange} placeholder="e.g. BCA-105" />
            <Field label="Course" name="course" value={values.course} error={errors.course} onChange={handleChange} placeholder="e.g. BCA" />
            <Field label="Semester" name="semester" type="number" min="1" max="8" value={values.semester} error={errors.semester} onChange={handleChange} />
          </div>
        </fieldset>

        <fieldset>
          <legend>Marks</legend>
          <div className="form-grid marks-grid">
            {SUBJECTS.map(({ key, label }) => (
              <Field
                key={key}
                label={label}
                name={key}
                type="number"
                min="0"
                max={MAX_MARKS}
                value={values.marks[key]}
                error={errors[key]}
                onChange={handleMarkChange}
              />
            ))}
          </div>
        </fieldset>

        <div className="preview" aria-live="polite">
          <span>Total <strong>{preview.total}/{preview.maxTotal}</strong></span>
          <span>Percentage <strong>{preview.percentage.toFixed(2)}%</strong></span>
          <span>
            Result{' '}
            {allMarksFilled ? (
              <span className={`pill ${preview.passed ? 'pass' : 'fail'}`}>
                {preview.passed ? `Pass · ${preview.grade}` : 'Fail'}
              </span>
            ) : (
              <strong className="muted">—</strong>
            )}
          </span>
        </div>

        <div className="form-actions">
          <button type="button" className="btn ghost" onClick={onCancel} disabled={saving}>Cancel</button>
          <button type="submit" className="btn" disabled={saving}>
            {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Student'}
          </button>
        </div>
      </form>
    </section>
  )
}

// small labelled input with an error message under it
function Field({ label, name, error, type = 'text', ...rest }) {
  const id = `field-${name}`
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error && <span className="field-error" id={`${id}-error`}>{error}</span>}
    </div>
  )
}

export default StudentForm
