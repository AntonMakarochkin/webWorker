import { useRef } from "react";
import styles from "./Video.module.css";

function Video() {
  const videoRef = useRef(null);
  const screenRef = useRef(null);
  async function getDevices() {
    const devices = await navigator.mediaDevices;
    devices
      .getUserMedia({ audio: false, video: { width: 1280, height: 720 } })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((error) => {
        console.error(`${error.name}: ${error.message}`);
      });
  }

  async function getScreen() {
    const devices = await navigator.mediaDevices;
    devices
      .getDisplayMedia({ audio: true, video: true })
      .then((stream) => {
        screenRef.current.srcObject = stream;
      });
  }
  async function stopDevices() {
    videoRef.current.srcObject.getTracks().map((track) => track.stop());
  }
  async function stopScreen() {
    screenRef.current.srcObject.getTracks().map((track) => track.stop());
  }
  return (
    <div className={styles.container}>
      <button onClick={getDevices} className={styles.button}>
        Захват камеры
      </button>
      <button onClick={getScreen} className={styles.button}>
        Захват экрана
      </button>
      <video ref={videoRef} autoPlay></video>
      <video ref={screenRef} autoPlay></video>
      <button onClick={stopDevices} className={styles.button}>
        Остановка камеры
      </button>
      <button onClick={stopScreen} className={styles.button}>
        Остановка экрана
      </button>
    </div>
  );
}

export default Video;
