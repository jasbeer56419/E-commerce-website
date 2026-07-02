import { useState } from "react";
import "./Instagram.css";

import insta from "../assets/insta.mp4";
import insta1 from "../assets/insta1.mp4";
import insta3 from "../assets/insta3.mp4";
import insta4 from "../assets/insta4.mp4";

function ReelCard({ video }) {
  const [muted, setMuted] = useState(true);

  return (
    <div className="reel-wrapper">
      <div className="instagram-card">
        <video
          src={video}
          autoPlay
          loop
          playsInline
          muted={muted}
        />

        <button
          className="mute-btn"
          onClick={() => setMuted(!muted)}
        >
          {muted ? "🔇" : "🔊"}
        </button>
      </div>

      <div className="instagram-bottom">
        View on Instagram ↗
      </div>
    </div>
  );
}

function Instagram() {
  const reels = [insta, insta1, insta3, insta4];

  return (
    <section className="instagram-section">
      <p className="insta-subtitle">FOLLOW OUR JOURNEY</p>

      <h2>@VASTRAM_OFFICIAL</h2>

      <div className="instagram-grid">
        {reels.map((video, index) => (
          <ReelCard key={index} video={video} />
        ))}
      </div>
    </section>
  );
}

export default Instagram;
