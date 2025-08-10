import { create } from 'zustand'

type AgentCreationState = {
  // Modal state
  isOpen: boolean
  
  // Form state
  agentName: string
  isSubmitting: boolean
  error: string | null
  
  // Actions
  openModal: () => void
  closeModal: () => void
  setAgentName: (name: string) => void
  setSubmitting: (submitting: boolean) => void
  setError: (error: string | null) => void
  reset: () => void
}

export const useAgentCreationStore = create<AgentCreationState>((set, get) => ({
  // Initial state
  isOpen: false,
  agentName: '',
  isSubmitting: false,
  error: null,
  
  // Actions
  openModal: () => set({ isOpen: true }),
  
  closeModal: () => {
    const { reset } = get()
    reset()
    set({ isOpen: false })
  },
  
  setAgentName: (name) => set({ agentName: name, error: null }),
  
  setSubmitting: (submitting) => set({ isSubmitting: submitting }),
  
  setError: (error) => set({ error, isSubmitting: false }),
  
  reset: () => set({ 
    agentName: '', 
    isSubmitting: false, 
    error: null 
  })
})) 