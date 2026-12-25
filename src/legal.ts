/** The words of the privacy, terms and delete-your-data pages. Keep them true: when Vedit starts to contact a new
    service or to keep something new, say so here first. */
export const CONTACT = "angelitodecatoriaa@gmail.com";
export const UPDATED = "December 25, 2026";

export type LegalPage = "privacy" | "terms" | "delete-data";
type Part = { title: string; text: string[]; links?: [string, string][] };
type Page = { title: string; lead: string; shortTitle: string; short: string[]; parts: Part[] };

export const LEGAL: Record<LegalPage, Page> = {
  privacy: {
    title: "Privacy policy",
    lead: "What Vedit knows about you, where it goes and how to have it deleted.",
    shortTitle: "The short version",
    short: [
      "Your videos stay on your computer. Vedit edits them there.",
      "An account is optional. It holds your name, email and profile picture, only to sign you in.",
      "No ads and no tracking, and your data is never sold.",
    ],
    parts: [
      { title: "Your videos and projects", text: [
        "Vedit Studio, the Windows app, and the command line work on your own computer. Your videos, photos, captions and finished clips are saved there and are not uploaded to us.",
        "There is no public online editor yet. This page will be updated before one opens.",
      ] },
      { title: "Your account", text: [
        "You can use Vedit without an account. If you sign up with an email, we keep your email address, your name and a scrambled form of your password that nobody can read back.",
        "If you sign in with Google or Facebook, they share your name, your email address and your profile picture with us. We never see your Google or Facebook password, and Vedit cannot read or post anything there.",
        "We use these details only to sign you in and to show whose account is open. They are not used for advertising, not used to train AI and not shared with anyone except the services below.",
      ] },
      { title: "Services Vedit relies on", text: [
        "Supabase keeps the accounts, on servers in South Korea. Vercel hosts this website. GitHub hosts the downloads and tells the app when there is a new version. Hugging Face hosts the speech models the app downloads. Like any website, they see your internet address when your computer contacts them.",
        "When you use a free narrator voice, the script is sent to Microsoft\u2019s voice service to be read aloud. If you add your own OpenAI, Anthropic or ElevenLabs key, the words of your video or script are sent to that company. Your video itself is not sent.",
      ] },
      { title: "How long we keep it", text: [
        "Your account details are kept until you ask us to delete them. Signing out only removes them from that computer.",
      ], links: [["How to delete your data", "../delete-data/"]] },
      { title: "Questions and changes", text: [
        "Write to the address below about anything on this page. If the policy changes, the new version appears here with a new date.",
      ] },
    ],
  },
  terms: {
    title: "Terms of use",
    lead: "The rules for using Vedit, in plain words.",
    shortTitle: "The short version",
    short: [
      "Use Vedit only for videos you own or have permission to edit.",
      "What you make with it is yours.",
      "Clips and captions are made automatically, so check them before you post.",
    ],
    parts: [
      { title: "Using Vedit", text: [
        "Vedit is free and open source under the MIT License, which covers the software itself. These terms cover this website and Vedit accounts.",
        "Use it only for videos, photos, music and voices that you own or have permission to edit and share.",
      ], links: [["Read the MIT License", "https://github.com/onetwothird/vedit/blob/main/LICENSE"]] },
      { title: "Your work", text: ["You keep every right to your footage and to what you make from it. Vedit claims none of it and adds no watermark."] },
      { title: "What is not allowed", text: ["Do not use Vedit to break the law, to harm or impersonate other people, or to get into accounts or systems that are not yours. An account used that way can be closed."] },
      { title: "Your account", text: ["An account is optional. Keep your password to yourself. You can stop using it at any time and ask for it to be deleted."], links: [["How to delete your data", "../delete-data/"]] },
      { title: "No guarantees", text: ["Vedit is provided as it is, without a warranty of any kind. Clips, captions and narration are made automatically and can be wrong, so check them before you post, and keep a copy of your originals."] },
      { title: "Questions and changes", text: ["Write to the address below about anything on this page. If the terms change, the new version appears here with a new date."] },
    ],
  },
  "delete-data": {
    title: "Delete your data",
    lead: "How to have your Vedit account, and everything we keep with it, deleted.",
    shortTitle: "What to do",
    short: [
      "Write to the address below from the email address of your Vedit account.",
      "Use the subject \u201cDelete my Vedit account\u201d.",
      "We delete the account within 30 days and write back when it is done.",
    ],
    parts: [
      { title: "What is deleted", text: ["Your name, your email address, your profile picture, your password if you set one, and the record of your sign-ins."] },
      { title: "If you signed in with Facebook or Google", text: [
        "The steps are the same. If your Facebook account has no email address, write from any address and tell us the name shown in Vedit. We may ask a question to be sure the account is yours.",
        "You can also cut the connection yourself. In Facebook, open Settings, then Apps and websites, and remove Vedit. In your Google Account, open Security, then your connections to third-party apps, and remove Vedit.",
      ] },
      { title: "What stays on your computer", text: ["Your videos, projects and finished clips are only on your own computer, so we cannot delete them. You can delete them there, like any other file."] },
    ],
  },
};
