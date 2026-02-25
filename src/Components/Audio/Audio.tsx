import { useRef, useState } from "react";

function Audio() {
  const [audioBlob, setAudioBlob] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const stopRecording = () => {
    mediaRecorderRef.current.stop();
  };
  async function getDevices() {
    const devices = await navigator.mediaDevices;
    devices
      .getUserMedia({ audio: true })
      .then((stream) => {
        mediaRecorderRef.current = new MediaRecorder(stream);
        mediaRecorderRef.current.ondataavailable = (event) => {
          audioChunksRef.current.push(event.data);
        }; // запись при старте
        mediaRecorderRef.current.onstop = () => {
          const audioBlob = new Blob(audioChunksRef.current, {
            type: "audio/wav",
          });
          setAudioBlob(audioBlob);
          audioChunksRef.current = []; // Очистка чанков
        };
        mediaRecorderRef.current.start();
      })
      .catch((error) => {
        console.error(`${error.name}: ${error.message}`);
      });
  }
  return (
    <div>
      <button onClick={getDevices}>Начать запись</button>
      <button onClick={stopRecording}>Остановить запись</button>
      {audioBlob && (
        <audio src={URL.createObjectURL(audioBlob)} controls />
      )}
    </div>
  );
}

export default Audio;
