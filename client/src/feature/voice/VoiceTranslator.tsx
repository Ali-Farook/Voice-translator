import { socket } from '../../socket';
import type { Translation } from '../../types';
import { useVoiceTranslation } from './hooks/useVoiceTranslation';
import { useEffect, useState } from 'react';

function VoiceTranslator() {
  const [translation, setTranslation] = useState<Translation[]>([]);

  const { start, stop } = useVoiceTranslation({
    onSentence(sentence) {
      socket.emit("translate", {
        sentence,
        targetLang: 'es'
      })
    },
  });


  useEffect(() => {
    const handleTranslation = (data: Translation) => {
      setTranslation(pre => [...pre, data]);
    };

    socket.on("translation", handleTranslation);

    return () => {
      socket.off("translation", handleTranslation);
    };
  }, []);


  return (
    <div>
      <button onClick={start}>Start Recording</button>
      <button onClick={stop}>Stop</button>

      <h3>Translations</h3>
      <div>
        {translation.map((data, index) => (
          <div key={index}>
            <h5>{data.original}</h5>
            <h5>{data.translated}</h5>
          </div>
        ))}
      </div>
    </div>
  )
}

export default VoiceTranslator;