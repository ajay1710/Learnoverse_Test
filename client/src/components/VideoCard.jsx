import { useNavigate } from "react-router-dom";

export default function VideoCard({ video }) {
  const navigate = useNavigate();

  return (
    <div className="video-row" onClick={() => navigate(`/player/${video.videoId}`)}>
      <div style={{ position: 'relative' }}>
        <img src={video.thumbnail} alt={video.title} />
        {video.duration && <div className="duration-badge">{video.duration}</div>}
      </div>
      <div className="video-info">
        <h3>{video.title}</h3>

        <p style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {video.channelLogo && (
            <img 
              src={video.channelLogo} 
              alt={video.channelName} 
              style={{ width: 24, height: 24, borderRadius: '50%' }} 
            />
          )}
          {video.channelName}
        </p>

        <p>{video.description}</p>
      </div>
    </div>
  );
}
