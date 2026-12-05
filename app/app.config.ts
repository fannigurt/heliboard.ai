export default defineAppConfig({
  ui: {
    colors: {
      primary: 'heli',
      secondary: 'ai',
      success: 'heli',
      warning: 'rag-amber',
      error: 'rag-red',
      neutral: 'ink'
    },
    button: {
      // Main actions are near-black on white; AI actions are yellow with dark text.
      defaultVariants: { color: 'neutral' },
      compoundVariants: [
        { color: 'secondary', variant: 'solid', class: 'text-ai-950 hover:bg-ai-300 active:bg-ai-300 disabled:bg-secondary aria-disabled:bg-secondary' }
      ]
    }
  }
})
