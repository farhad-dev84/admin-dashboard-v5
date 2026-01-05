import { createContext, useReducer, useContext, useEffect } from "react"
import { saveToStorage, loadFromStorage } from "../utils/storage"

const ServicesContext = createContext()

const initialState = {
  services: loadFromStorage("services") || [],
  editingService: null,
  search: "",
  filter: "all",
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD_SERVICE":
      const newServices = [...state.services, action.payload]
      saveToStorage("services", newServices)
      return { ...state, services: newServices }

    case "DELETE_SERVICE":
      const filtered = state.services.filter(s => s.id !== action.payload)
      saveToStorage("services", filtered)
      return { ...state, services: filtered }

    case "START_EDIT":
      return { ...state, editingService: action.payload }

    case "UPDATE_SERVICE":
      const updated = state.services.map(s =>
        s.id === action.payload.id ? { ...s, title: action.payload.title } : s
      )
      saveToStorage("services", updated)
      return { ...state, services: updated, editingService: null }

    case "SET_SEARCH":
      return { ...state, search: action.payload }

    case "SET_FILTER":
      return { ...state, filter: action.payload }

    default:
      return state
  }
}

export function ServicesProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <ServicesContext.Provider value={{ state, dispatch }}>
      {children}
    </ServicesContext.Provider>
  )
}

export function useServices() {
  const context = useContext(ServicesContext)
  if (!context) throw new Error("useServices must be inside ServicesProvider")
  return context
}
