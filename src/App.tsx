import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import MediaDevices from "./Pages/MediaDevices/MediaDevices";
import WebWorkers from "./Pages/WebWorkers/WebWorkers";

function App() {
  return (
    <div>
      <div className="header">
        <Link to="/media">media</Link>
        <Link to="/webWorkers">webWorkers</Link>
      </div>
      <Routes>
        <Route path="/media" element={<MediaDevices />} />
        <Route path="/webWorkers" element={<WebWorkers />} />
      </Routes>
    </div>
  );
}

export default App;
