import { useParams } from "react-router-dom";
import sessions from "../data/sessions";

function SessionDetails() {
  const { moduleId } = useParams();
  const moduleSessions = sessions[moduleId] || [];

  return (
    <div className="sessions-container">
      <h1>Learning Sessions</h1>

      {moduleSessions.map((session) => (
        <div key={session.id} className="session-card">
          <h2>{session.title}</h2>
          <p>{session.topic}</p>

          <div className="button-group">
            <a
              href={`https://www.youtube.com/watch?v=${session.videoId}`}
              target="_blank"
              rel="noreferrer"
            >
              <button className="watch-btn">
                ▶ Watch Video
              </button>
            </a>

            <a
              href={session.notes}
              target="_blank"
              rel="noreferrer"
            >
              <button className="notes-btn">
                📄 View Notes
              </button>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SessionDetails;