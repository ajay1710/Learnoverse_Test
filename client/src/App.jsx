import { Routes, Route } from "react-router-dom";
import VideoList from "./screens/VideoList";
import VideoPlayer from "./screens/VideoPlayer";

function App() {
  return (
    <Routes>
      <Route path="/" element={<VideoList />} />
      <Route path="/player/:videoId" element={<VideoPlayer />} />
    </Routes>
  );
}

export default App;
