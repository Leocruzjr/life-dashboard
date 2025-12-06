import React from 'react'

// layout + section components
import Header from './components/layout/Header.jsx'
import GlobeModule from './components/modules/GlobeModule.jsx'
import ProfileCard from './components/cards/ProfileCard.jsx'
import HabitsCard from './components/cards/HabitsCard.jsx'
import MissionCard from './components/cards/MissionCard.jsx'
import GoalsCard from './components/cards/GoalsCard.jsx'
import NotesCard from './components/cards/NotesCard.jsx'
import LogCard from './components/cards/LogCard.jsx'

// for now I'm hardcoding a mock user object.
// later this will come from real user data / database.
const MOCK_USER = {
  name: 'LEO',
  age: 24,
  lifespan: 85,
}

function App() {
  return (
    <div className="app-root">
      {/* Main header bar at the top of the dashboard */}
      <Header userName={MOCK_USER.name} />

      {/* Main content grid – 3 columns on desktop, stacked on mobile */}
      <main className="dashboard-grid">
        {/* LEFT COLUMN: subject profile + life progress */}
        <section className="dashboard-column">
          <ProfileCard user={MOCK_USER} />
        </section>

        {/* CENTER COLUMN: globe + mission + log */}
        <section className="dashboard-column">
          <GlobeModule />

          <MissionCard />

          <LogCard />
        </section>

        {/* RIGHT COLUMN: habits, goals, notes */}
        <section className="dashboard-column">
          <HabitsCard />
          <GoalsCard />
          <NotesCard />
        </section>
      </main>
    </div>
  )
}

export default App
