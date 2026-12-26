import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'

import Dashboard from './pages/Dashboard'
import Tickets from './pages/Tickets'
import NewTicket from './pages/NewTicket'

function App() {
  const linkStyle = ({ isActive }) =>
    `block rounded-lg px-4 py-3 transition ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-gray-100">

        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 p-6 text-white">
          <h1 className="mb-10 text-2xl font-bold">
            HelpDesk Lite
          </h1>

          <nav className="space-y-3">
            <NavLink to="/" end className={linkStyle}>
              Dashboard
            </NavLink>

            <NavLink to="/tickets" end className={linkStyle}>
              Tickets
            </NavLink>

            <NavLink to="/tickets/new" className={linkStyle}>
              New Ticket
            </NavLink>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <header className="border-b bg-white px-8 py-5">
            <h2 className="text-lg font-semibold text-gray-800">
              Support Management System
            </h2>
          </header>

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/tickets/new" element={<NewTicket />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  )
}

export default App