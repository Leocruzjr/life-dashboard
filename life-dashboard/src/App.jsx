// src/App.jsx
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

import { useDashboardData } from './hooks/useDashboardData.js'

function App() {
  // central dashboard data (for now backed by localStorage)
  const {
    user,
    missions,
    notes,
    logEntries,
    goodHabits,
    badHabits,
    shortTermGoals,
    longTermGoals,
    toggleMission,
    setNotes,
    addLogEntry,
    updateGoodHabitProgress,
    updateBadHabitStreak,
    addGoodHabit,
    addBadHabit,
    updateShortTermGoalProgress,
    updateLongTermGoalProgress,
    addShortTermGoal,
    addLongTermGoal,
    updateUserAvatar,
  } = useDashboardData()

  return (
    <div className="app-root">
      {/* Main header bar at the top of the dashboard */}
      <Header userName={user.name} />

      {/* Main content grid – 3 columns on desktop, stacked on mobile */}
      <main className="dashboard-grid">
        {/* LEFT COLUMN: subject profile + life progress */}
        <section className="dashboard-column">
          <ProfileCard user={user} onUpdateUserAvatar={updateUserAvatar} />
        </section>

        {/* CENTER COLUMN: globe + mission + log */}
        <section className="dashboard-column">
          <GlobeModule />

          <MissionCard missions={missions} onToggleMission={toggleMission} />

          <LogCard logEntries={logEntries} onAddLogEntry={addLogEntry} />
        </section>

        {/* RIGHT COLUMN: habits, goals, notes */}
        <section className="dashboard-column">
          <HabitsCard
            goodHabits={goodHabits}
            badHabits={badHabits}
            onUpdateGoodHabitProgress={updateGoodHabitProgress}
            onUpdateBadHabitStreak={updateBadHabitStreak}
            onAddGoodHabit={addGoodHabit}
            onAddBadHabit={addBadHabit}
          />

          <GoalsCard
            shortTermGoals={shortTermGoals}
            longTermGoals={longTermGoals}
            onUpdateShortTermGoalProgress={updateShortTermGoalProgress}
            onUpdateLongTermGoalProgress={updateLongTermGoalProgress}
            onAddShortTermGoal={addShortTermGoal}
            onAddLongTermGoal={addLongTermGoal}
          />

          <NotesCard notes={notes} onChangeNotes={setNotes} />
        </section>
      </main>
    </div>
  )
}

export default App
