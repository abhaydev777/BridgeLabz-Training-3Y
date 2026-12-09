// React entry point
// Author: Abhay Pratap Singh
//
// This file is .js (not .jsx), and Vite only converts JSX inside .jsx files,
// so here I use createElement instead of writing <App />.
import { StrictMode, createElement } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  createElement(StrictMode, null, createElement(App)),
)
