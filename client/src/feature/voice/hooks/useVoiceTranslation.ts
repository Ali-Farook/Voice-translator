import { useEffect, useRef, useState } from 'react'
import { socket } from '../../../socket';

type props = {
  onSentence: (sentence: string) => void;
}

export function useVoiceTranslation({ onSentence }: props) {
  const voiceTranslatorRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition ||
      (window as any).mozSpeechRecognition ||
      (window as any).msSpeechRecognition;

    if (!SpeechRecognition) {
      throw new Error("Speech not supported");
    }

    const recognition = new SpeechRecognition();
    voiceTranslatorRef.current = recognition;

    recognition.onresult = (event: any) => {
      
      const transcript = event.results[event.results.length-1][0].transcript.trim()

      if (transcript) {
        onSentence(transcript);
      }
    }
    voiceTranslatorRef.current = recognition;

  }, [onSentence])

  const start = () => {
    voiceTranslatorRef?.current?.start()
  }
  const stop = () => {
    voiceTranslatorRef?.current?.stop()
  }

  return { start, stop }
}