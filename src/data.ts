export const REPO = "https://github.com/onetwothird/vedit";

export type NavItem = { id: string; label: string };
export const NAV_MAIN: NavItem[] = [
  { id: "top", label: "Home" },
  { id: "make", label: "What you can make" },
  { id: "how", label: "How it works" },
  { id: "studio", label: "Vedit Studio" },
  { id: "features", label: "Features" },
];
export const NAV_START: NavItem[] = [
  { id: "install", label: "Install" },
  { id: "cli", label: "Command line" },
  { id: "claude", label: "Claude Code" },
  { id: "presets", label: "Presets" },
  { id: "reels", label: "Fact Reels" },
  { id: "faq", label: "Questions" },
  { id: "open", label: "Open source" },
];

export type Word = { text: string; dur: number; auto?: boolean };
export type Line = { speaker: string; words: Word[] };
const w = (text: string, dur: number, auto = false): Word => ({ text, dur, auto });
export const TRANSCRIPT: Line[] = [
  {
    speaker: "Speaker 1 · 00:00",
    words: [
      w("Nobody", 0.15), w("um", 0.3, true), w("tells", 0.2), w("you", 0.15), w("this", 0.2), w("when", 0.2),
      w("you", 0.15), w("start.", 0.25), w("The", 0.15), w("first", 0.2), w("year", 0.2), w("is", 0.1),
      w("uh,", 0.3, true), w("like,", 0.15), w("brutal.", 0.3),
    ],
  },
  {
    speaker: "Speaker 2 · 00:06",
    words: [
      w("I", 0.1), w("lost", 0.2), w("₱500", 0.3), w("on", 0.1), w("my", 0.1), w("first", 0.2), w("gig", 0.2),
      w("and", 0.15), w("you", 0.15), w("know", 0.2), w("I", 0.1), w("almost", 0.25), w("quit.", 0.2),
    ],
  },
];

export type Stat = { value: string; label: string };
export const STATS: Stat[] = [
  { value: "9", label: "ways to start, from a long podcast to a whole batch of files" },
  { value: "4", label: "shapes at once: 16:9, 9:16, 1:1 and 4:5 from one edit" },
  { value: "10s", label: "to transcribe 120 s of Taglish on an NVIDIA GPU" },
  { value: "0", label: "cost. MIT licensed, with no watermark and no account" },
];

export type Category = { title: string; text: string; isNew?: boolean };
export const CATEGORIES: Category[] = [
  { title: "Clip a long video", text: "Find the best 20 to 90 second moments in a podcast, stream or interview, crop them to vertical and add captions." },
  { title: "Game highlights", isNew: true, text: "Finds the biggest moments in gameplay from loud bursts, fast action and big reactions. No speech needed." },
  { title: "Tutorial or screen recording", isNew: true, text: "Cuts dead air and mistakes, keeps zooms off so text stays readable, adds chapters and captions." },
  { title: "Webinar, class or sermon", isNew: true, text: "Turns a long talk into short clips that each hold a complete thought." },
  { title: "Event or sports recap", isNew: true, text: "Picks the best moments of a wedding, trip, match or party from cheers, movement and scene changes." },
  { title: "Edit a vlog", text: "Tidies the whole video: dead air, filler words and retakes cut, clean captions, its own shape." },
  { title: "Quick Reel / Short", text: "One phone video becomes a fast 9:16 cut with pop-up captions." },
  { title: "Photos + script to Reel", text: "Put photos in order, write what the narrator says, and get a voiced, captioned video." },
  { title: "Batch & automate", text: "Add many videos at once. Vedit finds the clips in each and exports them while you do something else." },
];

export const STEPS = [
  { title: "Import", text: "Drop in a video. Vedit reads a word-level transcript, silences, scene changes and loudness." },
  { title: "Pick clips", text: "Clips are ranked best first with a score and the reason each was picked. Untick any you don’t want." },
  { title: "Edit", text: "Fix a word, cut a phrase, add a title or b-roll, change the framing. One rail of tools, one timeline." },
  { title: "Export", text: "Render to any platform shape, with a .srt file, YouTube chapters and a thumbnail." },
];

export type Shot = { key: string; tab: string; src: string; caption: string };
export const SHOTS: Shot[] = [
  { key: "home", tab: "Home", src: "images/home.webp", caption: "Home. Choose what you are making, or choose a video and Vedit suggests the category." },
  { key: "pick", tab: "Pick clips", src: "images/pick.webp", caption: "Pick clips. Every clip is scored and ranked best first, with the reason it was picked." },
  { key: "edit", tab: "Edit", src: "images/edit.webp", caption: "Edit. Click a word to cut it or fix its spelling. Captions, text, b-roll, sound, framing, color, speed and transitions sit on one rail." },
  { key: "framing", tab: "Framing", src: "images/framing.webp", caption: "Framing. Any shape from 1:3 to 3:1 and 480p to 4K, with crop, blur or pad. The preview matches the export." },
  { key: "export", tab: "Export", src: "images/export.webp", caption: "Export. Render the clips you kept to the platform shapes you chose." },
  { key: "guide", tab: "Guided tour", src: "images/guide.webp", caption: "Guided tour. A pointer walks you through each screen, worded for the kind of video you are making." },
];

export const FEATURES: { title: string; text: string }[] = [
  { title: "Highlights", text: "Speech highlights find 20 to 90 second moments with a reason for each. Game and event highlights score every second for loud bursts, fast motion and scene cuts, and work offline with no AI key." },
  { title: "Smart cuts", text: "Removes dead air, filler words and flubbed takes, keeping the final take. Cuts land on word boundaries, so a word is never cut in half. Alternating punch-in zooms hide jump cuts." },
  { title: "Captions", text: "Word-by-word pop, box, karaoke and emoji styles, or clean subtitles. Ten bundled fonts so preview and export match on any computer. Works in English, Filipino and Taglish. Export .srt for YouTube." },
  { title: "Framing", text: "Any shape from 1:3 to 3:1, 480p to 4K. Face-aware crops, and a choice of crop, blur or pad. The preview matches the export." },
  { title: "B-roll", text: "Suggests photos and clips from a folder where the transcript names a thing or place. Use each as a cover, a small window, or an insert that pauses the main video." },
  { title: "Audio", text: "Voice enhancement, optional noise reduction, music that ducks under speech, and loudness set to platform targets." },
  { title: "Motion and color", text: "Ken Burns zoom and pan, speed ramps, fades, crossfade or whip transitions, color adjustment and 3D LUTs." },
  { title: "Creator tools", text: "A brand kit (fonts, colors, logo, intro and outro, music, LUT) applied to every video. Thumbnails scored for sharpness, exposure and faces. YouTube chapters from the timeline." },
  { title: "Podcasts and multicam", text: "Syncs cameras by audio, and switches to the active speaker from separate microphones." },
  { title: "Story mode", text: "Photos plus a script become a voiced, captioned skit, with a different voice per character: free edge-tts voices, or OpenAI, ElevenLabs or Piper." },
  { title: "Fast on a GPU", text: "Speech recognition runs on NVIDIA GPUs through CTranslate2 with no PyTorch. Without one, the large-v3-turbo model runs about twice real time on a 6-core CPU." },
];

export const COMMANDS: [string, string][] = [
  ["vedit doctor", "Checks FFmpeg, Python dependencies and voice engines."],
  ["vedit auto VIDEO…", "The full pipeline: analyze, cut, brand, render."],
  ["vedit analyze VIDEO…", "Transcript, silences, scene cuts, loudness, contact sheets."],
  ["vedit autocut WORKDIR", "Writes a draft edl.json."],
  ["vedit render EDL", "Renders an edit (--preview, --formats, --clips)."],
  ["vedit captions EDL", "Builds caption files only."],
  ["vedit thumbs VIDEO", "Thumbnail candidates and a final thumbnail (--title)."],
  ["vedit multicam sync|speakers", "Camera sync and speaker detection."],
  ["vedit reframe VIDEO", "Finds the subject position for vertical crops."],
  ["vedit tts \"TEXT\"", "Text to speech with word timings."],
  ["vedit story grid|voices|build", "Photo-and-script videos."],
  ["vedit reels new|story|build|demo", "The Fact Reels kit."],
];

export const PRESETS: string[][] = [
  ["youtube", "Long-form, vlogs", "source", "0.45 s + punch-ins", "clean", "−14 LUFS"],
  ["shorts", "YouTube Shorts", "9:16", "0.28 s", "pop", "−14 LUFS"],
  ["tiktok", "TikTok", "9:16", "0.25 s", "pop", "−14 LUFS"],
  ["reels", "Instagram Reels", "9:16", "0.28 s", "pop", "−14 LUFS"],
  ["square", "LinkedIn, feeds", "1:1", "0.35 s", "box", "−14 LUFS"],
  ["podcast", "Interviews", "source", "0.8 s, keeps fillers", "clean", "−16 LUFS"],
  ["tutorial", "Screen recordings", "source", "0.5 s, no zoom", "clean", "−14 LUFS"],
  ["clean", "Dead-air removal only", "source", "0.45 s", "none", "−14 LUFS"],
];

export const FAQ: { q: string; a: string }[] = [
  { q: "Is Vedit free?", a: "Yes. It is open source under the MIT license, with no watermark. Premium voices from OpenAI or ElevenLabs are optional and use your own keys." },
  { q: "Does it change my original video?", a: "Never. Outputs are saved next to the original with a new name, and the working files live in a .edit folder." },
  { q: "Which languages does it caption?", a: "English, Filipino/Tagalog and Taglish (mixed English and Filipino) are built in. Pass --language with another code, like es or ja, to force a language. Filipino and Taglish use the most accurate speech model, so they are slower." },
  { q: "Do I need a GPU?", a: "No. An NVIDIA GPU is used automatically when there is one. Without it, Vedit uses the large-v3-turbo model, which runs about twice real time on a 6-core CPU. Use --model base on slower laptops." },
  { q: "Do I need an AI key?", a: "No. Game and event highlights work offline with no key. Keys are optional for AI features such as picking clips by meaning and matching b-roll by meaning." },
  { q: "A caption is wrong. How do I fix it?", a: "In Vedit Studio, click the word in the transcript and fix its spelling. On the command line, edit edl.json, or ask Claude Code to change it and render again. You can also add custom spelling fixes to your brand kit." },
  { q: "Can I use it in the browser?", a: "The same app can run as a web build with a cloud engine, where you sign in and upload a video. Videos and finished clips are removed 7 days after a project was last used. Setting it up yourself is covered in cloud/README.md in the repository." },
  { q: "Where do I get help?", a: "Run vedit doctor first, then check the troubleshooting table in the README. If you are still stuck, open an issue on GitHub." },
];

export const ROADMAP: { text: string; done: boolean }[] = [
  { text: "Crossfade and whip transitions", done: true },
  { text: "Automatic b-roll suggestions", done: true },
  { text: "Karaoke and emoji captions", done: true },
  { text: "Game and event highlights, b-roll inserts", done: true },
  { text: "Speaker diarization for single-mic podcasts", done: false },
  { text: "Chapters for webinars", done: false },
  { text: "In-app GPU (CUDA) download", done: false },
  { text: "Claude Code plugin marketplace listing", done: false },
  { text: "PyPI release", done: false },
];

export const CLAUDE_PROMPTS = [
  "Edit raw.mp4 into a tight YouTube video. Remove mistakes and slow parts, add captions and chapters, and suggest three titles.",
  "Create three TikToks from podcast_ep12.mp4, each with a strong hook.",
  "Make a 30-second skit from these four photos with a different voice for each character.",
];

/* ---------- homepage (larpr-style structure, Vedit content) ---------- */
export const NAV_TOP: NavItem[] = [
  { id: "intro", label: "Intro" },
  { id: "how", label: "How it works" },
  { id: "studio", label: "Studio" },
  { id: "install", label: "Install" },
  { id: "faq", label: "FAQ" },
];

export const BUILT_ON = ["FFmpeg", "libass", "faster-whisper", "edge-tts", "OpenCV", "NumPy", "Claude Code", "OpenAI", "ElevenLabs", "Piper", "CTranslate2", "Tauri"];

export const PERSONAS: { title: string; text: string; tags: string; uses: string }[] = [
  { title: "Podcaster", text: "Turn a 90-minute episode into a stack of clips. Each one has a score and a reason it was picked.", tags: "Clip a long video · Podcast preset", uses: "Highlights · captions · speaker switching" },
  { title: "Streamer", text: "Find the loud bursts, fast action and big reactions in hours of gameplay. No speech needed.", tags: "Game highlights", uses: "Activity scoring · 9:16 export · offline" },
  { title: "Teacher or speaker", text: "Cut a webinar, class or sermon into short clips that each hold one complete thought.", tags: "Webinar · Tutorial", uses: "Chapters · clean captions · no zoom" },
  { title: "Vlogger", text: "Tidy the whole video in one pass: dead air, filler words and retakes gone, captions in.", tags: "Edit a vlog · Quick Reel", uses: "Smart cuts · punch-ins · thumbnails" },
];

export const SPEED: { value: string; label: string }[] = [
  { value: "257 s", label: "120 s of Taglish on a CPU, before the GPU path" },
  { value: "10 s", label: "the same 120 s on an NVIDIA GPU" },
  { value: "2×", label: "real time on a 6-core CPU with large-v3-turbo" },
  { value: "3 min", label: "for a 2-minute Filipino video on a normal PC" },
];

export const OUTPUT_FILES: [string, string][] = [
  ["raw.mp4", "your original, never modified"],
  ["raw_youtube.mp4", "the finished video"],
  ["raw_youtube.srt", "subtitles for upload"],
  ["raw.edit/", "transcript, edit list, thumbnails, cache"],
];

export const FORMATS = ["16:9", "9:16", "1:1", "4:5"];
export const CAPTION_STYLES = ["pop", "box", "karaoke", "emoji", "clean"];
export const PLATFORMS = ["YouTube", "Shorts", "TikTok", "Reels", "LinkedIn", "Podcast"];

export const CHECKS = [
  "Dead air and “um”s, removed on word boundaries",
  "Flubbed takes, keeping the last one",
  "Jump cuts, hidden with alternating punch-in zooms",
  "Loudness, set to the target of each platform",
  "Vertical crops that follow the speaker’s face",
  "Chapters for YouTube, built from the timeline",
];

export const RUN_WAYS: { title: string; text: string; tag: string }[] = [
  { title: "Vedit Studio", tag: "Desktop app", text: "Import, pick clips, edit, export. A Windows installer, dark and light themes, a guided tour on every screen." },
  { title: "Command line", tag: "vedit auto", text: "One command turns a raw recording into a platform-ready video. Batch a whole folder with a glob." },
  { title: "Claude Code skill", tag: "Skill", text: "Describe the result in a sentence. Claude reads the transcript, looks at frames, edits and renders." },
  { title: "Web build", tag: "Cloud engine", text: "The same app in the browser, with a cloud engine you host yourself. Files are removed after 7 days." },
];

export const PROMISES = [
  "Free and open source under the MIT license, with no watermark",
  "Your original file is never modified",
  "Runs on your computer. Nothing is uploaded unless you choose the cloud build",
];

export const CHANGELOG: string[] = [
  "Vedit Studio, the desktop app, with a Windows installer",
  "Game and event highlights from loud bursts, fast motion and scene cuts",
  "Guided tours on every screen, worded for the category",
  "Any frame shape from 1:3 to 3:1, 480p to 4K",
  "B-roll inserts that pause the main video",
  "Ten bundled caption fonts so preview and export match",
  "Words at a time is exact: a chosen count is never exceeded",
  "Speech recognition on the GPU: 257 s down to 10 s",
  "large-v3-turbo for computers without an NVIDIA GPU",
  "No-code Windows workflow with 1_INSTALL.bat and 2_MAKE_VIDEO.bat",
  "Fact Reels starter kit with your own brand and footage",
  "Story mode: continuous narration and pronunciation fixes",
  "Suggest b-roll from the moments a clip names a thing or place",
  "Transcription falls back to the CPU when the GPU can’t be used",
];

export const FREE_LIST = [
  "All nine ways to start, in the desktop app",
  "The full command line and every preset",
  "The Claude Code skill",
  "Captions in English, Filipino and Taglish",
  "Multi-format export with thumbnails and chapters",
  "The Fact Reels kit",
  "Updates through GitHub, forever",
];

export const FOOT_CATEGORIES = ["Clip a long video", "Game highlights", "Tutorial or screen recording", "Webinar, class or sermon", "Event or sports recap", "Edit a vlog", "Quick Reel / Short"];

/* ---------- timeline layout ---------- */
export const CHAPTERS: NavItem[] = [
  { id: "top", label: "Intro" },
  { id: "cut", label: "The cut" },
  { id: "ways", label: "Nine ways" },
  { id: "how", label: "How it works" },
  { id: "studio", label: "Studio" },
  { id: "handles", label: "What it handles" },
  { id: "run", label: "Run it" },
  { id: "changes", label: "What’s new" },
  { id: "install", label: "Install" },
  { id: "reference", label: "Reference" },
  { id: "faq", label: "FAQ" },
  { id: "open", label: "Open source" },
  { id: "export", label: "Export" },
];

export const HANDLED: [string, string][] = [
  ["Dead air", "trimmed to your preset’s maximum pause"],
  ["Filler words", "cut on word boundaries, never mid-word"],
  ["Flubbed takes", "the last take is the one kept"],
  ["Jump cuts", "hidden with alternating punch-in zooms"],
  ["Loudness", "set to each platform’s target"],
  ["Vertical crops", "follow the speaker’s face"],
  ["Chapters", "built from your timeline for YouTube"],
];

export const PIPELINE = `             ┌──────────── analyze ────────────┐
raw.mp4 ───▶ │ transcript (word timings)       │ ──▶ autocut ──▶ edl.json ──▶ render ──▶ final.mp4
             │ silences · scenes · loudness    │                  ▲                     + .srt
             │ contact sheets (frames)         │                  │                     + chapters
             └─────────────────────────────────┘                  │                     + thumbnail
                                                   Claude Code / you refine the edit`;

/* ---------- scrollytelling ---------- */
export const HOW_STEPS: { title: string; shot: string; text: string; detail: string }[] = [
  { title: "Import", shot: "images/home.webp", text: "Drop in a video and choose what you’re making.", detail: "Vedit reads a word-level transcript, silences, scene changes and loudness. For game and event footage it also scores every second for loud bursts and fast motion, with no speech needed." },
  { title: "Pick clips", shot: "images/pick.webp", text: "Clips are ranked best first.", detail: "Each clip has a score and the reason it was picked. Untick the ones you don’t want, and use the arrow keys to move between them." },
  { title: "Edit", shot: "images/edit.webp", text: "Fix a word, cut a phrase, change the look.", detail: "Click a word to cut it or fix its spelling, and Shift-click to pick several. Captions, text, b-roll, sound, framing, color, speed and transitions sit on one rail beside the timeline." },
  { title: "Export", shot: "images/export.webp", text: "Render to every shape you chose.", detail: "You get the video, an .srt file, YouTube chapters and a thumbnail. Your original is never changed, and only the clips you edited are re-rendered." },
];

export type PresetInfo = { name: string; use: string; shape: string; pause: number; pauseNote: string; captions: string; loud: string; text: string };
export const PRESET_INFO: PresetInfo[] = [
  { name: "youtube", use: "Long-form, vlogs", shape: "source", pause: 0.45, pauseNote: "+ punch-ins", captions: "clean", loud: "−14", text: "For long-form videos and vlogs. Keeps your video’s own shape, cuts pauses longer than 0.45 s and hides jump cuts with punch-in zooms. Clean subtitles." },
  { name: "shorts", use: "YouTube Shorts", shape: "9:16", pause: 0.28, pauseNote: "", captions: "pop", loud: "−14", text: "For YouTube Shorts. Vertical 9:16, a tight 0.28 s pause limit and pop-up word-by-word captions." },
  { name: "tiktok", use: "TikTok", shape: "9:16", pause: 0.25, pauseNote: "", captions: "pop", loud: "−14", text: "For TikTok. Vertical 9:16 with the tightest pacing of all, 0.25 s, and pop-up captions." },
  { name: "reels", use: "Instagram Reels", shape: "9:16", pause: 0.28, pauseNote: "", captions: "pop", loud: "−14", text: "For Instagram Reels. Vertical 9:16, a 0.28 s pause limit and pop-up captions." },
  { name: "square", use: "LinkedIn, feeds", shape: "1:1", pause: 0.35, pauseNote: "", captions: "box", loud: "−14", text: "For LinkedIn and feeds. A 1:1 square, 0.35 s pauses and boxed captions." },
  { name: "podcast", use: "Interviews", shape: "source", pause: 0.8, pauseNote: "keeps fillers", captions: "clean", loud: "−16", text: "For interviews. Keeps your shape, allows longer 0.8 s pauses, keeps the fillers so people sound natural, and aims for a softer −16 LUFS." },
  { name: "tutorial", use: "Screen recordings", shape: "source", pause: 0.5, pauseNote: "no zoom", captions: "clean", loud: "−14", text: "For screen recordings. Keeps your shape, trims pauses over 0.5 s, and never zooms, so on-screen text stays readable." },
  { name: "clean", use: "Dead-air removal only", shape: "source", pause: 0.45, pauseNote: "", captions: "none", loud: "−14", text: "Dead-air removal only. Trims pauses over 0.45 s and adds no captions." },
];

export const PIPE_STAGES: { name: string; text: string }[] = [
  { name: "Check setup", text: "Confirms FFmpeg, the Python packages and the voice engines are ready." },
  { name: "Analyze", text: "Reads a word-level transcript, silences, scene changes and loudness, and makes frame contact sheets." },
  { name: "Autocut", text: "Writes a draft edit list from those facts, using your preset and brand kit." },
  { name: "Refine", text: "You, or Claude Code, edit edl.json: reorder clips, add overlays and chapters." },
  { name: "Render", text: "Each clip is encoded to a cached segment, then one final pass adds captions, overlays and audio. Only changed clips re-render." },
  { name: "Extras", text: "Multicam, reframing, voices, photo stories and the Fact Reels kit." },
];

/** stages lit for each command */
export const COMMAND_INFO: { cmd: string; stages: number[]; text: string }[] = [
  { cmd: "vedit doctor", stages: [0], text: "Run this after installing. You should see “ready” at the end." },
  { cmd: "vedit auto VIDEO…", stages: [1, 2, 4], text: "The whole pipeline in one go: analyze, cut, brand, render. Add --preset, --formats and --thumbs to shape the result." },
  { cmd: "vedit analyze VIDEO…", stages: [1], text: "Extracts the facts an edit is built from: transcript, silences, scene cuts, loudness and contact sheets." },
  { cmd: "vedit autocut WORKDIR", stages: [2], text: "Turns those facts into a draft edl.json, using your preset and brand kit." },
  { cmd: "vedit render EDL", stages: [4], text: "Renders an edit. Use --preview for a fast copy, --formats for other shapes and --clips to choose clips." },
  { cmd: "vedit captions EDL", stages: [4], text: "Builds the caption files only." },
  { cmd: "vedit thumbs VIDEO", stages: [4], text: "Scores frames for sharpness, exposure and faces, then builds a 1280×720 thumbnail. Add --title for the text." },
  { cmd: "vedit multicam sync|speakers", stages: [5], text: "Syncs cameras by audio, and finds the active speaker from separate microphones." },
  { cmd: "vedit reframe VIDEO", stages: [5], text: "Finds where the subject is, so vertical crops keep them in frame." },
  { cmd: "vedit tts \"TEXT\"", stages: [5], text: "Text to speech with word timings." },
  { cmd: "vedit story grid|voices|build", stages: [5], text: "Photos plus a script become a voiced, captioned video." },
  { cmd: "vedit reels new|story|build|demo", stages: [5], text: "The Fact Reels kit: your photos and clips become branded “Did you know?” Reels." },
];
