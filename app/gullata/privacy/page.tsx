import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Gullata Privacy Policy",
  description: "Privacy policy of the mobile game Gullata.",
}

export default function GullataPrivacyPageEn() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24">
      <article lang="en" className="prose prose-neutral dark:prose-invert max-w-none">
        <h1>Gullata Privacy Policy</h1>
        <p>Last updated: 26 December 2026 · <Link href="/gullata/gizlilik">Türkçe</Link></p>
        <p>Gullata is a mobile game developed by Oğuzhan Kertmen. This page explains what data the game uses and why. You do not need an account, email address or phone number to play.</p>
        <h2>Data that stays on your phone</h2>
        <p>Your coins, costumes, best score, missions, story progress and sound settings are stored only on your phone. They are deleted when you delete the game.</p>
        <h2>Leaderboard</h2>
        <p>To run the leaderboard, the following data is sent to and stored on Unity’s servers:</p>
        <ul>
          <li>A random player ID created for you</li>
          <li>Your in-game name, score and costume</li>
          <li>Your IP address while connecting</li>
        </ul>
        <p>Anyone who opens the leaderboard can see your name, score and costume. If you type your own name, we suggest not using your real one.</p>
        <h2>Ads</h2>
        <p>Ads in the game are shown by Google AdMob. To do this, Google may collect:</p>
        <ul>
          <li>Device or app identifiers</li>
          <li>IP address and the approximate location based on it</li>
          <li>Ads you have seen and how you interact with them</li>
          <li>Crash and performance information</li>
        </ul>
        <p>This data is used to show and measure ads and to prevent abuse. In the European Economic Area, the United Kingdom and Switzerland, you are asked for your choice about ad data first. You can change it at any time in the game under Settings, “Ad privacy”. On iPhone, we currently do not ask for permission to track you across apps.</p>
        <h2>Purchases and crash reports</h2>
        <p>If you buy something in the game, Apple or Google processes the payment and we never see your card details. If you have turned on sharing with developers on your phone, Apple or Google may send us crash reports.</p>
        <h2>Companies that process data</h2>
        <p>We do not sell your data. We use only the services below to run the game, and these companies may process data on servers in other countries:</p>
        <ul>
          <li>Google AdMob, ads: <a href="https://policies.google.com/privacy">Google</a> privacy policy</li>
          <li>Unity Authentication and Leaderboards, rankings: <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity</a> privacy policy</li>
        </ul>
        <h2>Legal basis</h2>
        <p>We process leaderboard data to provide that feature to you, personalised ad data based on your consent where it is required, and data used to prevent abuse based on legitimate interests.</p>
        <h2>Your rights and deletion</h2>
        <p>Under the GDPR and the Turkish data protection law (KVKK), you can ask to access, correct or delete your data, or object to its use. Your leaderboard entry is kept until you ask us to delete it or the leaderboard is reset; deleting the game does not remove it. To delete it, write to <a href="mailto:studios@kertmen.com.tr">studios@kertmen.com.tr</a> with your leaderboard name and score. We reply within 30 days. You can also complain to the data protection authority in your country.</p>
        <h2>Children</h2>
        <p>We do not knowingly collect personal data from children under 13. If you believe your child has sent us data, write to us and we will delete it.</p>
        <h2>Changes and contact</h2>
        <p>If this policy changes, we publish the new version here and update the date above. Data controller: Oğuzhan Kertmen, <a href="mailto:studios@kertmen.com.tr">studios@kertmen.com.tr</a>.</p>
      </article>
    </div>
  )
}
