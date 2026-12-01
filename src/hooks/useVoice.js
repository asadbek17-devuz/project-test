import { useCallback, useEffect, useRef, useState } from 'react'
import { isSpeechSupported, speak } from '../lib/speech'

export function useVoice() {
  const supported = isSpeechSupported()
  const [speaking, setSpeaking] = useState(false)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true

    if (supported) {
      window.speechSynthesis.getVoices()
    }

    return () => {
      mounted.current = false
      if (supported) window.speechSynthesis.cancel()
    }
  }, [supported])

  const say = useCallback(
    (text) => {
      if (!supported) return false

      speak(text, {
        onStart: () => mounted.current && setSpeaking(true),
        onEnd: () => mounted.current && setSpeaking(false),
        onError: () => mounted.current && setSpeaking(false),
      })

      return true
    },
    [supported],
  )

  const stop = useCallback(() => {
    if (supported) window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [supported])

  return { speak: say, stop, speaking, supported }
}
