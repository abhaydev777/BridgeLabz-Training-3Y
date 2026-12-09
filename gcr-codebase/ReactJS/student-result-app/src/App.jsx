// Main component: keeps the student list in state, talks to the service,
// and decides which screen (list / add / edit / details) is visible.
// Author: Abhay Pratap Singh

import { useEffect, useMemo, useState } from 'react'
import StudentList from './components/StudentList.jsx'
import StudentForm from './components/StudentForm.jsx'
import StudentDetails from './components/StudentDetails.jsx'
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  calculateResult,
} from './services/studentService.js'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  // which screen to show: 'list' | 'add' | 'edit' | 'details'
  const [view, setView] = useState('list')
  const [selectedId, setSelectedId] = useState(null)

  // small message at the top after add / edit / delete
  const [notice, setNotice] = useState(null)

  // load students on first render (and again when "Try again" is clicked)
  useEffect(() => {
    let ignore = false // stops a late response from updating after unmount

    getStudents()
      .then((data) => {
        if (!ignore) {
          setStudents(data)
          setError('')
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [reloadKey])

  // hide the notice after 3 seconds
  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(null), 3000)
    return () => clearTimeout(timer)
  }, [notice])

  // add the calculated result to every student once, instead of in every component
  const studentsWithResult = useMemo(
    () => students.map((student) => ({ ...student, result: calculateResult(student.marks) })),
    [students],
  )

  const selectedStudent = studentsWithResult.find((s) => s.id === selectedId) || null

  function retry() {
    setLoading(true)
    setError('')
    setReloadKey((key) => key + 1)
  }

  function showList() {
    setView('list')
    setSelectedId(null)
  }

  function showAdd() {
    setSelectedId(null)
    setView('add')
  }

  function showEdit(id) {
    setSelectedId(id)
    setView('edit')
  }

  function showDetails(id) {
    setSelectedId(id)
    setView('details')
  }

  // called by StudentForm. Throws on failure so the form can show the error itself.
  async function handleSave(formData) {
    if (view === 'edit' && selectedStudent) {
      const updated = await updateStudent(selectedStudent.id, formData)
      setStudents((prev) => prev.map((s) => (s.id === updated.id ? updated : s)))
      setNotice({ type: 'success', text: `${updated.name}'s record was updated.` })
      showDetails(updated.id)
    } else {
      const created = await addStudent(formData)
      setStudents((prev) => [...prev, created])
      setNotice({ type: 'success', text: `${created.name} was added.` })
      showList()
    }
  }

  async function handleDelete(student) {
    const ok = window.confirm(`Delete ${student.name} (${student.rollNo})? This cannot be undone.`)
    if (!ok) return

    try {
      await deleteStudent(student.id)
      setStudents((prev) => prev.filter((s) => s.id !== student.id))
      setNotice({ type: 'success', text: `${student.name} was deleted.` })
      if (view === 'details') showList()
    } catch (err) {
      setNotice({ type: 'error', text: `Could not delete: ${err.message}` })
    }
  }

  // roll numbers already used, so the form can block duplicates
  // (when editing, the student's own roll number is allowed)
  const takenRollNos = students
    .filter((s) => !(view === 'edit' && s.id === selectedId))
    .map((s) => s.rollNo.toLowerCase())

  let content

  if (loading) {
    content = (
      <div className="state-box" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Loading students...</p>
      </div>
    )
  } else if (error) {
    content = (
      <div className="state-box error" role="alert">
        <p>{error}</p>
        <button className="btn" onClick={retry}>Try again</button>
      </div>
    )
  } else if (view === 'add' || (view === 'edit' && selectedStudent)) {
    content = (
      <StudentForm
        // a new key resets the form state when switching between students
        key={view === 'edit' ? `edit-${selectedId}` : 'add'}
        initialStudent={view === 'edit' ? selectedStudent : null}
        takenRollNos={takenRollNos}
        onSubmit={handleSave}
        onCancel={view === 'edit' ? () => showDetails(selectedId) : showList}
      />
    )
  } else if (view === 'details' && selectedStudent) {
    content = (
      <StudentDetails
        student={selectedStudent}
        onBack={showList}
        onEdit={() => showEdit(selectedStudent.id)}
        onDelete={() => handleDelete(selectedStudent)}
      />
    )
  } else {
    content = (
      <StudentList
        students={studentsWithResult}
        onAdd={showAdd}
        onView={showDetails}
        onEdit={showEdit}
        onDelete={handleDelete}
      />
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="container header-inner">
          <button className="brand" onClick={showList}>
            <span className="brand-icon" aria-hidden="true">🎓</span>
            <span>
              <strong>Student Result Management</strong>
              <small>Semester results · JSON Server</small>
            </span>
          </button>
          {view === 'list' && !loading && !error && (
            <button className="btn" onClick={showAdd}>+ Add Student</button>
          )}
        </div>
      </header>

      <main className="container">
        {notice && (
          <div className={`notice ${notice.type}`} role="status">
            {notice.text}
          </div>
        )}
        {content}
      </main>

      <footer className="app-footer">
        <p>React Mini Project · Abhay Pratap Singh</p>
      </footer>
    </div>
  )
}

export default App
