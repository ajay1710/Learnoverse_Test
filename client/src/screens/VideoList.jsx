import React, { useState, useEffect } from "react";
import axios from "axios";
import VideoCard from "../components/VideoCard";

export default function VideoList() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3000/api/videos")
      .then(res => {
        setVideos(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load videos");
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>Loading videos...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

  return (
    <div>
      <h1 className="page-title">Video List</h1>
      <div className="video-list">
        {videos.map(video => <VideoCard key={video.videoId} video={video} />)}
      </div>
    </div>
  );
}
