// All API calls for students live here, so the components never call fetch directly.
// Author: Abhay Pratap Singh

const API_URL = 'http://localhost:3001/students'

// the five subjects every student has marks for (each out of 100)
export const SUBJECTS = [
  { key: 'mathematics', label: 'Mathematics' },
  { key: 'physics', label: 'Physics' },
  { key: 'chemistry', label: 'Chemistry' },
  { key: 'english', label: 'English' },
  { key: 'computer', label: 'Computer Science' },
]

export const MAX_MARKS = 100
export const PASS_MARKS = 33

// one helper for every request: sends JSON, checks the status code,
// and turns the "Failed to fetch" network error into a readable message
async function request(url, options = {}) {
  let response

  try {
    response = await fetch(url, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    })
  } catch {
    throw new Error('Cannot reach the server. Is json-server running on port 3001? (npm run server)')
  }

  // fetch does not throw on 404 / 500, so check it myself
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  // DELETE returns an empty object in json-server, but be safe with 204
  return response.status === 204 ? null : response.json()
}

// GET /students
export function getStudents() {
  return request(API_URL)
}

// GET /students/:id
export function getStudent(id) {
  return request(`${API_URL}/${id}`)
}

// POST /students  -> json-server creates the id
export function addStudent(student) {
  return request(API_URL, {
    method: 'POST',
    body: JSON.stringify(student),
  })
}

// PUT /students/:id  -> replaces the whole record with the edited one
export function updateStudent(id, student) {
  return request(`${API_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(student),
  })
}

// DELETE /students/:id
export function deleteStudent(id) {
  return request(`${API_URL}/${id}`, { method: 'DELETE' })
}

// works out total, percentage, grade and pass/fail from the marks.
// A student fails if ANY subject is below PASS_MARKS, even with a good total.
export function calculateResult(marks = {}) {
  const scores = SUBJECTS.map((subject) => Number(marks[subject.key]) || 0)
  const total = scores.reduce((sum, score) => sum + score, 0)
  const maxTotal = SUBJECTS.length * MAX_MARKS
  const percentage = Math.round((total / maxTotal) * 10000) / 100
  const failedSubjects = SUBJECTS.filter((subject, i) => scores[i] < PASS_MARKS).map((s) => s.label)
  const passed = failedSubjects.length === 0

  let grade = 'F'
  if (passed) {
    if (percentage >= 90) grade = 'A+'
    else if (percentage >= 80) grade = 'A'
    else if (percentage >= 70) grade = 'B'
    else if (percentage >= 60) grade = 'C'
    else if (percentage >= 50) grade = 'D'
    else grade = 'E'
  }

  return { total, maxTotal, percentage, grade, passed, failedSubjects }
}
