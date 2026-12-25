/* Every word and number on the page. Keep it true to the main repository (README, CHANGELOG, guides). */
export const REPO = "https://github.com/onetwothird/vedit";
export const VERSION = "0.6.0";
/** The Windows installer on the public release. Update the version, name and size together with each release. */
export const INSTALLER = {
  url: `${REPO}/releases/download/v${VERSION}/Vedit.Studio_${VERSION}_x64-setup.exe`,
  size: "235 MB",
};

export type NavItem = { id: string; label: string };
export const NAV: NavItem[] = [
  { id: "cut", label: "The cut" },
  { id: "make", label: "What you can make" },
  { id: "how", label: "How it works" },
  { id: "install", label: "Install" },
  { id: "faq", label: "Questions" },
];

/* ---------- the transcript demo ---------- */
/** A spoken word, or a pause (no text). `auto` marks what Vedit cuts by itself. */
export type Word = { text: string; dur: number; auto?: boolean };
export type Line = { speaker: string; words: Word[] };
const w = (text: string, dur: number, auto = false): Word => ({ text, dur, auto });
const pause = (dur: number): Word => ({ text: "", dur, auto: true });
export const TRANSCRIPT: Line[] = [
  {
    speaker: "Speaker 1",
    words: [
      w("Nobody", 0.4), w("um,", 0.4, true), w("tells", 0.25), w("you", 0.15), w("this", 0.2), w("when", 0.2), w("you", 0.15), w("start.", 0.4),
      pause(1.1),
      w("The", 0.15), w("first", 0.25), w("year", 0.25), w("is", 0.15), w("uh,", 0.4, true), w("brutal.", 0.5),
    ],
  },
  {
    speaker: "Speaker 2",
    words: [
      pause(0.9),
      w("I", 0.1), w("lost", 0.25), w("₱500", 0.6), w("on", 0.1), w("my", 0.15), w("first", 0.25), w("gig", 0.25),
      w("and", 0.15), w("I", 0.1), w("almost", 0.35), w("quit.", 0.35),
    ],
  },
];
export const CUT_STEPS: { title: string; text: string; note: string }[] = [
  { title: "You record. It all comes in.", text: "A raw take is full of dead air, “um”s and false starts. Cutting it by hand means scrubbing through every second to find them.", note: "Raw take" },
  { title: "Vedit reads every word.", text: "It writes down what was said, with the time of each word, then marks the fillers and the long pauses. Nothing is cut yet.", note: "Found" },
  { title: "Then it cuts them.", text: "The marked parts go and the gaps close up. The timeline gets shorter, and every cut lands in the quiet between words.", note: "Cut" },
  { title: "You have the last word.", text: "Try it: click any word to cut it, or a crossed-out word to bring it back. It works the same way in the app.", note: "Your turn" },
];

/* ---------- what you can make: the app's own home screen ---------- */
/** `video`: a clip in public/media, `at`: which part of it to keep in view. Without a video the photo story is drawn. */
export type Category = { title: string; text: string; isNew?: boolean; seed: number; hot: number[]; video?: string; at?: string; size?: "wide" | "tall" };
/** `seed` and `hot` draw the little timeline exactly as the app draws it (app/src/screens/home/CategoryMenu.tsx). */
export const CATEGORIES: Category[] = [
  { title: "Clip a long video", video: "clip", at: "50% 35%", size: "wide", seed: 1, hot: [6, 17, 27], text: "Find the best 20 to 90 second moments in a podcast, stream or interview, crop them to vertical and add captions." },
  { title: "Quick Reel / Short", video: "hero", at: "40% 40%", size: "tall", seed: 7, hot: [], text: "Turns one phone video into a fast 9:16 cut with pop-up captions." },
  { title: "Game highlights", video: "game", at: "40% 30%", isNew: true, seed: 2, hot: [4, 5, 15, 16, 28], text: "Finds the biggest moments in gameplay: loud bursts, fast action and big reactions. The whole game stays in view." },
  { title: "Tutorial or screen recording", video: "tutorial", at: "50% 40%", isNew: true, seed: 3, hot: [9, 22], text: "Cuts dead air and mistakes, keeps zooms off so text stays readable, and adds chapters and captions." },
  { title: "Webinar, class or sermon", video: "webinar", at: "45% 20%", isNew: true, seed: 4, hot: [8, 19, 30], text: "Turns a long talk into short clips that each hold one complete thought." },
  { title: "Event or sports recap", video: "event", at: "50% 40%", size: "wide", isNew: true, seed: 5, hot: [3, 12, 24], text: "Picks the best moments of a wedding, trip, match or party from cheers, movement and scene changes." },
  { title: "Edit a vlog", video: "vlog", at: "50% 40%", size: "wide", seed: 6, hot: [], text: "Tidies the whole video: dead air, filler words and retakes cut, captions added, its own shape kept." },
  { title: "Photos + script → Reel", seed: 8, hot: [], text: "Put photos and clips in order, write what to say over each, and get a narrated video with subtitles." },
  { title: "Batch & automate", seed: 9, hot: [], text: "Add many videos at once. Vedit finds the clips in each and exports them while you do something else." },
];

/* ---------- how it works ---------- */
export const HOW_STEPS: { title: string; shot: string; alt: string; text: string; detail: string }[] = [
  { title: "Import", shot: "home", alt: "The home screen: nine cards, one for each kind of video", text: "Say what you’re making and drop in a video.", detail: "Vedit writes a transcript with the time of every word and finds the pauses, scene changes and loud moments. Not sure which kind to pick? Choose a video and it suggests one." },
  { title: "Pick clips", shot: "pick", alt: "The pick screen: clips ranked by score, with the chosen one playing", text: "The best moments come first.", detail: "Each clip has a score and the reason it was picked. Play them, untick the ones you don’t want, or ask for more." },
  { title: "Edit", shot: "edit", alt: "The editor: clip list, vertical preview with captions, transcript and timeline", text: "Fix a word, cut a phrase, change the look.", detail: "Captions, text, b-roll, sound, framing, color, speed and transitions sit on one rail beside the timeline. What you see is what gets exported." },
  { title: "Export", shot: "export", alt: "The export screen: chosen clips and platform shapes", text: "Get every shape at once.", detail: "The finished clips land in a folder next to your video, with subtitles and thumbnails if you want them. Your original is never changed." },
];

/* ---------- captions shown on the footage ---------- */
/** What is said over the 8 seconds of the opening clip: each word's start in seconds. `cut` words are the ones Vedit
    removes; the words from `HERO_BEST[0]` to `HERO_BEST[1]` are the moment it would post. */
export const HERO_SECONDS = 8;
export const HERO_BEST: [number, number] = [1.5, 5.1];
export const HERO_WORDS: { text: string; at: number; cut?: boolean }[] = [
  { text: "So,", at: 0.1, cut: true }, { text: "um,", at: 0.6, cut: true },
  { text: "Nobody", at: 1.5 }, { text: "tells", at: 2.05 }, { text: "you", at: 2.5 }, { text: "this", at: 2.9 }, { text: "when", at: 3.35 }, { text: "you", at: 3.85 }, { text: "start.", at: 4.25 },
  { text: "Uh,", at: 5.2, cut: true }, { text: "The", at: 5.9 }, { text: "first", at: 6.25 }, { text: "year", at: 6.65 }, { text: "is", at: 7.05 }, { text: "hard.", at: 7.35 },
];
export const HERO_LINE = ["Nobody", "tells", "you", "this", "when", "you", "start."];
export const REEL_LINE = ["Okay", "watch", "this", "one", "more", "time"];

/* ---------- try it ---------- */
export const STYLES = ["Pop", "Box", "Karaoke", "Clean"] as const;
export type CaptionStyle = (typeof STYLES)[number];
/** focus: where the speaker is in the wide frame (x, y as fractions) and how far to zoom in. */
export const SHAPES: { name: string; use: string; w: number; h: number; focus: [number, number, number] }[] = [
  { name: "9:16", use: "Reels, Shorts and TikTok", w: 9, h: 16, focus: [0.45, 0.42, 1.1] },
  { name: "4:5", use: "Instagram feed", w: 4, h: 5, focus: [0.45, 0.4, 1.25] },
  { name: "1:1", use: "LinkedIn and other feeds", w: 1, h: 1, focus: [0.45, 0.36, 1.45] },
  { name: "16:9", use: "YouTube", w: 16, h: 9, focus: [0.5, 0.5, 1] },
];
export const CHECKS: [string, string][] = [
  ["Dead air and “um”s", "cut in the quiet around each word"],
  ["Flubbed takes", "the last good take is the one kept"],
  ["Jump cuts", "hidden with alternating punch-in zooms"],
  ["Vertical crops", "follow the speaker’s face"],
  ["Loudness", "set to the target of each platform"],
  ["Quiet speakers", "brought up closer to loud ones"],
  ["HDR phone videos", "keep their colors"],
  ["YouTube chapters", "written from the timeline"],
];

/* ---------- the editing tools ---------- */
/** True while the tools below are in the repository but not yet in the installer above. Set it to false in the release that has them. */
export const TOOLS_COMING = false;
/** Colour filters with the app's own numbers (app/src/edit/looks.json): a matrix on R, G and B, then gain * in^power + lift. */
export type Look = { name: string; m: number[][]; gain: number[]; power: number[]; lift: number[] };
export const LOOKS: Look[] = [
  { name: "Punchy", m: [[1.1968, -0.1788, -0.0181], [-0.0532, 1.0712, -0.0181], [-0.0532, -0.1788, 1.232]], gain: [1.26, 1.26, 1.26], power: [1.0, 1.0, 1.0], lift: [-0.11, -0.11, -0.11] },
  { name: "Golden hour", m: [[1.2746, -0.1223, -0.0123], [-0.0325, 1.0636, -0.011], [-0.0249, -0.0837, 0.8886]], gain: [1.0, 1.0, 1.0], power: [0.94, 0.94, 0.94], lift: [0.01, 0.01, 0.01] },
  { name: "Teal", m: [[1.22, -0.12, -0.1], [-0.02, 1.0, 0.02], [-0.12, 0.14, 0.98]], gain: [1.06, 1.0, 0.94], power: [1.0, 1.0, 1.0], lift: [-0.03, 0.01, 0.05] },
  { name: "Cinema", m: [[0.9002, 0.1179, 0.0119], [0.034, 0.9544, 0.0116], [0.033, 0.111, 0.826]], gain: [1.14, 1.14, 1.14], power: [1.05, 1.05, 1.05], lift: [-0.04, -0.03, 0.0] },
  { name: "Neon", m: [[1.2, -0.2, 0.18], [-0.12, 1.04, 0.1], [0.12, -0.02, 1.24]], gain: [1.08, 1.08, 1.08], power: [1.08, 1.08, 1.08], lift: [-0.02, -0.03, 0.02] },
  { name: "Black & white", m: [[0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722]], gain: [1.04, 1.04, 1.04], power: [1.0, 1.0, 1.0], lift: [-0.01, -0.01, -0.01] },
];
export const FRAMES = ["Whole game", "Cropped"] as const;
export const EFFECTS = ["None", "Zoom punch", "Shake", "Color split"] as const;
export const TOOLS: [string, string][] = [
  ["Split, trim and reorder", "drag the pieces on the timeline"],
  ["Speed", "0.1× to 16×, piece by piece"],
  ["20 color filters", "each with its own strength"],
  ["27 transitions", "one for every cut, or a different one on each"],
  ["15 effects", "shake, glitch, zoom punch, VHS and more"],
  ["10 sound effects", "boom, whoosh, riser and more"],
];

/* ---------- languages ---------- */
export const LANGUAGE_FACTS: [string, string][] = [
  ["Not sure what to pick?", "Choose “Detect automatically” and Vedit listens for it. If the language is wrong, have it listen again and keep your cuts."],
  ["Every kind of writing", "Arabic reads right to left. Japanese and Thai get no stray spaces."],
  ["Narration", "Photo stories can be read aloud in 98 languages. Where there is no native voice, one from a related language reads it."],
];

/* ---------- speed: time to transcribe the same 120 s of Taglish, from the changelog ---------- */
export const SPEED: { label: string; seconds: number; value: string; now?: boolean }[] = [
  { label: "CPU, before 0.3.0", seconds: 257, value: "257 s" },
  { label: "CPU today", seconds: 60, value: "about 60 s", now: true },
  { label: "NVIDIA GPU today", seconds: 10, value: "10 s", now: true },
];

/* ---------- presets ---------- */
export type PresetInfo = { name: string; use: string; shape: string; pause: number; captions: "clean" | "pop" | "box" | "none"; loud: string; text: string };
export const PRESETS: PresetInfo[] = [
  { name: "youtube", use: "Long videos and vlogs", shape: "source", pause: 0.45, captions: "clean", loud: "−14", text: "Keeps your video’s own shape and hides jump cuts with punch-in zooms." },
  { name: "shorts", use: "YouTube Shorts", shape: "9:16", pause: 0.28, captions: "pop", loud: "−14", text: "Vertical, tight pacing and pop-up word-by-word captions." },
  { name: "tiktok", use: "TikTok", shape: "9:16", pause: 0.25, captions: "pop", loud: "−14", text: "Vertical, with the tightest pacing of all." },
  { name: "reels", use: "Instagram Reels", shape: "9:16", pause: 0.28, captions: "pop", loud: "−14", text: "Vertical, tight pacing and pop-up word-by-word captions." },
  { name: "square", use: "LinkedIn and feeds", shape: "1:1", pause: 0.35, captions: "box", loud: "−14", text: "A square with captions in a box, easy to read in a feed." },
  { name: "podcast", use: "Interviews", shape: "source", pause: 0.8, captions: "clean", loud: "−16", text: "Allows longer pauses and keeps the fillers, so people sound natural." },
  { name: "tutorial", use: "Screen recordings", shape: "source", pause: 0.5, captions: "clean", loud: "−14", text: "Never zooms, so on-screen text stays readable." },
  { name: "clean", use: "Dead-air removal only", shape: "source", pause: 0.45, captions: "none", loud: "−14", text: "Trims the pauses and adds nothing." },
];

/* ---------- commands ---------- */
export const STAGES: { name: string; text: string }[] = [
  { name: "Check setup", text: "FFmpeg, the Python packages and the voices are ready." },
  { name: "Analyze", text: "Words with their times, silences, scene changes and loudness." },
  { name: "Autocut", text: "A first edit list, from your preset and brand kit." },
  { name: "Refine", text: "You, or Claude Code, change the edit list." },
  { name: "Render", text: "Only the clips that changed are made again." },
  { name: "Extras", text: "Several cameras, reframing, voices and photo stories." },
];
/** `stages`: which parts of the pipeline the command runs. */
export const COMMANDS: { cmd: string; stages: number[]; text: string }[] = [
  { cmd: "vedit auto VIDEO…", stages: [1, 2, 4], text: "The whole job in one go: analyze, cut, brand, render. Add --preset, --formats or --thumbs to shape the result." },
  { cmd: "vedit doctor", stages: [0], text: "Run this after installing. You should see “ready” at the end." },
  { cmd: "vedit analyze VIDEO…", stages: [1], text: "Collects the facts an edit is built from: transcript, silences, scene cuts, loudness and contact sheets." },
  { cmd: "vedit autocut WORKDIR", stages: [2], text: "Turns those facts into a first edit list, edl.json." },
  { cmd: "vedit render EDL", stages: [4], text: "Renders an edit. Use --preview for a fast copy, --formats for other shapes and --clips to choose clips." },
  { cmd: "vedit captions EDL", stages: [4], text: "Builds the caption files only." },
  { cmd: "vedit thumbs VIDEO", stages: [4], text: "Scores frames for sharpness, exposure and faces, then builds a 1280×720 thumbnail. Add --title for the words." },
  { cmd: "vedit multicam sync|speakers", stages: [5], text: "Lines up cameras by their sound, and finds who is speaking from separate microphones." },
  { cmd: "vedit reframe VIDEO", stages: [5], text: "Finds where the person is, so vertical crops keep them in frame." },
  { cmd: "vedit tts \"TEXT\"", stages: [5], text: "Text to speech, with the time of each word." },
  { cmd: "vedit story grid|voices|build", stages: [5], text: "Photos plus a script become a voiced, captioned video." },
];

/* ---------- output and promise ---------- */
export const OUTPUT_FILES: { name: string; note: string; from?: boolean }[] = [
  { name: "raw.mp4", note: "your original, never changed", from: true },
  { name: "raw_youtube.mp4", note: "the finished video" },
  { name: "raw_youtube.srt", note: "subtitles to upload" },
  { name: "raw.edit/", note: "transcript, edit list, thumbnails" },
];
export const PROMISES: [string, string][] = [
  ["Your files stay on your computer.", "Nothing is uploaded unless you choose to use the cloud."],
  ["Your original is never changed.", "Every result is a new file beside it."],
  ["Free, with no watermark.", "Open source under the MIT license. No account needed."],
];

/* ---------- what's new ---------- */
export const NEWS: string[] = [
  "Whole sentences no longer go missing from the transcript and the captions",
  "Type anything over the words in your captions, or leave words out",
  "Wrong language? Vedit listens to the video again and keeps your cuts",
  "Drag text and small pictures anywhere on the video",
  "Very big edits export, with hundreds of texts, sounds and cuts",
  "Speed from 0.1× to 16×, and up to 200 clips from one video",
];

/* ---------- questions ---------- */
export const FAQ: { q: string; a: string }[] = [
  { q: "Is Vedit free?", a: "Yes. It is open source under the MIT license, with no watermark. Premium voices from OpenAI or ElevenLabs are optional and use your own keys." },
  { q: "Does it change my original video?", a: "Never. Results are saved next to the original with a new name, and the working files live in a .edit folder." },
  { q: "Which languages does it caption?", a: "100 languages, plus Taglish (mixed English and Filipino). Pick yours when you import, or let Vedit detect it. Every language except English uses the most accurate speech model, so it is slower. The widely spoken ones come out best, so read the captions before you post. Vedit’s own buttons and menus are in English." },
  { q: "Do I need a graphics card?", a: "No. Vedit Studio runs on the processor, with a faster speech model that takes about half the length of the video on a 6-core CPU. The command line uses an NVIDIA GPU by itself when there is one." },
  { q: "Do I need an AI key?", a: "No. Clips, captions and game or event highlights all work without one. A key is optional, for picking clips and matching b-roll by meaning." },
  { q: "A caption is wrong. How do I fix it?", a: "In Vedit Studio, click the word in the transcript, or pick several, and type what it should say. If the whole language is wrong, Vedit can listen to the video again in the right one. On the command line, edit edl.json, or ask Claude Code to change it, and render again. You can also add your own spellings to the brand kit." },
  { q: "Does it work on a Mac or Linux?", a: "The command line and the Claude Code skill do. The Vedit Studio installer is for Windows for now; on other systems you can run the app from its source." },
  { q: "Can I use it in the browser?", a: "The same app can run as a website with a cloud engine that you set up yourself: people sign in and upload a video. Videos and finished clips are removed 7 days after a project was last used. The steps are in cloud/README.md in the repository." },
  { q: "Where do I get help?", a: "Run vedit doctor first, then check the troubleshooting table in the README. If you are still stuck, open an issue on GitHub." },
];

export const CLAUDE_PROMPTS = [
  "Edit raw.mp4 into a tight YouTube video. Remove mistakes and slow parts, add captions and chapters, and suggest three titles.",
  "Create three TikToks from podcast_ep12.mp4, each with a strong hook.",
  "Make a 30-second skit from these four photos with a different voice for each character.",
];
