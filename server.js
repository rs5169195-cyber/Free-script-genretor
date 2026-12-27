const express = require("express");
const path = require("path");
const { YoutubeTranscript } = require("youtube-transcript");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

function getYouTubeId(value) {
  try {
    const u = new URL(value);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
    if (u.hostname.includes("youtube.com")) {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      if (u.pathname.startsWith("/shorts/") || u.pathname.startsWith("/embed/")) {
        return u.pathname.split("/")[2];
      }
    }
  } catch (_) {}
  return null;
}

app.post("/api/script", async (req, res) => {
  const url = String(req.body.url || "").trim();
  if (!url) return res.status(400).json({ error: "Please paste a video link." });

  const videoId = getYouTubeId(url);
  if (!videoId) {
    return res.status(400).json({
      error: "This first version supports public YouTube videos only when captions/transcripts are available. Instagram and other video links are not supported yet."
    });
  }

  try {
    const rows = await YoutubeTranscript.fetchTranscript(videoId);
    if (!rows || !rows.length) throw new Error("No transcript found.");
    const script = rows.map((row, i) => {
      const clean = String(row.text || "").replace(/\s+/g, " ").trim();
      return clean ? `${i + 1}. ${clean}` : "";
    }).filter(Boolean).join("\n");

    res.json({ script });
  } catch (error) {
    res.status(422).json({
      error: "We couldn't retrieve captions for this video. It may have no captions, restricted access, or YouTube may block transcript retrieval. Try a public video with captions enabled."
    });
  }
});

app.listen(PORT, () => console.log(`Script Generator running on port ${PORT}`));