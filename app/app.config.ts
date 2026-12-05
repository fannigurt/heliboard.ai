export default defineAppConfig({
  ui: {
    colors: {
      primary: 'heli',
      secondary: 'ai',
      success: 'heli',
      warning: 'rag-amber',
      error: 'rag-red',
      neutral: 'night'
    },
    button: {
      // RAG green and AI yellow are light colors: use dark text on solid buttons, as in the design.
      compoundVariants: [
        { color: 'primary', variant: 'solid', class: 'text-heli-950 hover:bg-heli-400 active:bg-heli-400 disabled:bg-primary aria-disabled:bg-primary' },
        { color: 'secondary', variant: 'solid', class: 'text-ai-950 hover:bg-ai-300 active:bg-ai-300 disabled:bg-secondary aria-disabled:bg-secondary' }
      ]
    },
    badge: {
      compoundVariants: [
        { color: 'primary', variant: 'solid', class: 'text-heli-950' },
        { color: 'secondary', variant: 'solid', class: 'text-ai-950' }
      ]
    }
  }
})
