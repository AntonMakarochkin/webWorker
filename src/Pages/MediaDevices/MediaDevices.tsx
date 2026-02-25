import Audio from '../../Components/Audio';
import Video from '../../Components/Video';
import styles from './MediaDevices.module.css';

function MediaDevices() {
  return (
    <div className={styles.back_container}>
      <Audio />
      <Video />
    </div>
  );
}

export default MediaDevices;
