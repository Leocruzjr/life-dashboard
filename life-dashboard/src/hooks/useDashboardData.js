// src/hooks/useDashboardData.js
import { useEffect, useState } from 'react'

// I keep all client-side dashboard data in one place for now.
// Later, when I add a real backend/database, I can swap this hook out.
const STORAGE_KEY = 'lifeDashboardState_v1'

const defaultState = {
  user: {
    name: 'LEO',
    age: 24,
    lifespan: 85,
    // I’ll store the processed selfie as a base64 data URL here.
    avatarDataUrl: null,
  },

  // ==== TODAY'S MISSIONS ===================================================
  missions: [
    { id: 1, title: 'Finish one focused study block', done: false },
    { id: 2, title: 'Ship one improvement to Life Dashboard', done: false },
    { id: 3, title: 'Move body for 30 minutes', done: true },
  ],

  // ==== HABITS =============================================================
  goodHabits: [
    { id: 1, name: 'Read 20 minutes', progress: 60 },
    { id: 2, name: 'Workout', progress: 40 },
  ],

  badHabits: [
    { id: 1, name: 'Late-night scrolling', cleanStreak: 3 },
    { id: 2, name: 'Sugary drinks', cleanStreak: 1 },
  ],

  // ==== GOALS ==============================================================
  shortTermGoals: [
    { id: 1, name: 'Study 10 hours this week', progress: 40 },
    { id: 2, name: 'Sleep avg 7h', progress: 55 },
  ],

  longTermGoals: [
    { id: 1, name: 'Score 320+ on OAT', progress: 25 },
    { id: 2, name: 'Build Life Dashboard to v1', progress: 10 },
  ],

  // ==== NOTES ==============================================================

  notes:
    '// jot down quick thoughts, ideas, reminders here...\n// this text is saved in localStorage.',

  // ==== MISSION LOG ========================================================
  logEntries: [
    {
      id: 1,
      date: '2025-12-05',
      entry: 'Bootstrapped UI for Life Dashboard.',
    },
    {
      id: 2,
      date: '2025-12-06',
      entry: 'Started wiring in real state + localStorage.',
    },
  ],
}

// tiny helper so I always generate increasing ids in the client
function getNextId(items) {
  if (!items || items.length === 0) return 1
  const max = items.reduce((acc, item) => (item.id > acc ? item.id : acc), 0)
  return max + 1
}

// I keep this outside the hook so the hook body stays simple.
// This runs once when React evaluates the lazy initializer.
function loadInitialState() {
  try {
    if (typeof window === 'undefined') {
      return defaultState
    }

    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState

    const parsed = JSON.parse(raw)

    // merge with defaults so new fields don't break older saves
    return {
      ...defaultState,
      ...parsed,
      user: {
        ...defaultState.user,
        ...(parsed.user || {}),
      },
    }
  } catch (err) {
    console.error('Failed to read dashboard state from localStorage:', err)
    return defaultState
  }
}

export function useDashboardData() {
  // single useState hook with lazy initializer
  const [state, setState] = useState(loadInitialState)

  // whenever state changes, I push it back to localStorage
  useEffect(() => {
    try {
      if (typeof window === 'undefined') return
      const raw = JSON.stringify(state)
      window.localStorage.setItem(STORAGE_KEY, raw)
    } catch (err) {
      console.error('Failed to write dashboard state to localStorage:', err)
    }
  }, [state])

  // ==== MISSIONS ACTIONS ===================================================

  const toggleMission = (id) => {
    setState((prev) => ({
      ...prev,
      missions: prev.missions.map((m) =>
        m.id === id ? { ...m, done: !m.done } : m
      ),
    }))
  }

  // ==== NOTES ACTIONS ======================================================

  const setNotes = (text) => {
    setState((prev) => ({
      ...prev,
      notes: text,
    }))
  }

  // ==== LOG ACTIONS ========================================================

  const addLogEntry = (entryText) => {
    const trimmed = entryText.trim()
    if (!trimmed) return

    const today = new Date()
    const dateStr = today.toISOString().slice(0, 10) // YYYY-MM-DD

    setState((prev) => ({
      ...prev,
      logEntries: [
        {
          id: getNextId(prev.logEntries),
          date: dateStr,
          entry: trimmed,
        },
        ...prev.logEntries,
      ],
    }))
  }

  // ==== HABITS ACTIONS =====================================================

  const updateGoodHabitProgress = (id, newProgress) => {
    setState((prev) => ({
      ...prev,
      goodHabits: prev.goodHabits.map((h) =>
        h.id === id ? { ...h, progress: newProgress } : h
      ),
    }))
  }

  const updateBadHabitStreak = (id, newStreak) => {
    setState((prev) => ({
      ...prev,
      badHabits: prev.badHabits.map((h) =>
        h.id === id ? { ...h, cleanStreak: newStreak } : h
      ),
    }))
  }

  const addGoodHabit = (name) => {
    const trimmed = name.trim()
    if (!trimmed) return

    setState((prev) => ({
      ...prev,
      goodHabits: [
        ...prev.goodHabits,
        {
          id: getNextId(prev.goodHabits),
          name: trimmed,
          progress: 0,
        },
      ],
    }))
  }

  const addBadHabit = (name) => {
    const trimmed = name.trim()
    if (!trimmed) return

    setState((prev) => ({
      ...prev,
      badHabits: [
        ...prev.badHabits,
        {
          id: getNextId(prev.badHabits),
          name: trimmed,
          cleanStreak: 0,
        },
      ],
    }))
  }

  // ==== GOALS ACTIONS ======================================================

  const updateShortTermGoalProgress = (id, newProgress) => {
    setState((prev) => ({
      ...prev,
      shortTermGoals: prev.shortTermGoals.map((g) =>
        g.id === id ? { ...g, progress: newProgress } : g
      ),
    }))
  }

  const updateLongTermGoalProgress = (id, newProgress) => {
    setState((prev) => ({
      ...prev,
      longTermGoals: prev.longTermGoals.map((g) =>
        g.id === id ? { ...g, progress: newProgress } : g
      ),
    }))
  }

  const addShortTermGoal = (name) => {
    const trimmed = name.trim()
    if (!trimmed) return

    setState((prev) => ({
      ...prev,
      shortTermGoals: [
        ...prev.shortTermGoals,
        { id: getNextId(prev.shortTermGoals), name: trimmed, progress: 0 },
      ],
    }))
  }

  const addLongTermGoal = (name) => {
    const trimmed = name.trim()
    if (!trimmed) return

    setState((prev) => ({
      ...prev,
      longTermGoals: [
        ...prev.longTermGoals,
        { id: getNextId(prev.longTermGoals), name: trimmed, progress: 0 },
      ],
    }))
  }

  // ==== USER / AVATAR ACTIONS =============================================

  // I store a processed, pixelated, green-tinted selfie as a data URL.
  const updateUserAvatar = (dataUrl) => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        avatarDataUrl: dataUrl,
      },
    }))
  }

  return {
    user: state.user,
    missions: state.missions,
    notes: state.notes,
    logEntries: state.logEntries,
    goodHabits: state.goodHabits,
    badHabits: state.badHabits,
    shortTermGoals: state.shortTermGoals,
    longTermGoals: state.longTermGoals,

    // actions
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
  }
}
