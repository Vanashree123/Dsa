import { useParams } from "react-router-dom";
import { useState } from "react";
import sessions from "../data/sessions";
import "./CoursePage.css";

function CoursePage() {
  const { id } = useParams();

  const videos = sessions[id] || [];

  const [currentVideo, setCurrentVideo] = useState(videos[0]);

  const [completedVideos, setCompletedVideos] = useState(() => {
    const saved = localStorage.getItem(`course-${id}`);
    return saved ? JSON.parse(saved) : [];
  });

  const progress =
    videos.length > 0
      ? (completedVideos.length / videos.length) * 100
      : 0;

  const markAsCompleted = (videoId) => {
    if (!completedVideos.includes(videoId)) {
      const updated = [...completedVideos, videoId];

      setCompletedVideos(updated);

      localStorage.setItem(
        `course-${id}`,
        JSON.stringify(updated)
      );
    }
  };

  return (
    <>
      {/* Header */}

      <nav className="navbar">
        <a
          href="https://pavanxdcl.in"
          target="_blank"
          rel="noreferrer"
          className="logo-link"
        >
          <div className="logo">pavanxdcl.in</div>
        </a>

        <button className="nav-btn">
          DSA PRO
        </button>
      </nav>

      <div className="course-layout">

        {/* Sidebar */}

        <aside className="playlist">

          <h2>📚 Course Content</h2>

          {videos.map((video) => (
            <div
              key={video.id}
              className={
                currentVideo?.id === video.id
                  ? "playlist-item active"
                  : "playlist-item"
              }
              onClick={() => setCurrentVideo(video)}
            >
              <h4>
                {completedVideos.includes(video.id)
                  ? "✅ "
                  : "▶ "}
                {video.title}
              </h4>

              <p>{video.topic}</p>
            </div>
          ))}

        </aside>

        {/* Main Content */}

        <main className="video-section">

          <h1>{currentVideo?.title}</h1>

          {/* Progress */}

          <div className="progress-container">

            <div className="progress-header">
              <span>Course Progress</span>

              <span>
                {Math.round(progress)}%
              </span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${progress}%`,
                }}
              ></div>
            </div>

          </div>

          {/* Video */}

          <iframe
            src={`https://www.youtube.com/embed/${currentVideo?.videoId}`}
            title="youtube-player"
            allowFullScreen
          />

          {/* Complete Button */}

          <div className="video-actions">

            <button
              className="complete-btn"
              onClick={() =>
                markAsCompleted(currentVideo.id)
              }
            >
              ✅ Mark as Completed
            </button>

          </div>

          {/* Description */}

          <div className="content-box">

            <h2>📖 Description</h2>

            <p>{currentVideo?.topic}</p>

          </div>

          {/* Notes */}

          <div className="content-box">

            <h2>📝 Notes</h2>

            <a
              href={currentVideo?.notes}
              target="_blank"
              rel="noreferrer"
              className="notes-btn"
            >
              Open Notes
            </a>

          </div>

        </main>

      </div>

      {/* Footer */}

      <footer className="footer">
        Made with ❤️ by
        <span> pavanxdcl.in </span>
        · Share freely · Keep learning
      </footer>
    </>
  );
}

export default CoursePage;