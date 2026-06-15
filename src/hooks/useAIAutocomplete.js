import { useRef, useEffect, useCallback } from 'react'
import { aiApi } from '../api/client.js'

// Debounce helper
function debounce(fn, delay) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

export function useAIAutocomplete(editorRef, lang, enabled = true) {
  const providerRef     = useRef(null)
  const disposableRef   = useRef(null)
  const pendingRef      = useRef(null)

  const fetchSuggestion = useCallback(
    debounce(async (model, position, resolve) => {
      try {
        const code    = model.getValue()
        const offset  = model.getOffsetAt(position)
        const prefix  = code.slice(0, offset)
        const suffix  = code.slice(offset)

        // Don't trigger on very short prefix or whitespace-only lines
        const currentLine = model.getLineContent(position.lineNumber)
        if (currentLine.trim().length < 2) { resolve({ items: [] }); return }

        const data = await aiApi.autocomplete(prefix, suffix, lang)
        const suggestion = data?.suggestion?.trim()
        if (!suggestion) { resolve({ items: [] }); return }

        resolve({
          items: [{
            label:            suggestion,
            kind:             0,  // monaco.languages.InlineCompletionTriggerKind.Automatic
            insertText:       suggestion,
            range: {
              startLineNumber: position.lineNumber,
              startColumn:     position.column,
              endLineNumber:   position.lineNumber,
              endColumn:       position.column,
            },
          }],
        })
      } catch {
        resolve({ items: [] })
      }
    }, 700),
    [lang]
  )

  useEffect(() => {
    const editor = editorRef?.current
    if (!editor || !enabled) return

    // Wait for monaco to be available on window
    const monaco = window.monaco
    if (!monaco) return

    // Dispose previous provider
    if (disposableRef.current) {
      disposableRef.current.dispose()
      disposableRef.current = null
    }

    providerRef.current = {
      provideInlineCompletions(model, position, _context, _token) {
        return new Promise(resolve => {
          pendingRef.current = resolve
          fetchSuggestion(model, position, resolve)
        })
      },
      freeInlineCompletions() {},
    }

    disposableRef.current = monaco.languages.registerInlineCompletionsProvider(
      { pattern: '**' },
      providerRef.current
    )

    return () => {
      if (disposableRef.current) {
        disposableRef.current.dispose()
        disposableRef.current = null
      }
    }
  }, [editorRef, lang, enabled, fetchSuggestion])
}
