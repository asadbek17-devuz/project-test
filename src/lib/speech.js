export function isSpeechSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window
  )
}

function pickVoice(voices) {
  const byLang = (prefix) =>
    voices.find((voice) => voice.lang?.toLowerCase().startsWith(prefix))

  return byLang('ru') || byLang('uz') || byLang('tr') || null
}

export function speak(text, options = {}) {
  if (!isSpeechSupported() || !text) return null

  const synth = window.speechSynthesis
  synth.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  const voice = pickVoice(synth.getVoices())

  if (voice) {
    utterance.voice = voice
    utterance.lang = voice.lang
  } else {
    utterance.lang =
      (typeof navigator !== 'undefined' && navigator.language) || 'ru-RU'
  }

  utterance.rate = options.rate ?? 0.92
  utterance.pitch = options.pitch ?? 1.04
  utterance.volume = options.volume ?? 1

  if (options.onStart) utterance.addEventListener('start', options.onStart)
  if (options.onEnd) utterance.addEventListener('end', options.onEnd)
  if (options.onError) utterance.addEventListener('error', options.onError)

  synth.speak(utterance)
  return utterance
}
