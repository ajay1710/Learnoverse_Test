const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { getDB } = require('./db/db');

const app = express();
app.use(cors());

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;


function formatDuration(isoDuration) {
  const match = isoDuration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
  const hours = match[1] ? match[1].replace('H','') : '0';
  const minutes = match[2] ? match[2].replace('M','0') : '0';
  const seconds = match[3] ? match[3].replace('S','0') : '0';

  if (hours !== '0') {
    return `${hours}:${minutes.padStart(2,'0')}:${seconds.padStart(2,'0')}`;
  } else {
    return `${minutes}:${seconds.padStart(2,'0')}`;
  }
}


async function getVideoMetadata(videoId) {
  try {
    const response = await axios.get('https://www.googleapis.com/youtube/v3/videos', {
      params: {
        part: 'snippet,contentDetails',
        id: videoId,
        key: YOUTUBE_API_KEY
      }
    });

    if (!response.data.items || response.data.items.length === 0) return null;
    const video = response.data.items[0];
    const channelId = video.snippet.channelId;

    const channelRes = await axios.get('https://www.googleapis.com/youtube/v3/channels', {
      params: {
        part: 'snippet',
        id: channelId,
        key: YOUTUBE_API_KEY
      }
    });

    const channelLogo = channelRes.data.items[0]?.snippet?.thumbnails?.default?.url || '';

    return {
      videoId: videoId,
      title: video.snippet.title,
      channelName: video.snippet.channelTitle,
      channelLogo: channelLogo,
      thumbnail: video.snippet.thumbnails.medium.url,
      duration: formatDuration(video.contentDetails.duration),
      description: video.snippet.description
    };
  } catch (error) {
    console.error(`Error fetching metadata for video ${videoId}:`, error.message);
    return null;
  }
}


app.get('/api/videos', async (req, res) => {
  try {
    const db = getDB();
    const videos = await db.collection('videos').find({}).toArray();
    if (!videos || videos.length === 0) return res.json([]);

    const enrichedVideos = await Promise.all(
      videos.map(async (video) => {
        const metadata = await getVideoMetadata(video.videoId);
        return metadata || { videoId: video.videoId, error: 'Failed to fetch metadata' };
      })
    );

    const validVideos = enrichedVideos.filter(video => !video.error);
    res.json(validVideos);
  } catch (error) {
    console.error('Error fetching videos:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = app;
