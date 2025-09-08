import { useParams, useNavigate } from "react-router-dom";

export default function VideoPlayer() {
  const { videoId } = useParams();
  const navigate = useNavigate();

  return (
    <div className="video-player-container">
      <button onClick={() => navigate(-1)}>⬅ Back</button>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        allowFullScreen
      ></iframe>
    </div>
  );
}
