import { useEffect, useState } from "react";
import styles from "./WorkerSimple.module.css";

function WorkerSimple() {
  const [data, setData] = useState([]);
  const [result, setResult] = useState([]);

  async function getUsers() {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();
    setData(data);
  }

  useEffect(() => {
    const worker = new Worker(new URL("./worker.js", import.meta.url)); // в воркере производим преобразование

    worker.postMessage(data);
    worker.onmessage = (event) => {
      setResult(event.data);
    };


    return () => {
      worker.terminate();
    };
  }, [data]);


  return (
    <div className={styles.container}>
      <button onClick={getUsers}>Получить пользователей</button>
      <div className={styles.users}>Результат: {result.map((item) => <span key={item}>{item}</span>)}</div>
    </div>
  );
}

export default WorkerSimple;
